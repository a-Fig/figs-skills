import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";

export async function chromePort(chrome, profile) {
  try {
    return await new Promise((done, fail) => {
      let text = "";
      const clean = () => {
        clearTimeout(timer);
        chrome.stderr.off("data", data);
        chrome.off("error", error);
        chrome.off("exit", exited);
      };
      const error = (cause) => {
        clean();
        fail(cause);
      };
      const exited = (code, signal) => error(new Error(`Chrome exited before startup: ${code ?? signal}`));
      const data = (chunk) => {
        text += chunk;
        const match = text.match(/DevTools listening on ws:\/\/[^:]+:(\d+)\//);
        if (match) {
          clean();
          done(Number(match[1]));
        }
      };
      const timer = setTimeout(() => error(new Error("Chrome did not start")), 20000);
      chrome.stderr.on("data", data);
      chrome.on("error", error);
      chrome.on("exit", exited);
    });
  } catch (error) {
    await closeChrome(chrome, profile);
    throw error;
  }
}

// Ends Chrome and deletes its profile. On Windows, killing chrome.exe alone
// leaves its GPU, renderer and crashpad processes holding files in the profile,
// so an immediate delete failed (silently, under force) and every run leaked
// 20–30 MB into the temp folder. Kill the whole tree, wait for the exit, and
// retry the delete for up to 15 s while the last handles close (rmSync's own
// maxRetries gave up too soon).
export async function closeChrome(chrome, profile) {
  const running = chrome.exitCode === null && chrome.signalCode === null;
  const exited = running ? new Promise((done) => chrome.once("exit", done)) : Promise.resolve();
  if (running) {
    const tree = process.platform === "win32" && chrome.pid && spawnSync("taskkill", ["/pid", String(chrome.pid), "/t", "/f"], { stdio: "ignore", windowsHide: true }).status === 0;
    if (!tree) chrome.kill("SIGKILL");
  }
  let timer;
  await Promise.race([exited, new Promise((done) => (timer = setTimeout(done, 5000)))]);
  clearTimeout(timer);
  for (let waited = 0; ; waited += 250) {
    try {
      rmSync(profile, { recursive: true, force: true });
      return;
    } catch (error) {
      if (waited >= 15000) return console.error(`could not delete the Chrome profile ${profile}: ${error.code ?? error.message}`);
      await new Promise((done) => setTimeout(done, 250));
    }
  }
}
