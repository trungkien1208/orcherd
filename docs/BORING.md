# The boring stuff 🥱

You clicked. Respect. Here's everything nobody reads.

[← back to the fun part](../README.md)

## What you get

<table>
  <tr>
    <td width="50%"><img src="agents.png" alt="An open project: one card per agent with model, context and RAM" /></td>
    <td width="50%"><img src="process.png" alt="PROCESS: a little train per working agent between THINK, CODE, TEST and DONE" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Projects</b> · open as many as you like, every agent at a glance</sub></td>
    <td align="center"><sub><b>PROCESS</b> · trains. yes, trains. 🚂</sub></td>
  </tr>
</table>

- 🗂 **Projects**: cards per agent (model, context, RAM in green, yellow, red). Pick an icon from ~150 emoji. Drag one by its top line to reorder: its name follows the pointer, and a dashed pink gap opens in the list where it will land, above or below the project under the pointer. At the list's top edge (or over the PROJECTS line) it goes first, at its bottom edge last, and the list scrolls there; let go off the list and nothing moves. The menu beside PROJECTS sorts them: **Custom** (your order, the one a drag changes), name **A → Z** or **Z → A**, **Last used** (a project counts once it stays open 10 seconds), date created (the folder's, **newest** or **oldest** first), or **Needs you first**. A sorted list holds still while the pointer is on it, so a click never moves the project under it.
- 🧭 **Project setup**: a project you add asks once which working rules go in its `CLAUDE.md` and which skills to install; the same list stays in **Settings › Projects**, where the asking can be turned off (`ask_setup = false` under `[orcha]` in `~/.config/orcherd/config.toml`). Not for worktrees, remote projects or several projects imported at once.
- 🌳 **Worktrees**: projects in one repo share a card, like Orca: a line per checkout (MAIN first), **+ worktree** to branch off, right-click › Remove worktree… (the branch stays).
- 🖥 **Shells**: a shell running something shows it (`pnpm dev`) with a running dot, in the sidebar, its title bar and its tab; the ports it serves show as `:3000`, a click opens them.
- 🔄 **Resume**: Herdr crashed or the Mac rebooted? Each Claude and Codex chat comes back in its pane (`claude --resume`, `codex resume`), no retyping.
- 📊 **RAM**: the status bar shows Herdr in all (the window, herdr-core and every agent); hover for the split.
- 🚂 **PROCESS**: each working agent is a train between THINK, CODE, TEST and DONE. Click one to jump there.
- ⛽ **FUEL**: what's left on the plan of the agent in front of you: Claude, Codex or Cursor.
- 👥 **CREW**: the subagents of the Claude in front of you, live, at the top of the right panel: what each one is doing, its model, context and a rough cost. Finished ones stay 5 minutes. Click one for everything it did: its brief, each tool it called, its report. Read from Claude's own files, so it works for every chat and account with no plugin.
- 🔁 **ACCOUNTS**: add one, sign in, **SWITCH** the chat in front of you (keep running, restart, or a new pane with notes).
- 📁 **FILES**: the project's files beside INFO, search by name or text, a viewer next to your work. Right-click a file or folder: open it in the editor, its app or Finder, a new tab in a folder, copy its path. Markdown reads as a page (flip to SOURCE any time).
- 🔎 **FIND**: `⌘O` a file, `⌘⇧F` text in the project, `⌘F` text in the pane, `⌘L` links.
- 🔗 **Links**: right-click a link in a terminal to open or copy it, even the ones Claude shows only by name, even when they wrap.
- 🎨 **Looks**: folder tabs in the agent's color, Brutal, Matcha and Ocean themes, light and dark.

## Keys

| Keys | Does |
| --- | --- |
| `⌘O` | open a file by name |
| `⌘⇧F` | search text in the project |
| `⌘F` | search what the pane shows |
| `⌘L` | links and paths the pane printed (`⌘C` copies one) |
| `⌘,` | settings |
| `⌘W` | close the tab (the project too, on its last tab) |
| `⌘⇧W` | close the pane (the project too, on its last pane) |

`⌘P` stays Herdr's terminal picker. All of these work only while the orcha layout is on.


## Accounts, switching and hand-off

