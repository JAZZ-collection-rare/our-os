
const { app, BrowserWindow } = require("electron");
const path = require("path");

function createDesktop() {
	const window = new BrowserWindow({
		width: 1200,
		height: 750,
		minWidth: 800,
		minHeight: 500,
		title: "Our OS",
		autoHideMenuBar: true,
		webPreferences: {
			preload: path.join(__dirname, "preload.js"),
			contextIsolation: true,
			nodeIntegration: false
		}
	});

	window.loadFile("desktop/index.html");
}

app.whenReady().then(() => {
	createDesktop();

	app.on("activate", () => {
		if (BrowserWindow.getAllWindows().length === 0) {
			createDesktop();
		}
	});
});

app.on("window-all-closed", () => {
	if (process.platform !== "darwin") {
		app.quit();
	}
});
