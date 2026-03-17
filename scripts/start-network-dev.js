#!/usr/bin/env node
/**
 * Start Next.js dev server on port 3030, bound to all interfaces,
 * so coworkers on the same network/VPN can open http://YOUR_IP:3030/
 * Usage: npm run dev:network
 */
const { spawn } = require("child_process");
const os = require("os");

const PORT = 3030;

function getLocalIP() {
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const iface of ifaces[name]) {
      if (iface.family === "IPv4" && !iface.internal) {
        return iface.address;
      }
    }
  }
  return null;
}

const ip = getLocalIP();
const base = ip ? `http://${ip}:${PORT}` : `http://localhost:${PORT}`;

console.log("\n  Share with coworkers (same network/VPN):\n");
console.log("    " + base + "/");
console.log("    " + base + "/v2");
console.log("\n  (Dev server starting on port " + PORT + ". Press Ctrl+C to stop.)\n");

const child = spawn("npx", ["next", "dev", "-p", String(PORT), "--hostname", "0.0.0.0"], {
  stdio: "inherit",
  cwd: require("path").resolve(__dirname, ".."),
});

child.on("exit", (code) => process.exit(code ?? 0));