- **A project has its Claude account** (once you have more than one): it shows under the project's name in the sidebar; click it to pick another. Picking opens nothing: new chats **and new shells** in the project start on it (NEW › Shell, New tab, Split), so `claude` typed by hand runs on the project's account too. The shell in front moves with it; other chats and shells already open stay where they are. The first Claude you start in a project from **+ NEW** asks which account, and later ones start there. **Claude account…** (`A` in NEW, or the project's right-click menu) changes it for new chats. That account is the project's own: a chat there running on any other account is BORROWED (FUEL says so), and **RETURN** in ACCOUNTS moves it back. ACCOUNTS marks it **PROJECT**; **USE FOR …** (`p`) on another account makes that one the project's. After a crash, a chat is resumed on its own account.
- **SWITCH** moves the chat in front of you to an account. Claude to Claude asks how, unless Settings › Hand-off already says:
  - **Keep running**: same chat, no restart; Claude picks up the new sign-in within half a minute. Every chat started in the same folder moves with it. The chat borrows the account: FUEL says BORROWED, and in ACCOUNTS its own account says HOME, where **RETURN** ends the borrow.
  - **Restart**: same chat, Claude starts again on the account. Only this pane moves.
  - **New pane**: a new agent opens beside the old one with short notes, sums up and waits for your go.
  - Another kind of agent (Codex, Cursor) always gets a new pane.
- Open ACCOUNTS and press Enter: the cursor starts on **BEST**, the account with more fuel than the one in use. Fuel that could not be read is never BEST.
- An account that sits idle keeps its last numbers ("last read Tue 09:38"); a window that reset since counts as full.
- **Settings › Accounts** shows the default with a **Return** button while the main folder's chats borrow another account: new chats start on the borrowed one until then.
- **Two accounts in two projects at once?** Yes: open Claude normally in one, and in the other SWITCH with **Restart** or **New pane**.
- **Rename** an account: `e` in ACCOUNTS, or **Rename** in Settings › Accounts. Only the name shown changes; its sign-in and chats stay.
- **ADD ACCOUNT** (`a`): name it, sign in in the pane that opens. Chats, settings and skills are shared between accounts.
- **From a shell**: with a shell in front, SWITCH starts Claude right there on the account you pick. A pane stays on its chat's account: quit Claude, type `claude`, and it starts on the same account.
- **Bypass**: in ACCOUNTS, **SWITCH**, **RESTART** and **NEW PANE** each have a **+ BYPASS** button beside them. The plain one asks for permissions, even if the chat skipped them before. **SWITCH + BYPASS** (`b`) goes at once: a restart, or a new pane if Settings › Hand-off says so. On the **IN USE** row, `b` turns bypass on or off without changing the account. A switch Orcherd makes by itself (Settings › Hand-off) asks nothing and keeps what the chat had. The sidebar marks these chats **⚡ bypass**, and their project with a ⚡. NEW has a **Claude · bypass** row (`B`) that starts Claude with `--dangerously-skip-permissions`. The chat keeps the flag when it is restarted on another account, handed off, or resumed after a crash.
- **Gemini accounts**: add as many as you like in Settings › Accounts (or ADD ACCOUNT in front of a Gemini). Each signs in with Google in a folder of its own (`GEMINI_CLI_HOME` under `~/.config/orcherd/gemini`), with `~/.gemini`'s settings and chats linked in. NEW has a Gemini row per account. **SWITCH** from Gemini to another Gemini account restarts the same chat there (`gemini --resume latest`). Gemini shares no plan limits, so no fuel.
- **SIGN IN** shows when orcha can't read an account's fuel, with the reason. `r` asks every account right now.
- **Settings › Hand-off** puts three marks on the fuel bar: ask the agent for a checklist, offer to switch, switch by itself. Kept in Orcherd's own `~/.config/orcherd/config.toml`.

### Token Station hub accounts

Pair this Mac in Settings › Accounts › Token Station after comparing the hub's
certificate check. Hub accounts appear with a HUB tag. Starting one, or
switching to one with Restart or New pane, runs `tokenstation.py run <id>` for
that pane. It sets the hub relay endpoint only in the new Claude Code process;
Orcherd does not change your global Claude settings. A local account or a
plain `claude` command keeps its own connection.

The hub checks the pane's lease on each request. End day, Stop, or machine
revocation blocks further relay requests. Orcherd stops the pane at its next
sync and keeps its chat for a later restart. The hub's setup-token stays on
the hub for these runs. Clients from older Token Station versions may already
have copied a setup-token; updating the hub cannot revoke that copy at
Anthropic.
Unpair stops this Mac's hub panes, releases their leases when the hub is
reachable, and keeps their chats. Revoke the machine on the hub separately.
Settings → Accounts and the ACCOUNTS switcher have separate Local and Hub tabs. If the hub's address changes, use
**Change address** in the Hub tab; it verifies the same pinned certificate
and keeps the pairing. Restart running hub panes afterward.


## Opening links and files

A page opens in your browser, a folder in Finder, a picture, PDF or document in its app, code in the viewer at its line (`file.rs:42`). A path that isn't where it says is looked for in the project. Links Claude shows only by name are read from its conversation.

In a split tab, orcha learns where a pane is when the pointer passes over its title bar; if a right-click finds nothing, select the link first.

Open a file type somewhere else in Orcherd's `~/.config/orcherd/config.toml`:

```toml
[orcha.open_with]
md = "editor"          # cursor, code or zed, at the line
png = "system"         # the system's app
log = "folder"         # show it in Finder
rs = "editor:zed {path}:$L"
```


## Something looks wrong

- **Herdr looks the same.** Still on another layout: `⌘⇧P` → `layout.switch` → **orcha**.
- **FUEL and ACCOUNTS are empty.** Claude, Codex and Cursor show up by themselves once their CLI is installed; press `r` in ACCOUNTS, or add one there. Orcherd needs `python3` (`xcode-select --install`).
- **Signed in, but FUEL asks to sign in, or ACCOUNTS has a 🔑 box.** Claude couldn't write the macOS Keychain and kept its sign-in in `~/.claude/.credentials.json`. FUEL reads the file too. To switch accounts again, use the box's button: **MOVE TO KEYCHAIN**, **UNLOCK** (your Mac's password), or **KEYCHAIN ACCESS** (Settings › Reset Default Keychain, usually after the Mac's password changed; then SIGN IN again).
- **Herdr says "out of memory" after updates.** Quit it (`⌘Q`) and open it again. Your agents keep running.
- **A panel is blank.** `herdr-app check ~/.config/herdr-app/mods/orcha` says what broke. [Open an issue](https://github.com/trungkien1208/orcherd/issues) with it.
- **Two Claude chats in one folder show the same model.** Known: they share the folder's newest conversation.
- **Agents gone after a crash or reboot.** orcha resumes each chat it saw in the last 5 seconds before. Two Claude chats in one folder come back as one (they share the folder's newest conversation); start the other with `claude --resume`.


## Uninstall, and where the installer writes

The installer writes into `~/.config/herdr-app` (or `$HERDR_APP_HOME`): `layouts/orcha.json` and its `orcha.svg` preview, `themes/orcha-*.json`, `mods/orcha/`, orcha's keys in `keys.json` (only for the orcha layout) and the Matcha theme in `settings.json` if you had none. Herdr's own files and yours are left alone. Orcherd keeps its accounts and settings in `~/.config/orcherd`, its fuel cache and what CREW read of each subagent in `~/.cache/orcherd` and its saved sign-ins in the Keychain (items named `orcherd-…`). None of it is the terminal orcha's, which Orcherd doesn't need.

Quit Herdr first (`⌘Q`): `uninstall.sh` won't run while it's open, because Herdr writes these files as it goes.

```sh
curl -fsSL https://raw.githubusercontent.com/trungkien1208/orcherd/HEAD/uninstall.sh | sh               # start over
curl -fsSL https://raw.githubusercontent.com/trungkien1208/orcherd/HEAD/uninstall.sh | sh -s -- --all  # leave for good
```

`sh uninstall.sh [--all]` does the same from a clone. Running it twice is safe.

- **Both** remove the files listed above, plus what an install cut short left behind (`.orcha-install.*`, `*.orcha-tmp`). From `keys.json` they remove only the 7 keys the installer bound, so your own keys under `layout:orcha` stay. From `settings.json` they remove only an `orcha-*` theme, so a light or dark theme of yours stays. The layout pick in `shared.json` goes when it is `orcha`, and Herdr opens on its own layout. A JSON file that doesn't parse is left as it is.
- **Without `--all`**, accounts, settings, projects and the Token Station pairing stay, so `install.sh` brings Orcherd back as it was. Afterwards, do `layout.switch` → orcha again.
- **`--all`** also removes these:
  - The Token Station pairing, through `tokenstation.py forget`: it releases what was borrowed and deletes the device key. Revoke the Mac on the hub's Machines page too.
  - `~/.config/orcherd` and `~/.cache/orcherd`.
  - Every `orcherd-…` Keychain item, plus the `Claude Code-credentials-…` item Claude kept for each account folder it removes.
  - The mod's own store (`data/orcha*`) and the `orcha.*` keys in Herdr's `shared.json`.
- **Chats stay.** An account folder under `~/.config/orcherd/claude` (or `station`) is mostly links into `~/.claude`: the links go, never what they point at. A folder with a real `projects` folder holds chats of its own, so it is kept and named.
- **`--all` refuses while a chat runs** with `CLAUDE_CONFIG_DIR` in `~/.config/orcherd`. End that chat, or RETURN it to the default account, then run it again.
- **Signed in afterwards:** plain `claude` keeps the account `~/.claude` is on now, and the script names it. Other accounts need `/login` if you add them back.
- **Token Station's own client** (`~/.local/share/token-station-client`, for a Mac without Orcherd) shares the station files. When it is installed, `station*` files and the `orcherd-station-device` item stay; `tokenstation uninstall` removes them.


## For contributors

- `mods/orcha/` is the plugin. `main.js` picks the part a layout block asks for; `ui.js` holds the look.
- `catalog.js` holds the working rules and suggested skills of Settings › Projects: edit it directly.
- `project-setup.js` reads and writes them for a project; Settings › Projects and PROJECT SETUP (`setup.js`, opened by `left.js` on a new project) both use it.
- `settings.js` starts from Herdr's settings page: compare with a new Herdr's `frame/settings/main.js` on updates.
- Animate with Herdr's native `.loop`, `.transition` and `.frames`, never timers.
- Loop: `sh install.sh`, `herdr-app check ~/.config/herdr-app/mods/orcha`, `herdr-app shot shot.png`. Herdr refuses reloads after many in one run: batch your installs.
- Releasing: bump `VERSION` in `mods/orcha/version.js`, commit, tag `vX.Y.Z`, `gh release create`. Installed copies ask GitHub's latest release every few hours, show a pink pill in the header, and Settings › 🐋 orcha installs that tag (`ORCHA_REF=vX.Y.Z` for `install.sh`).
