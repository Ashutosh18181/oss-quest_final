/**
 * OSS Quest — Chapter Definitions
 * 6 chapters taking a learner from zero to first PR.
 */

import { JAVA_CHAPTERS } from './javaChapters.js';
import { DSA_CHAPTERS } from './dsaChapters.js';

export { JAVA_CHAPTERS, DSA_CHAPTERS };

export const CHAPTERS = [
    {
        id: 1,
        title: 'Git & GitHub Fundamentals',
        title_hi: 'Git और GitHub की बुनियादी बातें',
        title_od: 'Git ଏବଂ GitHub ମୌଳିକ ତଥ୍ୟ',
        subtitle: 'The notebook that remembers everything',
        subtitle_hi: 'वह नोटबुक जो सब कुछ याद रखती है',
        subtitle_od: 'ସବୁକିଛି ମନେ ରଖୁଥିବା ଡାଏରୀ',
        xpReward: 50,
        icon: '📓',
        description: 'Meet Borin and Apprentice Pip at The Forge to master Version Control, Git snapshots, GitHub, repositories, and README maps.',
        content: [
            {
                heading: 'Version control in plain words',
                body: `Imagine you're writing a story with friends. Everyone has their own copy, but you need one "true" version you all agree on. That's what <span class="jargon" data-term="version-control">version control</span> does for code — it keeps one shared history so nobody overwrites anyone else's work.`
            },
            {
                heading: 'Git: the history machine',
                body: `<span class="jargon" data-term="git">Git</span> is a tool that runs on your computer. Every time you save a snapshot of your work, Git remembers exactly what changed, when, and who did it. These snapshots are called <span class="jargon" data-term="commit">commits</span>. You can always go back to any earlier checkpoint — nothing is ever truly lost.`
            },
            {
                heading: 'GitHub: the shared shelf',
                body: `<span class="jargon" data-term="github">GitHub</span> is a website where people store their Git projects so others can see, copy, and contribute to them. Think of it as a public library shelf where developers across the world collaborate.`
            },
            {
                heading: 'Repository = project folder',
                body: `A <span class="jargon" data-term="repository">repository</span> (or "repo") is just a project folder tracked by Git. It contains the code files, a history of every change, and a <span class="jargon" data-term="readme">README</span> file that serves as your project roadmap.`
            }
        ]
    },
    {
        id: 2,
        title: 'Forking, Cloning & Navigation',
        title_hi: 'फ़ोर्किंग, क्लोनिंग और नेविगेशन',
        title_od: 'ଫୋର୍କିଂ, କ୍ଲୋନିଂ ଏବଂ ନେଭିଗେସନ୍',
        subtitle: 'Making your copy and reading the codebase',
        subtitle_hi: 'अपनी कॉपी बनाना और कोडबेस समझना',
        subtitle_od: 'ନିଜର ଏକ କପି ତିଆରି କରିବା ଏବଂ କୋଡ୍ ବୁଝିବା',
        xpReward: 75,
        icon: '🍴',
        description: 'Complete all theory! Meet Elda and Rowan at The Old Copyworks to learn Forking, Cloning, folder organization, issues, and contributing etiquette.',
        content: [
            {
                heading: 'Fork vs Clone: Cloud copy vs Machine copy',
                body: `A <span class="jargon" data-term="fork">fork</span> is your personal copy on GitHub under your account. <span class="jargon" data-term="clone">Cloning</span> downloads that repository down to your computer so you can edit it locally.`
            },
            {
                heading: 'Navigating unfamiliar folders',
                body: `Most projects organize code into predictable folders: <code>src</code> (source code), <code>tests</code>, and <code>docs</code>. Always look for the entry point such as <code>index.html</code> or <code>main.py</code> to see how components connect.`
            },
            {
                heading: 'Issues & finding good beginner tasks',
                body: `Check <span class="jargon" data-term="issue">issues</span> on GitHub to see what bugs or improvements need help. Maintainers mark approachable tasks with the <span class="jargon" data-term="good-first-issue">good first issue</span> label for newcomers.`
            },
            {
                heading: 'Contributing guide & etiquette',
                body: `Always read the <span class="jargon" data-term="contributing-guide">CONTRIBUTING.md</span> guide! Maintainers are volunteers. Be specific about your findings, polite, and patient when discussing solutions.`
            }
        ]
    },
    {
        id: 3,
        title: 'Hands-on: Clone & Inspect',
        title_hi: 'अभ्यास: क्लोन और निरीक्षण',
        title_od: 'ପ୍ରାକ୍ଟିସ୍: କ୍ଲୋନ୍ ଏବଂ ନିରୀକ୍ଷଣ',
        subtitle: 'Running git clone, cd, and git status',
        subtitle_hi: 'git clone, cd, और git status चलाना',
        subtitle_od: 'git clone, cd, ଏବଂ git status ଚଲାଇବା',
        xpReward: 100,
        icon: '💻',
        description: 'Theory is complete — time for hands-on commands! Learn clone, cd, and status with Maren and practice simultaneously in the terminal with Tarek.',
        content: [
            {
                heading: 'Cloning from GitHub',
                body: `Run <code>git clone &lt;repo-url&gt;</code> to download the entire project repository to your local working directory.`
            },
            {
                heading: 'Entering the directory',
                body: `Use <code>cd &lt;folder-name&gt;</code> (change directory) to step inside the project folder you just cloned.`
            },
            {
                heading: 'Checking git status',
                body: `Run <code>git status</code> to see your active branch and ensure your working directory tree is clean.`
            }
        ]
    },
    {
        id: 4,
        title: 'Hands-on: Branching Out',
        title_hi: 'अभ्यास: ब्रांच बनाना',
        title_od: 'ପ୍ରାକ୍ଟିସ୍: ବ୍ରାଞ୍ଚ୍ ତିଆରି କରିବା',
        subtitle: 'Never touch main: git branch and checkout',
        subtitle_hi: 'सुरक्षित ब्रांचिंग: git branch और checkout',
        subtitle_od: 'ସୁରକ୍ଷିତ ବ୍ରାଞ୍ଚ୍: git branch ଏବଂ checkout',
        xpReward: 100,
        icon: '🌿',
        description: 'Learn why developers never work directly on main with Fenwick, and practice creating branches in the terminal with Nia.',
        content: [
            {
                heading: 'The golden rule of branches',
                body: `Never edit directly on the <code>main</code> branch! A <span class="jargon" data-term="branch">branch</span> isolates your new work in a safe sandbox.`
            },
            {
                heading: 'Listing existing branches',
                body: `Run <code>git branch</code> to see all local branches and see which one you are currently working on (marked with *).`
            },
            {
                heading: 'Creating your feature branch',
                body: `Run <code>git checkout -b &lt;branch-name&gt;</code> to create a new branch and switch to it immediately in one single command.`
            }
        ]
    },
    {
        id: 5,
        title: 'Hands-on: Staging & Commits',
        title_hi: 'अभ्यास: स्टेजिंग और कमिट्स',
        title_od: 'ପ୍ରାକ୍ଟିସ୍: ଷ୍ଟେଜିଂ ଏବଂ କମିଟ୍',
        subtitle: 'git status, git add, and git commit',
        subtitle_hi: 'git status, git add, और git commit',
        subtitle_od: 'git status, git add, ଏବଂ git commit',
        xpReward: 150,
        icon: '🏕️',
        description: 'Learn staging and snapshot creation with Sage Oren, and practice git add and commit in the terminal with Kaelen.',
        isCampChapter: true,
        content: [
            {
                heading: 'Staging your edits',
                body: `When you edit a file, run <code>git add .</code> to stage your changes, packaging them for the upcoming checkpoint.`
            },
            {
                heading: 'Sealing the snapshot commit',
                body: `Run <code>git commit -m "your message"</code> with a clear description of what was fixed or added.`
            },
            {
                heading: 'Reviewing history with git log',
                body: `Run <code>git log --oneline</code> to see your saved checkpoints clearly listed in Git history.`
            }
        ]
    },
    {
        id: 6,
        title: 'Hands-on: Push & The Real PR',
        title_hi: 'अभ्यास: पुश और पहला PR',
        title_od: 'ପ୍ରାକ୍ଟିସ୍: ପୁଶ୍ ଏବଂ ପ୍ରଥମ PR',
        subtitle: 'git remote, git push, and opening your PR',
        subtitle_hi: 'git remote, git push, और पुल रिक्वेस्ट',
        subtitle_od: 'git remote, git push, ଏବଂ ପୁଲ୍ ରିକ୍ୱେଷ୍ଟ',
        xpReward: 200,
        icon: '🚀',
        description: 'Learn remote management and push commands with Captain Voss, and launch your final push in the terminal with Lyra to access your real matched GitHub issue!',
        content: [
            {
                heading: 'Checking remote links',
                body: `Run <code>git remote -v</code> to verify the remote repository URLs connected to your local clone.`
            },
            {
                heading: 'Pushing branch to GitHub',
                body: `Run <code>git push origin &lt;branch-name&gt;</code> to upload your commits up to your fork on GitHub.`
            },
            {
                heading: 'Opening your real Pull Request',
                body: `Once pushed, visit your fork on GitHub and click "Compare & pull request" to submit your work to the project maintainers!`
            }
        ]
    }
];

/**
 * Get chapter list for a given quest path
 * @param {string} pathId - 'opensource' | 'java' | 'dsa'
 */
export function getChapters(pathId = 'opensource') {
    if (pathId === 'java') return JAVA_CHAPTERS;
    if (pathId === 'dsa') return DSA_CHAPTERS;
    return CHAPTERS;
}

/**
 * Get a specific chapter by id within a quest path
 */
export function getChapter(pathId, chapterId) {
    const list = getChapters(pathId);
    return list.find(c => c.id === parseInt(chapterId, 10)) || list[0];
}

