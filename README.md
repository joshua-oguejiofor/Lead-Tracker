# Lead Tracker Chrome Extension

A lightweight and efficient Google Chrome extension built with **HTML, CSS, and Vanilla JavaScript**. Lead Tracker allows you to save, organize, label, search, edit, and revisit useful links, sales leads, and research resources directly from your browser toolbar.

## Features

- **Manual URL & Label Entry:** Add a URL with an optional lead name or note. If the URL does not include a protocol, `https://` is automatically added. Save using the **Save Input** button or by pressing `Enter`.

- **One-Click Active Tab Capture:** Quickly save the URL and page title of your currently active Chrome tab using **Save Tab**. You can also provide a custom label before saving.

- **Live Search & Filtering:** Search through saved leads in real time by name or URL. An empty-state message is displayed when no matching results are found.

- **Inline Editing:** Click the `+` button beside any saved lead to edit its label or URL directly. Press `Enter` or click **Save** to confirm changes. Press `Escape` or click **Cancel** to discard them.

- **Duplicate Prevention:** Prevents duplicate URLs from being saved and notifies you when a URL already exists in your lead collection.

- **Individual & Bulk Deletion:** Remove individual leads using the `×` button. To delete all saved leads, double-click the **Delete All** button.

- **Inline Status Feedback:** Displays helpful status messages within the popup, including successful saves, updates, duplicate warnings, empty-input alerts, and deletion confirmations. Messages automatically disappear after two seconds.

- **Persistent Storage & Legacy Migration:** Stores leads as `{ title, url }` objects using browser `localStorage` and automatically migrates previously saved string-only URLs into the updated format.

- **Responsive Extension Popup:** Features a clean, compact interface with a minimum width of `400px`, flexible list layouts, and automatic URL wrapping for improved readability.

## Project Structure

```text
lead_tracker/
├── icon.png        # Extension icon displayed in Chrome
├── index.html      # Popup interface and HTML structure
├── style.css       # Popup styling and responsive layout
├── main.js         # Application logic and event handling
├── manifest.json   # Chrome Extension Manifest V3 configuration
└── README.md       # Project documentation
```

## Installation (Load Unpacked in Chrome)

Follow these steps to install the extension locally:

1. Download or clone this repository to your computer.
2. Open Google Chrome.
3. Navigate to `chrome://extensions`.
4. Enable **Developer mode** using the toggle in the top-right corner.
5. Click **Load unpacked**.
6. Select the `lead_tracker` folder containing the `manifest.json` file.
7. Once installed, click the Extensions (puzzle piece) icon in Chrome's toolbar.
8. Pin **Leads tracker** for quick access.

## Usage

### 1. Save a Link Manually
Enter a lead name or note (optional) and the URL in their respective input fields. Click **Save Input** or press `Enter` to save the link.

### 2. Save the Current Browser Tab
Click **Save Tab** to capture the URL and title of your currently active Chrome tab. If you have entered a custom label, it will be used instead of the page title.

### 3. Search Saved Leads
Use the search box to filter your saved leads by their names or URLs. Results update automatically as you type.

### 4. Edit a Saved Lead
Click the `+` button beside a lead to open its inline editing fields. Update the label or URL, then click **Save** or press `Enter`. To discard changes, click **Cancel** or press `Escape`.

### 5. Open a Saved Link
Click any saved lead's URL or title to open it in a new browser tab.

### 6. Delete Saved Leads
Click the `×` button to remove an individual lead. To remove all saved leads, double-click **Delete All**.

## Technologies Used

- **HTML5:** Provides the semantic structure of the popup interface and live status region.
- **CSS3:** Handles the visual design, responsive layout, hover effects, buttons, and inline editing interface.
- **Vanilla JavaScript (ES6+):** Powers DOM manipulation, event handling, live search, inline editing, duplicate detection, and data management.
- **Chrome Extensions API (Manifest V3):** Integrates browser functionality, including active-tab access through the Chrome Tabs API.
- **LocalStorage:** Provides persistent storage for saved lead information.

## Permissions

The extension uses the following Chrome permission:

- **`tabs`:** Allows the extension to access the active browser tab's URL and title when using the **Save Tab** feature.

## Future Improvements

Potential features for future versions include:

- Exporting and importing saved leads.
- Organizing leads into custom categories or folders.
- Adding tags for better lead management.
- Synchronizing saved leads across devices.
- Adding timestamps to track when leads were saved.
- Implementing a backup and restore feature.

## License

This project is available for personal use, learning, and further development. Add a specific open-source license if you intend to distribute it publicly.

---

**Lead Tracker** — Save useful links. Organize your research. Keep your leads within reach.