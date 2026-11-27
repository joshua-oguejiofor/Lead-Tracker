
let myLeads = []
const storage = localStorage
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const deleteBtn = document.getElementById("delete-btn")
const ulEl = document.getElementById("ul-el")
const tabBtn = document.getElementById("tab-btn")
const statusEl = document.getElementById("status-el")
const leadsFromStorage = JSON.parse(storage.getItem("myLeads"))


function showStatus(message) {
    statusEl.textContent = message
    clearTimeout(message)
    message = setTimeout(function () {
        statusEl.textContent = ""
    }, 2000)
}

function render(leads){
    let listItem = ""
    for (let i = 0; i < leads.length; i++){
    listItem += `
    <li>
        <a target="_blank" href="${leads[i]}">
            ${leads[i]}
        </a>
        <button type="button" class="delete-item-btn" data-index="${i}" aria-label="Delete lead">
                &times;
            </button>
    </li>
    `
    }
    ulEl.innerHTML = listItem 
}

if (leadsFromStorage){
    myLeads = leadsFromStorage
    render(myLeads)
}

function saveLead(url) {
    if (myLeads.includes(url)) {
        showStatus("Already saved.")
        return false
    }

    myLeads.push(url)
    storage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads)
    inputEl.value = ''
    showStatus("Lead saved.")
    return true
}

tabBtn.addEventListener("click", function () {
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        if (!tabs || !tabs[0] || !tabs[0].url) {
            showStatus("Could not read active tab URL.")
            return
        }
        saveLead(tabs[0].url)
    })
})

inputBtn.addEventListener("click", function(){
    const value = inputEl.value.trim()
    if (!value){
        showStatus("Input cannot be empty")
        return
    }
    saveLead(value)
})

ulEl.addEventListener("click", function (event) {
    const itemDeleteBtn = event.target.closest(".delete-item-btn")
    if (!itemDeleteBtn) return
    console.log(itemDeleteBtn.dataset.index)
    const index = Number(itemDeleteBtn.dataset.index)
    console.log(index)

    if (Number.isNaN(index)) return

    myLeads.splice(index, 1)
    storage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads)
    showStatus("Lead removed.")
})

deleteBtn.addEventListener("dblclick", function(){
    storage.clear()
    myLeads = []
    render(myLeads)
    showStatus("All leads deleted.")
})



