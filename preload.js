
const { contextBridge } = require("electron");
const os = require("os");

contextBridge.exposeInMainWorld("system", {
	name: "Our OS",
	platform: process.platform,
	architecture: os.arch(),
	totalMemory: os.totalmem(),
	freeMemory: os.freemem()
});
