// NEW, as in the terminal orcha: from + NEW (the sidebar) and the tab strip.
// First a shell or an installed agent in a new tab of the project in front,
// then New project…; that opens NEW PROJECT: another folder (the system's
// picker), a typed path, projects from other tools (import.js), the
// current project's folder again, or a new worktree.
//
// With more than one Claude account, a project has its own: the first Claude
// started in it asks which (the ACCOUNT page), and later ones start there.
// "Claude account…" (A, or the project's right-click menu) changes it.
// Claude also has a "bypass" row (B): the same chat, started with
// --dangerously-skip-permissions.

import { svg, image, div } from "gpui-kit";
import { v_flex, InputState, Input } from "gpui-base";
import { spaces, knownAgents, run, exec, pickFolder, props, closeOverlay, openOverlay, shared, setShared, notify } from "herdr";
import { tokens, drawMenu, expandHome, openWorktree, fuelLeft } from "./ui.js";
import { readAccounts, readProjectAccounts, setProjectAccount, startOn, notifyError, isStation, BYPASS, BYPASS_MARK, openShell, shellFollows } from "./accounts-data.js";
import { location } from "./files.js";
import { openImport } from "./import.js";

// The agents each machine reported last time, shown at once while
// knownAgents() asks again. Herdr's new-menu keeps its own: read, never written.
const KNOWN = "orcha.knownAgents";
const cachedAgents = (machine) => shared(KNOWN)?.[machine ?? ""] ?? shared("new-menu.agents")?.[machine ?? ""] ?? [];

/** Opens NEW, on the agent page (or NEW PROJECT when no project is open). */
export function openNew() {
  const n = cachedAgents(spaces().find((s) => s.active)?.machine).filter((a) => a.installed).length;
  openOverlay({ mod: "orcha", props: { part: "new" }, kind: "popup", at: "pointer", frame: "none", width: 280, height: Math.min(520, Math.max(250, 120 + (n + 4) * 30)) });
}

/** Opens NEW on the ACCOUNT page for project `space`: which Claude account its chats start on. */
export function openProjectAccount(space) {
  openOverlay({ mod: "orcha", props: { part: "new", page: "account", space }, kind: "popup", at: "pointer", frame: "none", width: 280, height: 300 });
}

const short = (a) => (a.label ?? a.id).split("·").pop().trim();

/** A project in `folder`, on this computer. */
const openProject = (folder) => run("space.new", { folder, machine: "" });

/** NEW PROJECT › Another folder: the system's picker, then the project. Run
 *  by the header (orcha.new-project), which stays open while the picker is
 *  up: this popup closes when it loses focus. */
export async function browseProject() {
  const folder = await pickFolder({ prompt: "Open project" }).catch(() => null);
  if (folder) openProject(folder);
}

export default class New {
  constructor(cx) {
    const asked = props() ?? {};
    this.space = spaces().find((s) => s.id === asked.space) ?? spaces().find((s) => s.active) ?? null;
    this.page = asked.page === "account" && this.space ? "account" : this.space ? "agent" : "project";
    this.only = this.page === "account"; // opened for the account alone: picking one closes
    this.accounts = []; // the Claude accounts, when there is more than one to choose from
    this.geminis = []; // the Gemini accounts, when there is more than one: a row each
    this.account = null; // this project's
    this.starting = null; // { agent, bypass }: the Claude that waits for an account to be picked
    this.at = 0;
    this.typing = false;
    this.error = null;
    const machine = this.space?.machine ?? null;
    this.agents = cachedAgents(machine);
    this.path = InputState.new({ placeholder: "/path/to/project or ~/code/app" });
    this.path.on("submit", (_e, cx) => this.submitPath(cx));
    this.handle = cx.focus_handle();
    this.handle.focus();
    cx.timer.after(300, () => this.handle.focus());
    cx.spawn(async (cx) => {
      try {
        this.agents = await knownAgents({ on: machine });
        setShared(KNOWN, { ...shared(KNOWN), [machine ?? ""]: this.agents });
      } catch {
        // the cached list stays
      }
      cx.notify();
    });
    cx.spawn(async (cx) => {
      const [{ list }, projects] = await Promise.all([readAccounts(), readProjectAccounts()]);
      const claudes = list.filter((a) => a.kind === "claude");
      this.accounts = claudes.length > 1 ? claudes : [];
      const geminis = list.filter((a) => a.kind === "gemini");
      this.geminis = geminis.length > 1 ? geminis : [];
      this.account = claudes.find((a) => a.id === projects[this.space?.folder]) ?? null;
      cx.notify();
    });
  }

