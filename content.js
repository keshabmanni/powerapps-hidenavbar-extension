// Check if the setting is enabled
chrome.storage.sync.get(['hidenavbar'], function (result) {
    const url = new URL(window.location.href);
    const hasParam = url.searchParams.has('hidenavbar');

    if (hasParam) {
        // If param exists, ensure storage matches (Enable extension)
        if (!result.hidenavbar) {
            chrome.storage.sync.set({ hidenavbar: true });
        }
    } else {
        // If param missing, check storage
        if (result.hidenavbar) {
            url.searchParams.set('hidenavbar', 'true');
            window.location.replace(url.toString());
        }
    }
});
