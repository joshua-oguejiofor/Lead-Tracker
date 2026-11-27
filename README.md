# Lead Tracker Chrome Extension

A lightweight, fast Google Chrome extension built with vanilla HTML, CSS, and JavaScript to save, manage, and revisit useful links and sales/research leads directly from your browser toolbar.

## Features

- **Manual URL Entry:** Type or paste any URL into the input field and click **save Input** to store it.
- **One-Click Active Tab Capture:** Save the URL of your currently active Chrome tab instantly using the **Save Tab** button.
- **Duplicate Prevention:** Automatically checks saved leads so duplicate URLs aren't added twice, notifying you when a link is already saved.
- **Individual & Bulk Deletion:** Remove individual leads using each item's delete button (`×`) or clear all saved leads at once by double-clicking **Delete All**.
- **Inline Status Feedback:** Displays non-blocking status messages right inside the popup (such as saved, duplicate, empty input, or removed confirmations) that auto-clear automatically.
- **Persistent Storage:** Saved links persist across browser and popup sessions via browser storage (`localStorage`).
- **Responsive Extension Popup:** Styled with a clean, compact layout (`400px` minimum width) and automatic URL wrapping so long links remain readable.


## Project Structure

```text
lead_tracker/
├── icon.png        # Extension icon displayed in Chrome toolbar and extensions page
├── index.html      # Popup UI structure (input, action buttons, status area, leads list)
├── style.css       # Popup styling, button hover/ID states, and list layout
├── main.js         # DOM manipulation, duplicate checks, Chrome Tabs API, and storage logic
├── manifest.json   # Chrome Extension configuration (Manifest V3)
└── README.md       # Project documentation
```

## Installation (Load Unpacked in Chrome)

1. Download or clone this repository/folder (lead_tracker) to your computer.
2. Open Google Chrome and navigate to `chrome://extensions`.
3. Enable Developer mode using the toggle switch in the top-right corner.
4. Click Load unpacked in the top-left corner.
5. Select the lead_tracker folder (the directory containing manifest.json).
6. (Optional) Click the Extensions (puzzle piece) icon in Chrome's toolbar and pin Lead Tracker for quick access.

## Usage

1. Click the Lead Tracker icon in your Chrome toolbar to open the popup.
2. **To save a typed link:** Enter a URL in the input box and click SAVE INPUT.
3. **To save your current tab:** Click SAVE TAB to automatically capture the active tab's URL.
4. **To open a saved link:** Click any link in the list to open it in a new browser tab.
5. **To clear all links:** Use the DELETE ALL button to wipe stored leads.

## Technologies Used

- **HTML5** — Semantic popup markup
- **CSS3** — Custom styling, hover states, flexbox list rows, and popup layout
- **Vanilla JavaScript (ES6+)** — Event handling, event delegation, duplicate checks, DOM rendering, and storage persistence
- **Chrome Extensions API (Manifest V3)** — chrome.tabs integration
