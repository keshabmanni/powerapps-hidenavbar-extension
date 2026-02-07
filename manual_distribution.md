# Distributing usage Without the Chrome Web Store

Since you don't want to pay the $5 developer fee, you cannot publish to the official Chrome Web Store. However, you can still share your extension with others by sending them the file, and they can install it manually.

## Method: "Load Unpacked" (Recommended)

This is the standard way for developers and users to use extensions that aren't on the store.

### Step 1: Prepare the Extension for Users
1.  Put all your extension files (`manifest.json`, `popup.html`, `popup.js`, `content.js`, icons) into a single folder.
2.  Zip this folder (Right-click > Send to > Compressed folder).
3.  Name it `PowerApps-Nav-Hider.zip`.
4.  Send this `.zip` file to your users (via email, Google Drive, GitHub, etc.).

### Step 2: Instructions for Your Users
You will need to tell your users how to install it. Here are the instructions you can give them:

1.  **Download** the `.zip` file and **Extract/Unzip** it to a folder on your computer.
2.  Open Google Chrome.
3.  Type `chrome://extensions` in the address bar and press Enter.
4.  Toggle **"Developer mode"** on in the top right corner.
5.  Click the **"Load unpacked"** button that appears in the top left.
6.  Select the **folder** that you just extracted (the one containing `manifest.json`).
7.  The extension is now installed and active!

### Limitations
-   **Security Warning:** Chrome may ask users to confirm they want to keep "developer mode" extensions enabled.
-   **Updates:** Users won't get automatic updates. You'll have to send them a new zip file, and they will have to delete the old one and "Load unpacked" again (or just click the reload button on the extension card).
-   **No Discovery:** Random users won't find it on the store; you have to send it to them directly.
