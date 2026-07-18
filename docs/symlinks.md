# Symbolic Links — Study Note

*What I learned 2026-07-18 while wiring this repo to work across Claude Code, Codex, and Antigravity. The multi-tool setup details are in [tool-concepts.md](tool-concepts.md); this note is the concept itself.*

## The core idea

A symlink **is a file**. Its entire content is a path string, and a type flag in the directory entry marks it as a link. That's it — there is **no registry, no config, no database of links anywhere**. The link is "established" in exactly one place: the directory entry created the moment `ln -s TARGET LINKNAME` runs.

Proof from this repo:

```
$ ls -l CLAUDE.md
lrwxr-xr-x  ... 9 ... CLAUDE.md -> AGENTS.md     # 'l' = link; 9 bytes
$ readlink CLAUDE.md
AGENTS.md                                         # the file's entire content
```

`CLAUDE.md` is 9 bytes because "AGENTS.md" is 9 characters.

## Who does the linking: the kernel, at open time

1. A program calls `open("CLAUDE.md")` — it has no idea anything is special.
2. The kernel finds the directory entry, sees the link flag.
3. It reads the 9 bytes, treats them as a path, and **retries the open with that path**.
4. The program gets a handle to the real file and never learns there was a redirect.

Because this happens in the OS, *below* every program, no tool needs to "support" symlinks — `cat`, editors, Claude Code, Codex, Antigravity all get redirected identically.

## Syscall semantics (the part that surprises people)

| Operation on the link | What happens | Why |
|---|---|---|
| read (`cat shortcut.txt`) | reads the **target** | `open()` follows the link |
| write (`echo x > shortcut.txt`) | writes the **target** | `open()` for writing follows it too — there is only ever one copy of the bytes |
| `rm shortcut.txt` | deletes **only the link** | `unlink()` removes the directory entry, not the target |
| `mv new.tmp shortcut.txt` | **destroys the link** | `rename()` replaces the directory entry — link gone, `shortcut.txt` is now a real file |

The last row is the only real failure mode in this repo: an editor that saves via temp-file-plus-rename silently turns a symlink into an independent copy ("forking"). `git status` exposes this as a `typechange` (`T`).

## The 90-second self-test

Predict each output before running:

```bash
echo "hello from the real file" > real.txt
ln -s real.txt shortcut.txt
cat shortcut.txt        # → hello from the real file   (reads follow)
readlink shortcut.txt   # → real.txt                   (the link's own content)
echo "edited via the link" > shortcut.txt
cat real.txt            # → edited via the link        (writes follow!)
rm shortcut.txt
cat real.txt            # → still there                (rm only killed the pointer)
```

*(Passed on first try: reads, rm. Writes-follow reasoned out correctly when prompted — the one to re-test later.)*

## Other things worth remembering

- **Relative targets** (`../.claude/skills`) resolve from where the *link* sits, so links survive moving/renaming/cloning the repo. Absolute targets (`/Users/...`) break on any other machine.
- **Git** stores a symlink as mode `120000` with the target path as its blob content (`git cat-file -p HEAD:CLAUDE.md` prints `AGENTS.md`). Clones on macOS/Linux recreate the entry; Windows needs Developer Mode. GitHub's web UI shows the path text, not the target's content.
- A **directory symlink** (`.codex/skills -> ../.claude/skills`) redirects the whole subtree in one entry — anything added to the target appears through the link automatically.
- Symlink vs **hard link**: a hard link is a second directory entry pointing at the *same inode* (no redirect, no "target"); git can't represent them and rename-saves break them invisibly. Symlinks fail loudly; hard links fail silently.

## Recall questions (for /quiz)

1. How many bytes is a symlink to `AGENTS.md`, and why?
2. What component of the system actually performs the redirect, and when?
3. You `echo "x" > link.txt` where link.txt → real.txt. What changed on disk?
4. Which syscall preserves a symlink and which destroys it: `write()` vs `rename()`?
5. Why must the symlinks in this repo use relative rather than absolute targets?
