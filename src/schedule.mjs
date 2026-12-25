// Prepares the automatic posting job of this Mac. "print" only shows it. Installing it is a separate step, described in README.md.
import { writeFileSync, mkdirSync, existsSync } from "node:fs"; import { HOME } from "./state.mjs";
const node = ["/opt/homebrew/bin/node", "/usr/local/bin/node"].find(existsSync) ?? process.execPath; // stable path, survives Node updates
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;"), xml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>Label</key><string>com.doomeddave.posting</string>
<key>ProgramArguments</key><array><string>${esc(node)}</string><string>${esc(HOME)}src/publish.mjs</string><string>tick</string><string>--live</string></array>
<key>WorkingDirectory</key><string>${esc(HOME)}</string>
<key>EnvironmentVariables</key><dict><key>PATH</key><string>/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin</string></dict>
<key>StartInterval</key><integer>900</integer>
<key>StandardOutPath</key><string>${esc(HOME)}output/posting.log</string><key>StandardErrorPath</key><string>${esc(HOME)}output/posting.log</string>
</dict></plist>
`;
if (process.argv[2] === "write") { mkdirSync(HOME + "output", { recursive: true }); writeFileSync(HOME + "output/com.doomeddave.posting.plist", xml); console.log("Written to output/com.doomeddave.posting.plist. It is NOT switched on."); } else console.log(xml);
