# Setup checklist

**Do this once, before Dec 9 · about 15 minutes**

## 1. Check what you have

```bash
git --version
node --version        # JavaScript path
npm --version         # JavaScript path
python3 --version     # Python path (Windows: py --version)
```

You need **Git 2.40+**, plus **Node.js 20+ and npm 10+** (JavaScript) or **Python 3.11+** (Python).

Missing something?

- **Git:** https://git-scm.com/downloads (on macOS, run `git --version` and accept the prompt)
- **Node.js:** the LTS installer from https://nodejs.org
- **Python:** https://www.python.org/downloads/ (on Windows, tick **Add python.exe to PATH**)

## 2. Install VS Code

- Install it from https://code.visualstudio.com
- Open **Settings** (`Ctrl+,` / `Cmd+,`), search for `openRepositoryInParentFolders`, and set it to `always`. Without it, Source Control stays empty when you open a lab folder.
- **Python path:** install the **Python** extension from Microsoft.

## 3. Install Claude Code

macOS, Linux or WSL:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Windows PowerShell:

```powershell
irm https://claude.ai/install.ps1 | iex
```

Homebrew (`brew install --cask claude-code`) and WinGet (`winget install Anthropic.ClaudeCode`) work too.

Open a new terminal and check it:

```bash
claude --version
```

On Windows, install Git for Windows too, so Claude Code can use Bash.

## 4. Sign in and say hi

```bash
claude
```

Sign in when it asks. Then type `hi` and check you get a reply. Type `/exit` to quit.

## 5. Get the code

```bash
git clone --branch build-with-claude-workshop https://github.com/cobuild-tech/AI-SDLC.git
```

---

**Can't install software on a work laptop?** Tell your facilitator before Dec 9.

**No access to npm or pip?** Ask your facilitator for an internal package mirror.
