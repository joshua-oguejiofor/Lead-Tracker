let myLeads = []
let statusTimeout = null
let editingIndex = null

const storage = localStorage
const titleEl = document.getElementById("title-el")
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const deleteBtn = document.getElementById("delete-btn")
const searchEl = document.getElementById("search-el")
const ulEl = document.getElementById("ul-el")
const tabBtn = document.getElementById("tab-btn")
const statusEl = document.getElementById("status-el")

function showStatus(message) {
    statusEl.textContent = message
    clearTimeout(statusTimeout)
    statusTimeout = setTimeout(function () {
        statusEl.textContent = ""
    }, 2000)
}

function normalizeUrl(rawUrl) {
    const trimmed = rawUrl.trim()
    if (!trimmed) return ""
    if (/^(javascript|data|vbscript):/i.test(trimmed)) return ""
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
}

function persistLeads() {
    storage.setItem("myLeads", JSON.stringify(myLeads))
}

function getFilteredLeads() {
    const query = searchEl.value.trim().toLowerCase()
    return myLeads
        .map((lead, originalIndex) => ({ lead, originalIndex }))
        .filter(({ lead }) => {
            if (!query) return true
            const titleMatch = (lead.title || "").toLowerCase().includes(query)
            const urlMatch = (lead.url || "").toLowerCase().includes(query)
            return titleMatch || urlMatch
        })
}

function render() {
    ulEl.innerHTML = ""
    const entries = getFilteredLeads()

    if (entries.length === 0) {
        const emptyLi = document.createElement("li")
        emptyLi.className = "empty-state"
        emptyLi.textContent = searchEl.value.trim()
            ? "No matching leads found."
            : "No leads saved yet."
        ulEl.appendChild(emptyLi)
        return
    }

    entries.forEach(({ lead, originalIndex }) => {
        const li = document.createElement("li")

        if (editingIndex === originalIndex) {
            const editForm = document.createElement("div")
            editForm.className = "edit-form"

            const editTitleInput = document.createElement("input")
            editTitleInput.type = "text"
            editTitleInput.className = "edit-title-input"
            editTitleInput.value = lead.title || ""
            editTitleInput.placeholder = "Lead name / note"

            const editUrlInput = document.createElement("input")
            editUrlInput.type = "url"
            editUrlInput.className = "edit-url-input"
            editUrlInput.value = lead.url

            const editActions = document.createElement("div")
            editActions.className = "edit-actions"

            const saveEditBtn = document.createElement("button")
            saveEditBtn.type = "button"
            saveEditBtn.className = "save-edit-btn"
            saveEditBtn.textContent = "Save"

            const cancelEditBtn = document.createElement("button")
            cancelEditBtn.type = "button"
            cancelEditBtn.className = "cancel-edit-btn"
            cancelEditBtn.textContent = "Cancel"

            function commitEdit() {
                const updatedUrl = normalizeUrl(editUrlInput.value)
                const updatedTitle = editTitleInput.value.trim()

                if (!updatedUrl) {
                    showStatus("URL cannot be empty or invalid.")
                    editUrlInput.focus()
                    return
                }

                const duplicate = myLeads.some(
                    (other, i) => i !== originalIndex && other.url === updatedUrl
                )
                if (duplicate) {
                    showStatus("Another lead already uses that URL.")
                    return
                }

                myLeads[originalIndex] = { title: updatedTitle, url: updatedUrl }
                editingIndex = null
                persistLeads()
                render()
                showStatus("Lead updated.")
            }

            function cancelEdit() {
                editingIndex = null
                render()
            }

            saveEditBtn.addEventListener("click", commitEdit)
            cancelEditBtn.addEventListener("click", cancelEdit)

            ;[editTitleInput, editUrlInput].forEach(field => {
                field.addEventListener("keydown", function (e) {
                    if (e.key === "Enter") {
                        e.preventDefault()
                        commitEdit()
                    } else if (e.key === "Escape") {
                        cancelEdit()
                    }
                })
            })

            editActions.appendChild(saveEditBtn)
            editActions.appendChild(cancelEditBtn)
            editForm.appendChild(editTitleInput)
            editForm.appendChild(editUrlInput)
            editForm.appendChild(editActions)
            li.appendChild(editForm)
            ulEl.appendChild(li)

            editTitleInput.focus()
            return
        }

        const infoDiv = document.createElement("div")
        infoDiv.className = "lead-info"

        const link = document.createElement("a")
        link.target = "_blank"
        link.rel = "noopener noreferrer"
        link.href = lead.url
        link.textContent = lead.title || lead.url

        infoDiv.appendChild(link)

        if (lead.title && lead.title !== lead.url) {
            const urlSub = document.createElement("span")
            urlSub.className = "lead-url"
            urlSub.textContent = lead.url
            infoDiv.appendChild(urlSub)
        }

        const actionsDiv = document.createElement("div")
        actionsDiv.className = "item-actions"

        const editBtn = document.createElement("button")
        editBtn.type = "button"
        editBtn.className = "edit-item-btn"
        editBtn.dataset.index = originalIndex
        editBtn.innerHTML = "&#43;"
        editBtn.setAttribute("aria-label", `Edit ${lead.title || lead.url}`)

        const delBtn = document.createElement("button")
        delBtn.type = "button"
        delBtn.className = "delete-item-btn"
        delBtn.dataset.index = originalIndex
        delBtn.setAttribute("aria-label", `Delete ${lead.title || lead.url}`)
        delBtn.innerHTML = "&times;"

        actionsDiv.appendChild(editBtn)
        actionsDiv.appendChild(delBtn)

        li.appendChild(infoDiv)
        li.appendChild(actionsDiv)
        ulEl.appendChild(li)
    })
}

