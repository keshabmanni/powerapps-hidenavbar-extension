# PowerApps Extension: Nav Hider

A powerful Chrome extension that enhances your PowerApps experience by detecting when you are on a PowerApps page (`apps.powerapps.com`) and giving you the option to hide the navigation bar by managing the `&hidenavbar=true` URL parameter.

## Features

### 1. Smart Navigation Hiding
*   **Toggle Switch**: Easily hide or show the navigation bar using the intuitive toggle switch in the popup.
*   **Automatic URL Adjustment**: When enabled, the extension automatically appends `&hidenavbar=true` to your PowerApps URL.
*   **Parameter Cleanup**: When disabled, the extension intelligently removes `&hidenavbar=true` from your URL so you can restore the default view.

### 2. Bi-Directional Synchronization
*   **URL Sync**: If you navigate to a URL that already has `&hidenavbar=true`, the extension automatically detects this and updates its toggle state to "ON".
*   **Storage Sync**: Enabling the feature from the popup saves your preference across browser sessions.

### 3. Smart Reload Button
*   **Instant Application**: A dedicated "Reload Page" button in the popup allows you to apply changes immediately without manually refreshing the browser.
*   **Intelligent Logic**:
    *   If **Enabled**: Reloads the page (the extension ensures the parameter is present).
    *   If **Disabled**: Actively strips the `hidenavbar` parameter from the URL before reloading, ensuring the navigation bar reappears.

### 4. Domain Awareness
*   **Context-Aware Popup**: The extension intelligently checks your active tab.
    *   **Supported**: On `apps.powerapps.com`, you see the full control panel.
    *   **Unsupported**: On any other website, it displays a "Not supported on this page" message to avoid confusion.

## Installation

1.  Open Chrome or Edge.
2.  Navigate to `chrome://extensions` or `edge://extensions`.
3.  Enable **"Developer mode"** (toggle in the top right corner).
4.  Click **"Load unpacked"**.
5.  Select the folder containing this extension (`powerapps-extension`).

## Sharing this Extension

Since this extension is not on the Chrome Web Store, you can share it with others by:
1.  Zipping the extension folder.
2.  Sending the `.zip` file to them.
3.  Telling them to unzip it and follow the **Installation** steps above.

## Usage

1.  Navigate to any PowerApp at `https://apps.powerapps.com/...`
2.  Click the extension icon in your browser toolbar.
3.  Toggle the **"Hide Nav Bar"** switch.
4.  Click **"Reload Page"** to see the changes instantly.

## Permissions

*   `storage`: To save your preference (Hide/Show navbar).
*   `activeTab`: To detect the current URL and domain.
*   `scripting`: To execute logic on the page (though main logic is URL-based).
*   `host_permissions`: Strictly limited to `*://apps.powerapps.com/*`.
