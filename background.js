async function ensureOffscreen() {
	// Only create once
	if (await chrome.offscreen.hasDocument()) return;

	await chrome.offscreen.createDocument({
		url: "offscreen.html",
		reasons: ["CLIPBOARD"],
		justification: "Need to copy text to clipboard"
	});
}

chrome.commands.onCommand.addListener(async (command) => {
	if (command === "copy-url") {
		const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
		if (tab?.url) {
			await ensureOffscreen();
			chrome.runtime.sendMessage({ type: "copy", text: tab.url });
		}
	}
});

