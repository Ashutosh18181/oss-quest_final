/**
 * OSS Quest — Terminal Minigame
 * Simulates an interactive command-line interface for Git practice.
 * Supports Level 3, 4, 5, and 6 practice flows with beginner-friendly error feedback.
 */

export class TerminalMinigame {
    constructor() {
        this._handleInput = this._handleInput.bind(this);

        const oldContainer = document.getElementById('terminal-overlay');
        if (oldContainer) oldContainer.remove();
        
        this._createDOM();
        
        this.isOpen = false;
        this.repo = null;
        this.onComplete = null;
        this.level = 6;
        
        this.steps = [];
        this.currentStep = 0;
    }

    _createDOM() {
        this.container = document.createElement('div');
        this.container.id = 'terminal-overlay';
        this.container.className = 'terminal-overlay hidden';
        this.container.innerHTML = `
            <div class="terminal-window">
                <div class="terminal-header">
                    <span class="terminal-dot red"></span>
                    <span class="terminal-dot yellow"></span>
                    <span class="terminal-dot green"></span>
                    <span class="terminal-title">~/oss-quest/workspace</span>
                </div>
                <div class="terminal-body" id="terminal-body">
                    <div id="terminal-history"></div>
                    <div class="terminal-input-line">
                        <span class="prompt">$</span>
                        <input type="text" id="terminal-input" autocomplete="off" spellcheck="false" />
                    </div>
                </div>
            </div>
            
            <div class="terminal-instruction-panel" id="terminal-instructions">
                <h3 id="term-inst-title">Goal</h3>
                <p id="term-inst-desc">Description</p>
            </div>
        `;
        document.getElementById('app-ui-layer').appendChild(this.container);
        
        this.historyEl = document.getElementById('terminal-history');
        this.inputEl = document.getElementById('terminal-input');
        
        this.instTitle = document.getElementById('term-inst-title');
        this.instDesc = document.getElementById('term-inst-desc');
        
        this.inputEl.addEventListener('keydown', this._handleInput);
    }

    start(repoData, onComplete, options = {}) {
        this.repo = repoData || { repoName: "firstcontributions/first-contributions", repoUrl: "https://github.com/firstcontributions/first-contributions" };
        this.onComplete = onComplete;
        this.isOpen = true;
        this.level = options.level || (options.chapterId ? options.chapterId : 6);
        
        const repoBaseName = (this.repo.repoName ? this.repo.repoName.split('/')[1] : null) || "first-contributions";
        const escapedBase = repoBaseName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        
        this.steps = this._buildStepsForLevel(this.level, repoBaseName, escapedBase);

        this.currentStep = 0;
        const initialPath = this.level === 3 ? '~/oss-quest/workspace' : `~/oss-quest/${repoBaseName}`;
        const titleEl = document.querySelector('.terminal-title');
        if (titleEl) titleEl.textContent = initialPath;

        this.historyEl.innerHTML = `Welcome to the OSS Quest Interactive Terminal (Level ${this.level}).\nPractice commands freely — gentle guidance will help if you make a typo.\n\n`;
        this.inputEl.value = '';
        this.inputEl.disabled = false;
        this.container.classList.remove('hidden');
        
        setTimeout(() => {
            if (this.inputEl && typeof this.inputEl.focus === 'function') {
                this.inputEl.focus();
            }
        }, 100);
        
        this._updateInstructions();
    }

