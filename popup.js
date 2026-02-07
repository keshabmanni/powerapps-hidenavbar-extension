document.addEventListener('DOMContentLoaded', () => {
    const checkbox = document.getElementById('hideNavCheckbox');
    const status = document.getElementById('status');

    // Elements
    const mainContent = document.getElementById('mainContent');
    const notSupported = document.getElementById('notSupported');

    // Load saved state and sync with URL
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const tab = tabs[0];

        // precise domain check
        if (tab && tab.url && tab.url.includes('apps.powerapps.com')) {
            // Show main content, hide not supported message
            if (mainContent) mainContent.style.display = 'block';
            if (notSupported) notSupported.style.display = 'none';

            let urlHasParam = false;
            try {
                const url = new URL(tab.url);
                urlHasParam = url.searchParams.has('hidenavbar');
            } catch (e) {
                // Ignore invalid URLs
            }

            chrome.storage.sync.get(['hidenavbar'], (result) => {
                const isEnabled = result.hidenavbar === true || urlHasParam;
                checkbox.checked = isEnabled;

                // If URL has param but storage doesn't, sync storage to true
                if (urlHasParam && !result.hidenavbar) {
                    chrome.storage.sync.set({ hidenavbar: true });
                }
            });
        } else {
            // Not on PowerApps site
            if (mainContent) mainContent.style.display = 'none';
            if (notSupported) notSupported.style.display = 'block';
        }
    });

    // Save state on change
    checkbox.addEventListener('change', () => {
        chrome.storage.sync.set({ hidenavbar: checkbox.checked }, () => {
            status.textContent = 'Saved! Reload page to apply.';
            setTimeout(() => {
                status.textContent = '';
            }, 2000);
        });
    });

    // Reload button handler
    const reloadBtn = document.getElementById('reloadBtn');
    if (reloadBtn) {
        reloadBtn.addEventListener('click', () => {
            chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                const tab = tabs[0];
                if (tab) {
                    if (checkbox.checked) {
                        // If checked, just reload (content script will add param if missing or keep it)
                        chrome.tabs.reload(tab.id);
                    } else {
                        // If unchecked, remove param from URL and update
                        try {
                            const url = new URL(tab.url);
                            if (url.searchParams.has('hidenavbar')) {
                                url.searchParams.delete('hidenavbar');
                                chrome.tabs.update(tab.id, { url: url.toString() });
                            } else {
                                chrome.tabs.reload(tab.id);
                            }
                        } catch (e) {
                            chrome.tabs.reload(tab.id);
                        }
                    }
                    window.close(); // Close popup after action
                }
            });
        });
    }
});
