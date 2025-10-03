
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
	if (msg.type === "copy") {
		try {
			const textarea = document.createElement("textarea");
			textarea.value = msg.text;
			document.body.appendChild(textarea);
			textarea.select();
			document.execCommand("copy");
			document.body.removeChild(textarea);
			console.log("Copied to clipboard (execCommand):", msg.text);
			sendResponse({ success: true });
		} catch (err) {
			console.error("Clipboard copy failed:", err);
			sendResponse({ success: false, error: err.message });
		}
		return true; // keep sendResponse alive
	}
});