  // Claude on `account`, in a new tab of this project.
  start({ agent, bypass }, account) {
    startOn(account, { space: this.space?.id, name: agent.name, bypass }).then((failed) => {
      if (failed) notifyError({ title: "The chat did not start", body: failed, level: "error", timeout: 8000 });
      closeOverlay(props()?.overlay);
    });
    return true;
  }

  // The popup stays open until the shell is up: closing it ends this code,
  // and openShell still waits on the project's account.
  shell() {
    openShell({ space: this.space?.id }).finally(() => closeOverlay(props()?.overlay));
    return true;
  }

  // The ACCOUNT page's pick: the project's account from now on, and the Claude that waited for it.
  pick(account) {
    setProjectAccount(this.space?.folder, account.id).then(async (failed) => {
      if (failed) return notifyError({ title: "The account was not saved", body: failed, level: "error" });
      this.account = account;
      setShared("orcha.fuelRev", Date.now()); // FUEL and the sidebar: who borrows changed
      if (this.starting) return this.start(this.starting, account);
      const stayed = await shellFollows(this.space?.folder, account);
      if (stayed) notifyError({ title: "The shell in front kept its account", body: stayed, level: "error" });
      if (this.only) {
        notify({ title: `${this.space?.name ?? "This project"} starts Claude on ${account.label ?? account.id}`, body: "New Claude chats and new shells here start on it: open one when you want it. The shell in front moves too; other chats and shells already open stay where they are.", level: "success", timeout: 6000 });
        return closeOverlay(props()?.overlay);
      }
      this.show("agent");
    });
    return true;
  }

  // The shown page's rows: { glyph, label, hint, act }. `act` returning true
  // keeps the popup open (another page, the path field).
  rows(k) {
    const space = this.space;
    if (this.page === "agent") {
      const installed = this.agents.filter((a) => a.installed);
      return [
        { glyph: "terminal", label: this.account ? `Shell · ${short(this.account)}` : "Shell", act: () => this.shell() },
        ...installed.flatMap((a, i) => {
          // Claude starts on the project's account; the first time, it asks which.
          const mine = a.key === "claude" && this.accounts.length > 0;
          const glyph = a.tint ? svg(a.icon).size(14).text_color(k.ink) : image(a.icon).size(14);
          const act = (bypass) => () => {
            if (!mine) return run("tab.new", { name: a.name, space: space?.id, argv: bypass ? ["env", BYPASS_MARK, ...a.run, BYPASS] : a.run });
            if (this.account) return this.start({ agent: a, bypass }, this.account);
            this.starting = { agent: a, bypass };
            return this.show("account");
          };
          const label = mine && this.account ? `${a.name} · ${short(this.account)}` : a.name;
          const row = { glyph, label, hint: i < 9 ? String(i + 1) : "", act: act(false) };
          // Gemini, with more than one account: a row each, started on it.
          if (a.key.includes("gemini") && this.geminis.length) {
            return this.geminis.map((g, n) => ({ glyph, label: `${a.name} · ${short(g)}`, hint: n === 0 && i < 9 ? String(i + 1) : "", act: () => this.start({ agent: a, bypass: false }, g) }));
          }
          if (a.key !== "claude") return [row];
          return [row, { glyph: "zap", label: `${label} · bypass`, hint: "B", act: act(true) }];
        }),
        ...(this.accounts.length && installed.some((a) => a.key === "claude")
          ? [{ glyph: "user-round", label: this.account ? "Claude account…" : "Choose Claude account…", hint: "A", act: () => ((this.starting = null), this.show("account")) }]
          : []),
        null,
        { glyph: "plus", label: "New project…", hint: "P", act: () => this.show("project") },
      ];
    }
    if (this.page === "account") {
      return this.accounts.map((a, i) => {
        const left = [fuelLeft(a.limits?.session), fuelLeft(a.limits?.weekly)].filter((v) => v != null);
        return {
          glyph: "user-round",
          label: `${a.id === this.account?.id ? "✓ " : ""}${a.label ?? a.id}`,
          hint: `${isStation(a) ? "HUB " : ""}${left.length ? `${Math.min(...left)}%` : ""}${i < 9 ? `  ${i + 1}` : ""}`.trim(),
          key: i < 9 ? String(i + 1) : null,
          act: () => this.pick(a),
        };
      });
    }
    const rows = [
      { glyph: "search", label: "Another folder", hint: "BROWSE", act: () => run("orcha.new-project") },
      { glyph: "file", label: "Enter folder path", hint: "TYPE", act: () => this.startTyping() },
      { glyph: "history", label: "Import from Cursor, Claude…", hint: "I", act: () => openImport() },
    ];
    if (space?.folder) rows.push({ glyph: "git-fork", label: `${space.name}'s folder again`, act: () => run("space.new", { folder: space.folder, machine: space.machine ?? "" }) });
    if (space) rows.push({ glyph: "git-branch", label: "New worktree…", act: () => openWorktree(space.id, "new", location().cwd) });
    return rows;
  }

