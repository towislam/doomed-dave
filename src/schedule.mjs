// Prepares the automatic jobs of this Mac: posting (every 15 minutes) or, with "results" as last word, the results check (every day at 9:05). "print" only shows it. Installing it is a separate step, described in README.md.
import { writeFileSync, mkdirSync, existsSync } from "node:fs"; import { HOME } from "./state.mjs";
const node = ["/opt/homebrew/bin/node", "/usr/local/bin/node"].find(existsSync) ?? process.execPath; // stable path, survives Node updates
const R = process.argv.includes("results"), name = R ? "com.doomeddave.results" : "com.doomeddave.posting", log = R ? "results.log" : "posting.log";
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;"), xml = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>Label</key><string>${name}</string>
<key>ProgramArguments</key><array><string>${esc(node)}</string><string>${esc(HOME)}src/${R ? "results" : "publish"}.mjs</string><string>${R ? "daily" : "tick"}</string><string>--live</string></array>
<key>WorkingDirectory</key><string>${esc(HOME)}</string>
<key>EnvironmentVariables</key><dict><key>PATH</key><string>/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin</string></dict>
${R ? "<key>StartCalendarInterval</key><dict><key>Hour</key><integer>9</integer><key>Minute</key><integer>5</integer></dict>" : "<key>StartInterval</key><integer>900</integer>"}
<key>StandardOutPath</key><string>${esc(HOME)}output/${log}</string><key>StandardErrorPath</key><string>${esc(HOME)}output/${log}</string>
</dict></plist>
`;
if (process.argv[2] === "write") { mkdirSync(HOME + "output", { recursive: true }); writeFileSync(`${HOME}output/${name}.plist`, xml); console.log(`Written to output/${name}.plist. It is NOT switched on.`); } else console.log(xml);