    _buildStepsForLevel(level, repoBaseName, escapedBase) {
        if (level === 3) {
            // Level 3: Clone, Enter Directory, Status
            return [
                {
                    goal: "Clone the Project Repository",
                    desc: `Download a local copy of <strong>${this.repo.repoName}</strong> to your computer. Type:<br><code>git clone https://github.com/yourname/${repoBaseName}.git</code>`,
                    expected: new RegExp(`^git clone https:\\/\\/github\\.com\\/[\\w.-]+\\/${escapedBase}(?:\\.git)?$`),
                    suggested: `git clone https://github.com/yourname/${repoBaseName}.git`,
                    successMsg: `Cloning into '${repoBaseName}'...\nremote: Enumerating objects: 1240, done.\nReceiving objects: 100% (1240/1240), done.`
                },
                {
                    goal: "Enter the Project Directory",
                    desc: `Move into your newly cloned project folder using <code>cd</code>. Type:<br><code>cd ${repoBaseName}</code>`,
                    expected: new RegExp(`^cd ${escapedBase}$`),
                    suggested: `cd ${repoBaseName}`,
                    successMsg: `Changed directory to ~/oss-quest/${repoBaseName}`,
                    action: () => {
                        const titleEl = document.querySelector('.terminal-title');
                        if (titleEl) titleEl.textContent = `~/oss-quest/${repoBaseName}`;
                    }
                },
                {
                    goal: "Inspect Working Directory Status",
                    desc: `Check Git's status to see what branch you are on and if the working tree is clean. Type:<br><code>git status</code>`,
                    expected: /^git status$/,
                    suggested: `git status`,
                    successMsg: `On branch main\nYour branch is up to date with 'origin/main'.\nnothing to commit, working tree clean`
                }
            ];
        } else if (level === 4) {
            // Level 4: Branching
            return [
                {
                    goal: "View Existing Branches",
                    desc: `See what branch you are on before touching any code. Type:<br><code>git branch</code>`,
                    expected: /^git branch$/,
                    suggested: `git branch`,
                    successMsg: `* main`
                },
                {
                    goal: "Create a Feature Branch",
                    desc: `Never work directly on <code>main</code>! Create and switch to a new branch for your fix. Type:<br><code>git checkout -b fix-first-issue</code>`,
                    expected: /^git checkout -b (?:[a-zA-Z0-9_\-\.\/]+)$/,
                    suggested: `git checkout -b fix-first-issue`,
                    successMsg: `Switched to a new branch 'fix-first-issue'`,
                    action: () => {
                        const titleEl = document.querySelector('.terminal-title');
                        if (titleEl) titleEl.textContent = `~/oss-quest/${repoBaseName} (fix-first-issue)`;
                    }
                },
                {
                    goal: "Verify Your Active Branch",
                    desc: `Confirm that the star (*) is now next to your new branch. Type:<br><code>git branch</code>`,
                    expected: /^git branch$/,
                    suggested: `git branch`,
                    successMsg: `  main\n* fix-first-issue`
                }
            ];
        } else if (level === 5) {
            // Level 5: Staging & Committing
            return [
                {
                    goal: "Check Modified Files",
                    desc: `You just edited <code>Contributors.md</code> to fix a typo! See what Git detected. Type:<br><code>git status</code>`,
                    expected: /^git status$/,
                    suggested: `git status`,
                    successMsg: `On branch fix-first-issue\nChanges not staged for commit:\n  (use "git add <file>..." to update what will be committed)\n\n\tmodified:   Contributors.md\n\nno changes added to commit (use "git add" to track)`
                },
                {
                    goal: "Stage Modified Files",
                    desc: `Stage your modified file for the snapshot checkpoint. Type:<br><code>git add .</code>`,
                    expected: /^git add (?:-A|\.)$/,
                    suggested: `git add .`,
                    successMsg: `Changes staged for commit:\n\tmodified:   Contributors.md`
                },
                {
                    goal: "Record a Commit Checkpoint",
                    desc: `Save your snapshot with a clear, descriptive message in quotes. Type:<br><code>git commit -m "fix: update documentation"</code>`,
                    expected: /^git commit -m ["'].+["']$/,
                    suggested: `git commit -m "fix: update documentation"`,
                    successMsg: `[fix-first-issue 3a8b9c1] fix: update documentation\n 1 file changed, 2 insertions(+), 1 deletion(-)`
                },
                {
                    goal: "View Commit History",
                    desc: `Inspect your newly created checkpoint in a concise one-line history. Type:<br><code>git log --oneline</code>`,
                    expected: /^git log(?: --oneline)?$/,
                    suggested: `git log --oneline`,
                    successMsg: `3a8b9c1 (HEAD -> fix-first-issue) fix: update documentation\ne8f142b (origin/main, main) Initial project structure and README`
                }
            ];
        } else {
            // Level 6 (Default): Remotes, Push & Pull Request Handoff
            return [
                {
                    goal: "Verify Remote Repositories",
                    desc: `Check which remote repository URLs are linked to this project. Type:<br><code>git remote -v</code>`,
                    expected: /^git remote(?: -v)?$/,
                    suggested: `git remote -v`,
                    successMsg: `origin  https://github.com/yourname/${repoBaseName}.git (fetch)\norigin  https://github.com/yourname/${repoBaseName}.git (push)`
                },
                {
                    goal: "Push Branch to GitHub",
                    desc: `Send your <code>fix-first-issue</code> branch back up to your GitHub fork. Type:<br><code>git push origin fix-first-issue</code>`,
                    expected: /^git push origin (?:[a-zA-Z0-9_\-\.\/]+)$/,
                    suggested: `git push origin fix-first-issue`,
                    successMsg: `Enumerating objects: 5, done.\nWriting objects: 100% (3/3), 324 bytes, done.\nTo https://github.com/yourname/${repoBaseName}.git\n * [new branch]      fix-first-issue -> fix-first-issue\n\n🎉 Branch successfully uploaded to your GitHub fork!`
                }
            ];
        }
    }

    _updateInstructions() {
        const step = this.steps[this.currentStep];
        this.instTitle.textContent = `${this.currentStep + 1}/${this.steps.length}: ${step.goal}`;
        this.instDesc.innerHTML = step.desc;
    }

    _handleInput(e) {
        if (e.key === 'Enter') {
            const val = this.inputEl.value.trim();
            if (!val) return;
            
            this._print(`$ ${val}`);
            this.inputEl.value = '';
            
            const step = this.steps[this.currentStep];
            
            if (step.expected.test(val)) {
                // Success
                this._playSFX('success');
                if (step.action) step.action();
                if (step.successMsg) this._print(step.successMsg, 'success');
                
                this.currentStep++;
                if (this.currentStep >= this.steps.length) {
                    this._finish();
                } else {
                    this._updateInstructions();
                }
            } else {
                // Error — beginner-friendly error statement and actionable fix!
                this._playSFX('error');
                const feedback = this._getFriendlyFeedback(val, step);
                this._printError(feedback);
            }
            
            this.historyEl.scrollTop = this.historyEl.scrollHeight;
        }
    }

    _getFriendlyFeedback(rawInput, step) {
        const input = (rawInput || '').trim();
        const expected = step.suggested || '';
        
        // 1. Empty input
        if (!input) {
            return {
                error: "No command entered.",
                howToFix: "Please enter the command shown in the instructions below.",
                suggested: expected
            };
        }

        // 2. Missing 'git' keyword
        if (expected.startsWith('git ') && !input.startsWith('git')) {
            const firstWord = input.split(' ')[0].toLowerCase();
            const gitCommands = ['clone', 'checkout', 'branch', 'status', 'add', 'commit', 'push', 'pull', 'remote', 'log', 'diff'];
            if (gitCommands.includes(firstWord)) {
                return {
                    error: `Missing 'git' before '${firstWord}'.`,
                    howToFix: `In the terminal, all Git operations begin with the word 'git'.`,
                    suggested: `git ${input}`
                };
            }
        }

        // 3. Typo in git command name
        const gitTypos = {
            'cloen': 'clone', 'clne': 'clone', 'clon': 'clone', 'coln': 'clone',
            'chekout': 'checkout', 'checkuot': 'checkout', 'chechout': 'checkout', 'ckout': 'checkout',
            'comit': 'commit', 'commmit': 'commit', 'comitt': 'commit', 'cmmit': 'commit',
            'statsu': 'status', 'stauts': 'status', 'ststus': 'status', 'stat': 'status',
            'barnch': 'branch', 'brnach': 'branch', 'branc': 'branch', 'branchs': 'branch',
            'psuh': 'push', 'puush': 'push', 'psh': 'push',
            'pul': 'pull', 'plul': 'pull',
            'remtoe': 'remote', 'rmote': 'remote',
            'ad': 'add', 'aad': 'add'
        };

        const tokens = input.split(/\s+/);
        if (tokens[0].toLowerCase() === 'git' && tokens.length > 1) {
            const subCmd = tokens[1].toLowerCase();
            if (gitTypos[subCmd]) {
                const corrected = gitTypos[subCmd];
                const fixedCmd = input.replace(new RegExp(`\\bgit\\s+${subCmd}\\b`, 'i'), `git ${corrected}`);
                return {
                    error: `Typo: '${subCmd}' is not a recognized git command.`,
                    howToFix: `Did you mean 'git ${corrected}'? Check the spelling and try again.`,
                    suggested: fixedCmd
                };
            }
        }

        // 4. Branch creation: forgot '-b'
        if (step.goal && step.goal.toLowerCase().includes('branch') && input.startsWith('git checkout')) {
            if (!input.includes('-b')) {
                return {
                    error: "Missing the '-b' flag to create a new branch.",
                    howToFix: "Without '-b', Git only looks for existing branches. To create a NEW branch, include '-b'.",
                    suggested: expected || "git checkout -b fix-first-issue"
                };
            }
        }

        // 5. Commit: forgot '-m' or quotes
        if (step.goal && step.goal.toLowerCase().includes('commit') && input.startsWith('git commit')) {
            if (!input.includes('-m')) {
                return {
                    error: "Missing the '-m' flag for your commit message.",
                    howToFix: "Every commit requires a message. Use '-m \"your message\"' to describe what was changed.",
                    suggested: expected || 'git commit -m "fix: update documentation"'
                };
            }
            if (!input.includes('"') && !input.includes("'")) {
                return {
                    error: "Commit message must be wrapped in quotes.",
                    howToFix: "Wrap your commit message in double quotes so Git reads spaces properly.",
                    suggested: expected || 'git commit -m "fix: update documentation"'
                };
            }
        }

        // 6. Push: forgot origin or branch
        if (step.goal && step.goal.toLowerCase().includes('push') && input.startsWith('git push')) {
            if (tokens.length < 3) {
                return {
                    error: "Missing remote ('origin') or branch name.",
                    howToFix: "Git needs to know where to push. Specify 'origin' followed by your branch name.",
                    suggested: expected || "git push origin fix-first-issue"
                };
            }
        }

        // 7. Add: forgot '.' or path
        if (step.goal && step.goal.toLowerCase().includes('stage') && input.startsWith('git add')) {
            if (tokens.length < 2) {
                return {
                    error: "Missing target for git add.",
                    howToFix: "Type a dot '.' after 'git add' to stage all modified files in the directory.",
                    suggested: "git add ."
                };
            }
        }

        // 8. CD: forgot directory or wrong folder
        if (step.goal && step.goal.toLowerCase().includes('directory')) {
            if (input === 'cd') {
                return {
                    error: "No directory specified after 'cd'.",
                    howToFix: "Type 'cd' followed by the project folder name you want to enter.",
                    suggested: expected
                };
            }
        }

        // 9. General fallback
        return {
            error: "Command not recognized for this step.",
            howToFix: `For this task: "${step.goal}". Please check the required command below.`,
            suggested: expected
        };
    }

    _printError(feedback) {
        const div = document.createElement('div');
        div.className = 'term-line error-helper';
        div.innerHTML = `
            <div class="error-badge">⚠️ Simple Error: ${this._escapeHtml(feedback.error)}</div>
            <div class="error-fix">💡 <strong>How to fix:</strong> ${this._escapeHtml(feedback.howToFix)}</div>
            ${feedback.suggested ? `<div class="error-suggestion">👉 Try typing: <code>${this._escapeHtml(feedback.suggested)}</code></div>` : ''}
        `;
        this.historyEl.appendChild(div);
    }

    _escapeHtml(str) {
        if (!str) return '';
        return str
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    _print(text, type = '') {
        const div = document.createElement('div');
        div.className = `term-line ${type}`;
        div.textContent = text;
        this.historyEl.appendChild(div);
    }

    _playSFX(type) {
        try {
            const actx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = actx.createOscillator();
            const gain = actx.createGain();
            osc.connect(gain);
            gain.connect(actx.destination);
            
            if (type === 'success') {
                osc.frequency.setValueAtTime(600, actx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(1200, actx.currentTime + 0.1);
                gain.gain.setValueAtTime(0.1, actx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, actx.currentTime + 0.1);
                osc.start();
                osc.stop(actx.currentTime + 0.1);
            } else {
                osc.type = 'square';
                osc.frequency.setValueAtTime(150, actx.currentTime);
                gain.gain.setValueAtTime(0.1, actx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, actx.currentTime + 0.2);
                osc.start();
                osc.stop(actx.currentTime + 0.2);
            }
        } catch (e) {
            // Audio context not supported or blocked
        }
    }

    _finish() {
        if (this.level === 6) {
            const targetUrl = this.repo.issueUrl || this.repo.repoUrl || 'https://github.com';
            this.instTitle.textContent = "Pull Request Ready! ⚔️";
            this.instDesc.innerHTML = `You've mastered the entire Git workflow in simulation! Now take on your real quest:<br><br>
            <div style="display:flex; flex-direction:column; gap:12px; margin-top:14px;">
                <a href="${targetUrl}" target="_blank" rel="noopener" class="btn btn--primary" style="display:inline-block; text-align:center; text-decoration:none;">
                    Open Real Issue on GitHub ↗
                </a>
                <button id="term-close-btn" class="btn btn--ghost">Return to Village & Complete</button>
            </div>`;
        } else {
            this.instTitle.textContent = `Level ${this.level} Practice Complete! 🌟`;
            this.instDesc.innerHTML = `Great work! You've successfully practiced the commands for this level.<br><br>
            <div style="display:flex; flex-direction:column; gap:12px; margin-top:14px;">
                <button id="term-close-btn" class="btn btn--primary">Return to Village</button>
            </div>`;
        }
        
        this.inputEl.disabled = true;
        
        const closeBtn = document.getElementById('term-close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.close();
                if (this.onComplete) this.onComplete();
            });
        }
    }

    close() {
        this.isOpen = false;
        if (this.container) {
            this.container.classList.add('hidden');
        }
    }
}