  show(page) {
    this.page = page;
    this.at = 0;
    return true;
  }

  startTyping() {
    this.typing = true;
    this.error = null;
    this.path.focus();
    return true;
  }

  submitPath(cx) {
    cx.spawn(async (cx) => {
      const path = expandHome((this.path.value() ?? "").trim());
      const found = path && (await exec("test", ["-d", path])).code === 0;
      this.error = !path ? "Type a folder" : found ? null : "No such folder";
      if (!found) return cx.notify();
      openProject(path);
      closeOverlay(props()?.overlay);
    });
  }

  choose(row, cx) {
    if (!row) return;
    if (row.act()) cx.notify();
    else closeOverlay(props()?.overlay);
  }

  key(e, cx) {
    if (this.typing) {
      if (e.key !== "escape") return;
      this.typing = false;
      this.handle.focus();
      return cx.notify();
    }
    if (e.modifiers?.control || e.modifiers?.platform || e.modifiers?.alt) return;
    const rows = this.rows(tokens()).filter(Boolean);
    if (e.key === "escape") {
      if ((this.page === "project" || (this.page === "account" && !this.only)) && this.space) this.show("agent");
      else return closeOverlay(props()?.overlay);
    } else if (e.key === "down" || e.key === "j") this.at = (this.at + 1) % rows.length;
    else if (e.key === "up" || e.key === "k") this.at = (this.at + rows.length - 1) % rows.length;
    else if (e.key === "enter") return this.choose(rows[this.at], cx);
    else return this.choose(rows.find((r) => (r.key ?? r.hint) && (r.key ?? r.hint) === e.key.toUpperCase()), cx);
    cx.notify();
  }

  render(_cx) {
    const k = tokens();
    const title = this.page === "agent" ? `NEW · in ${this.space?.name ?? "a new project"}` : this.page === "account" ? `CLAUDE ACCOUNT · ${this.space?.name ?? ""}` : "NEW PROJECT";
    const rows = this.rows(k).map((r) => r && [r.glyph, r.label, (cx) => this.choose(r, cx) ?? true, false, r.hint]);
    return drawMenu(k, title, rows, { selected: this.typing ? -1 : this.at })
      .track_focus(this.handle)
      .on_key_down((e, cx) => this.key(e, cx))
      .when(this.page === "account", (el) => el.child(div().px(8).pt(6).pb(3).text_size(11).text_color(k.dim).child(this.starting ? "This project's Claude chats start on it. Asked once: A changes it." : "New Claude chats in this project start on it. A chat kept running on another account borrows that one.")))
      .when(this.typing, (el) =>
        el.child(
          v_flex()
            .gap(4)
            .p(6)
            .child(Input.new(this.path).w_full().h(28).px(8).rounded(5).border(2).border_color(k.line).bg(k.paper).text_size(12.5).text_color(k.ink))
            .child(div().text_size(11).text_color(this.error ? k.red : k.dim).child(this.error ?? "↵ open · esc back")),
        ),
      );
  }
}