const leadsFromStorage = JSON.parse(storage.getItem("myLeads"))
if (Array.isArray(leadsFromStorage)) {
    myLeads = leadsFromStorage.map(item =>
        typeof item === "string" ? { title: "", url: item } : item
    )
    persistLeads()
}
render()

searchEl.addEventListener("input", function () {
    render()
})

function saveLead(rawUrl, rawTitle = "") {
    const url = normalizeUrl(rawUrl)
    const title = rawTitle.trim()

    if (!url) {
        showStatus("URL cannot be empty or invalid.")
        return false
    }

    if (myLeads.some(lead => lead.url === url)) {
        showStatus("Already saved.")
        return false
    }

    myLeads.push({ title, url })
    persistLeads()
    render()
    titleEl.value = ""
    inputEl.value = ""
    showStatus("Lead saved.")
    return true
}

tabBtn.addEventListener("click", function () {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        if (!tabs || !tabs[0] || !tabs[0].url) {
            showStatus("Could not read active tab URL.")
            return
        }
        const leadTitle = titleEl.value.trim() || tabs[0].title || ""
        saveLead(tabs[0].url, leadTitle)
    })
})

inputBtn.addEventListener("click", function () {
    saveLead(inputEl.value, titleEl.value)
})

;[titleEl, inputEl].forEach(field => {
    field.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            e.preventDefault()
            saveLead(inputEl.value, titleEl.value)
        }
    })
})

ulEl.addEventListener("click", function (event) {
    const itemEditBtn = event.target.closest(".edit-item-btn")
    if (itemEditBtn) {
        const index = Number(itemEditBtn.dataset.index)
        if (Number.isNaN(index)) return
        editingIndex = index
        render()
        return
    }

    const itemDeleteBtn = event.target.closest(".delete-item-btn")
    if (!itemDeleteBtn) return

    const index = Number(itemDeleteBtn.dataset.index)
    if (Number.isNaN(index)) return

    if (editingIndex === index) {
        editingIndex = null
    }

    myLeads.splice(index, 1)
    persistLeads()
    render()
    showStatus("Lead removed.")
})

deleteBtn.addEventListener("dblclick", function () {
    storage.removeItem("myLeads")
    myLeads = []
    editingIndex = null
    render()
    showStatus("All leads deleted.")
})