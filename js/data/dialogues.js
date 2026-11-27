/**
 * OSS Quest — NPC Dialogue Scripts
 * Chapter content delivered as RPG dialogue conversations.
 * Includes complete localized scripts for English (en), Hindi (hi), and Odia (od).
 */

import { getJargonDefinition } from './jargon.js';
import { JAVA_DIALOGUES } from './javaDialogues.js';
import { DSA_DIALOGUES } from './dsaDialogues.js';

export const OSS_DIALOGUE_SCRIPTS = {
    // === LEVEL 1 (THE FORGE): THEORY PART 1 ===
    borin: {
        chapterId: 1,
        xpReward: 30,
        nodes: [
            {
                text: "Ah, welcome to the Forge! I'm Borin. Here at the anvil, every tool is tracked and every change is recorded. Nothing is ever lost.",
                text_hi: "फ़ोर्ज (The Forge) में स्वागत है! मैं बोरिन हूँ। यहाँ हर औज़ार और बदलाव का हिसाब रहता है। यहाँ कुछ भी कभी खोता नहीं।",
                text_od: "ଫୋର୍ଜକୁ ସ୍ୱାଗତ! ମୁଁ ବୋରିନ୍। ଏଠାରେ ପ୍ରତ୍ୟେକ ଟୁଲ୍ ଏବଂ ପରିବର୍ତ୍ତନର ହିସାବ ରଖାଯାଏ।",
                choices: [
                    { label: "What is tracking changes?", label_hi: "बदलावों का हिसाब क्या होता है?", label_od: "ପରିବର୍ତ୍ତନ ହିସାବ କ'ଣ?", next: 1 },
                    { label: "How does that help code?", label_hi: "यह कोड में कैसे मदद करता है?", label_od: "ଏହା କୋଡିଂରେ କିପରି ସାହାଯ୍ୟ କରେ?", next: 1 },
                ],
            },
            {
                text: "Imagine writing a story with friends. Everyone has their own copy, but you need one shared history so nobody overwrites each other. That's what ~version control~ does for software.",
                text_hi: "कल्पना कीजिए दोस्तों के साथ कहानी लिख रहे हैं। सबके पास कॉपी है, पर एक साझा इतिहास चाहिए ताकि कोई किसी का काम न मिटाए। कोड के लिए ~version control~ यही करता है।",
                text_od: "ସାଙ୍ଗମାନଙ୍କ ସହ ଗପ ଲେଖିବା ପରି ଭାବନ୍ତୁ। ସମସ୍ତଙ୍କ ପାଇଁ ଏକ ସାଧାରଣ ଇତିହାସ ରଖିବାକୁ ~version control~ କାମ କରେ।",
                jargon: 'version-control',
            },
            {
                text: "The tool we use right here on our local machine is called ~Git~. Every time you save a snapshot of your work, Git remembers what changed, when, and who did it.",
                text_hi: "कंप्यूटर पर चलने वाले इस टूल का नाम है ~Git~। जब भी आप काम का स्नैपशॉट सेव करते हैं, Git याद रखता है कि क्या बदला और कब बदला।",
                text_od: "ଏହି ଟୁଲ୍ ହେଉଛି ~Git~। ପ୍ରତ୍ୟେକ ଥର ଆପଣ ସ୍ନାପସଟ୍ ସେଭ୍ କଲେ Git ମନେ ରଖେ କ'ଣ ବଦଳିଲା।",
                jargon: 'git',
                choices: [
                    { label: "What are those snapshots called?", label_hi: "उन स्नैपशॉट्स को क्या कहते हैं?", label_od: "ସେହି ସ୍ନାପସଟ୍ କୁ କ'ଣ କୁହାଯାଏ?", next: 3 },
                ]
            },
            {
                text: "These snapshots are called ~commits~. Think of each commit as a checkpoint in a game. If anything goes wrong, you can always revert back without losing your previous progress.",
                text_hi: "इन स्नैपशॉट्स को ~commits~ कहते हैं। हर कमिट एक गेम चेकपॉइंट जैसा है। गलती होने पर आप हमेशा पिछले चेकपॉइंट पर वापस लौट सकते हैं।",
                text_od: "ଏହି ସ୍ନାପସଟ୍ ଗୁଡ଼ିକୁ ~commits~ କୁହାଯାଏ। ଏହା ଗେମ୍ ଚେକପଏଣ୍ଟ ପରି, ଯେକୌଣସି ସମୟରେ ଫେରିହେବ।",
                jargon: 'commit',
            },
            {
                text: "Now, Git lives on your own machine. But how do you share it with other developers? Speak with Apprentice Pip right beside me — Pip will show you GitHub, repositories, and the README map!",
                text_hi: "Git आपके कंप्यूटर पर चलता है। लेकिन दुनिया भर के डेवलपर्स से इसे कैसे जोड़ें? मेरे पास खड़े अप्रेंटिस पिप (Pip) से बात करें — वह आपको GitHub और README समझाएगा!",
                text_od: "Git ଆପଣଙ୍କ କମ୍ପ୍ୟୁଟରରେ ରହେ। କିନ୍ତୁ ଅନ୍ୟମାନଙ୍କ ସହ କିପରି ଯୋଡ଼ିବେ? ମୋ ପାଖରେ ଥିବା ପିପ୍ (Pip) ସହ କଥା ହୁଅନ୍ତୁ!",
            }
        ],
    },

    pip: {
        chapterId: 1,
        xpReward: 50,
        nodes: [
            {
                text: "Hey there! I'm Pip, Borin's apprentice. Master Borin showed you how Git tracks changes on your machine — I'll show you the world wide web part!",
                text_hi: "नमस्ते! मैं पिप हूँ, बोरिन का अप्रेंटिस। उस्ताद बोरिन ने आपको Git समझाया — अब मैं आपको दुनिया से जुड़ने का रास्ता दिखाता हूँ!",
                text_od: "ନମସ୍କାର! ମୁଁ ପିପ୍, ବୋରିନଙ୍କ ଶିଷ୍ୟ। ଏବେ ମୁଁ ଆପଣଙ୍କୁ ଇଣ୍ଟରନେଟ୍ ରେ କାମ ସେୟାର କରିବା ଶିଖାଇବି!",
                choices: [
                    { label: "Where do we share code?", label_hi: "हम कोड कहाँ शेयर करते हैं?", label_od: "କୋଡ୍ କେଉଁଠାରେ ସେୟାର କରାଯାଏ?", next: 1 },
                    { label: "Tell me about GitHub.", label_hi: "GitHub के बारे में बताएं।", label_od: "GitHub ବିଷୟରେ କୁହନ୍ତୁ।", next: 1 },
                ],
            },
            {
                text: "~GitHub~ is a cloud platform where millions of developers host their Git projects. It's like a public library shelf where anyone can discover, review, and collaborate on code.",
                text_hi: "~GitHub~ एक क्लाउड वेबसाइट है जहाँ लाखों डेवलपर्स अपने Git प्रोजेक्ट्स रखते हैं। यह एक खुली लाइब्रेरी जैसा है जहाँ सब मिलकर काम कर सकते हैं।",
                text_od: "~GitHub~ ହେଉଛି ଏକ ୱେବସାଇଟ୍ ଯେଉଁଠାରେ ସମସ୍ତେ ନିଜ Git ପ୍ରୋଜେକ୍ଟ ରଖନ୍ତି ଏବଂ ଏକାଠି କାମ କରନ୍ତି।",
                jargon: 'github',
            },
            {
                text: "A project on GitHub is known as a ~repository~ — or 'repo' for short. It is simply a project folder tracked by Git that contains all the code, files, and change history.",
                text_hi: "GitHub पर किसी प्रोजेक्ट को ~repository~ (या 'repo') कहते हैं। यह Git द्वारा ट्रैक किया गया फ़ोल्डर है जिसमें सारा कोड और इतिहास रहता है।",
                text_od: "GitHub ରେ ପ୍ରୋଜେକ୍ଟକୁ ~repository~ କୁହାଯାଏ। ଏଥିରେ କୋଡ୍ ଏବଂ ସମସ୍ତ ପରିବର୍ତ୍ତନ ଇତିହାସ ଥାଏ।",
                jargon: 'repository',
                choices: [
                    { label: "How do I know what a repo does?", label_hi: "मुझे कैसे पता चलेगा प्रोजेक्ट क्या करता है?", label_od: "ପ୍ରୋଜେକ୍ଟ କ'ଣ କରେ କିପରି ଜାଣିବି?", next: 3 },
                ]
            },
            {
                text: "Every great repo has a ~README~ file right on the front page. It is your project roadmap! It explains what the software does, how to install it, and how to get started.",
                text_hi: "हर अच्छे प्रोजेक्ट के मुख्य पेज पर एक ~README~ फ़ाइल होती है। यह आपका नक्शा है! यह बताती है कि सॉफ़्टवेयर क्या करता है और इसे कैसे चलाएं।",
                text_od: "ପ୍ରତ୍ୟେକ ପ୍ରୋଜେକ୍ଟର ମୁଖ୍ୟ ପୃଷ୍ଠାରେ ଏକ ~README~ ଫାଇଲ୍ ଥାଏ। ଏହା ପ୍ରୋଜେକ୍ଟର ଲକ୍ଷ୍ୟ ଏବଂ ନିର୍ଦ୍ଦେଶାବଳୀ ବୁଝାଏ।",
                jargon: 'readme',
            },
            {
                text: "Congratulations! You've mastered the theory of Git, Commits, GitHub, Repos, and READMEs. Head down the road to The Old Copyworks to learn about making your own copies with Elda and Rowan!",
                text_hi: "बधाई हो! आप Git, Commit, GitHub, Repo और README का सिद्धांत सीख चुके हैं। अब 'द ओल्ड कॉपीवर्क्स' जाकर एल्डा और रोवन से मिलें!",
                text_od: "ଅଭିନନ୍ଦନ! ଆପଣ ପ୍ରଥମ ଅଧ୍ୟାୟ ଶିଖିଗଲେ। ଏବେ 'ଦ ଓଲ୍ଡ କପିୱାର୍କ୍ସ' ଯାଇ ଏଲଡା ଏବଂ ରୋୱାନଙ୍କୁ ଭେଟନ୍ତୁ!",
                questComplete: true,
            }
        ],
    },

    // === LEVEL 2 (THE OLD COPYWORKS): THEORY PART 2 ===
    elda: {
        chapterId: 2,
        xpReward: 40,
        nodes: [
            {
                text: "Welcome to the Old Copyworks! I am Elda the Scribe. Here we study the craft of copying projects so you can experiment freely without breaking the original.",
                text_hi: "द ओल्ड कॉपीवर्क्स में स्वागत है! मैं एल्डा हूँ। यहाँ हम प्रोजेक्ट्स की सुरक्षित प्रतिलिपि बनाना सीखते हैं ताकि मूल प्रोजेक्ट को नुकसान पहुँचाए बिना आप सीख सकें।",
                text_od: "ଦ ଓଲ୍ଡ କପିୱାର୍କ୍ସକୁ ସ୍ୱାଗତ! ମୁଁ ଏଲଡା। ଏଠାରେ ଆମେ ସୁରକ୍ଷିତ ଭାବରେ ପ୍ରୋଜେକ୍ଟ କପି କରିବା ଶିଖୁ।",
                choices: [
                    { label: "What is a Fork?", label_hi: "फ़ोर्क (Fork) क्या है?", label_od: "Fork କ'ଣ?", next: 1 },
                    { label: "Teach me how to copy.", label_hi: "मुझे कॉपी करना सिखाएं।", label_od: "କପି କରିବା ଶିଖାନ୍ତୁ।", next: 1 },
                ],
            },
            {
                text: "A ~fork~ is your personal copy of someone else's GitHub repository under your own account. You can edit, change, or rewrite anything in your fork without touching the author's work.",
                text_hi: "एक ~fork~ किसी और के GitHub प्रोजेक्ट की आपकी निजी ऑनलाइन कॉपी होती है। आप इसमें जो चाहें बदल सकते हैं, मूल प्रोजेक्ट सुरक्षित रहता है।",
                text_od: "ଏକ ~fork~ ହେଉଛି GitHub ରେ ଅନ୍ୟର ରିପୋଜିଟୋରୀର ଆପଣଙ୍କ ବ୍ୟକ୍ତିଗତ କପି।",
                jargon: 'fork',
            },
            {
                text: "Once you have your fork online, ~cloning~ downloads those files down onto your computer. Fork = your cloud copy. Clone = your local computer copy.",
                text_hi: "फ़ोर्क करने के बाद, ~cloning~ उन फ़ाइलों को आपके कंप्यूटर पर डाउनलोड करता है। Fork = ऑनलाइन कॉपी, Clone = आपके कंप्यूटर की कॉपी।",
                text_od: "ଫୋର୍କ ପରେ, ~cloning~ ସେହି ଫାଇଲଗୁଡ଼ିକୁ ଆପଣଙ୍କ କମ୍ପ୍ୟୁଟରରେ ଡାଉନଲୋଡ୍ କରେ।",
                jargon: 'clone',
                choices: [
                    { label: "What do I do once I clone the code?", label_hi: "क्लोन करने के बाद कोड कैसे समझें?", label_od: "କ୍ଲୋନ କରିବା ପରେ କୋଡ୍ କିପରି ବୁଝିବି?", next: 3 },
                ]
            },
            {
                text: "Real codebases have hundreds of files! Scribe Rowan stands right beside me — Rowan will teach you codebase navigation, issues, and contributing etiquette to complete your theory!",
                text_hi: "असली प्रोजेक्ट्स में सैकड़ों फ़ाइलें होती हैं! मेरे पास खड़े रोवन (Rowan) से बात करें — वे कोडबेस पढ़ना, issues खोजना और मेंटेनर शिष्टाचार सिखाएंगे!",
                text_od: "ମୋ ପାଖରେ ଥିବା ରୋୱାନ (Rowan) ଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ — ସେ ଫାଇଲ୍ ଗଠନ, ଇସ୍ୟୁ ଏବଂ ନିୟମାବଳୀ ବୁଝାଇବେ!",
            }
        ],
    },

    rowan: {
        chapterId: 2,
        xpReward: 75,
        nodes: [
            {
                text: "Greetings, voyager! I am Rowan, the Scribe Navigator. Once you clone a project, don't panic if it looks huge — every codebase follows common patterns.",
                text_hi: "नमस्कार मुसाफ़िर! मैं रोवन हूँ। जब आप कोई प्रोजेक्ट डाउनलोड करते हैं, तो घबराएं नहीं — हर कोडबेस एक तय तरीक़े से बना होता है।",
                text_od: "ନମସ୍କାର! ମୁଁ ରୋୱାନ। ପ୍ରୋଜେକ୍ଟ ବଡ଼ ଦେଖାଗଲେ ମଧ୍ୟ ବ୍ୟସ୍ତ ହୁଅନ୍ତୁ ନାହିଁ — ଏହାର ଏକ ନିର୍ଦ୍ଦିଷ୍ଟ ଗଠନ ଥାଏ।",
                choices: [
                    { label: "How is a project organized?", label_hi: "प्रोजेक्ट का फ़ोल्डर ढाँचा कैसा होता है?", label_od: "ଫୋଲ୍ଡର ଗଠନ କିପରି ଥାଏ?", next: 1 },
                ],
            },
            {
                text: "Look for standard folders: 'src' holds the source code, 'tests' contains automated checks, and 'docs' holds guides. And always look for the entry point like 'index.html' or 'main.py'!",
                text_hi: "हमेशा मुख्य फ़ोल्डर देखें: 'src' में असली कोड होता है, 'tests' में टेस्टिंग कोड, और 'docs' में गाइड। मुख्य फ़ाइल आमतौर पर 'index.html' या 'main.py' होती है।",
                text_od: "'src' ରେ କୋଡ୍ ଥାଏ, 'tests' ରେ ଯାଞ୍ଚ କୋଡ୍ ଏବଂ 'docs' ରେ ମାର୍ଗଦର୍ଶିକା। ଆରମ୍ଭ ବିନ୍ଦୁ ସାଧାରଣତଃ 'index.html' କିମ୍ବା 'main.py' ହୋଇଥାଏ।",
            },
            {
                text: "To find tasks to work on, look at ~issues~ on GitHub. Maintainers tag beginner-friendly tasks with the ~good first issue~ label so newcomers can contribute safely.",
                text_hi: "काम खोजने के लिए GitHub पर ~issues~ देखें। मेंटेनर्स नए लोगों के लिए ~good first issue~ लेबल लगाते हैं ताकि शुरुआत आसान हो।",
                text_od: "କାମ ଖୋଜିବା ପାଇଁ ~issues~ ଦେଖନ୍ତୁ। ନୂଆ ଲୋକଙ୍କ ପାଇଁ ~good first issue~ ଲେବଲ୍ ଥାଏ।",
                jargon: 'issue',
                choices: [
                    { label: "How do I talk to maintainers?", label_hi: "मेंटेनर्स से कैसे बात करें?", label_od: "ମେଣ୍ଟେନରଙ୍କ ସହ କିପରି କଥା ହେବି?", next: 3 },
                ]
            },
            {
                text: "Check the ~contributing guide~ (CONTRIBUTING.md) first! Maintainers are busy volunteers. Always be polite, describe what you tried, and ask if you can work on an issue before starting.",
                text_hi: "हमेशा पहले ~contributing guide~ (CONTRIBUTING.md) पढ़ें! मेंटेनर्स स्वयंसेवक होते हैं। विनम्र रहें और काम शुरू करने से पहले पूछें।",
                text_od: "ପ୍ରଥମେ ~contributing guide~ ପଢନ୍ତୁ! ସର୍ବଦା ନମ୍ର ରୁହନ୍ତୁ ଏବଂ କାମ ଆରମ୍ଭ ପୂର୍ବରୁ ଅନୁମତି ମାଗନ୍ତୁ।",
                jargon: 'contributing-guide',
            },
            {
                text: "✨ All theory is now complete! From Level 3 onward, you won't just listen — you will type and practice real Git commands directly in the terminal! Head to The Reading Grove!",
                text_hi: "✨ सभी थ्योरी पूरी हो चुकी है! लेवल 3 से आप केवल सुनेंगे नहीं — सीधे टर्मिनल में कमांड्स चलाकर खुद अभ्यास करेंगे! 'द रीडिंग ग्रोव' के लिए प्रस्थान करें!",
                text_od: "✨ ସମସ୍ତ ଥିଓରୀ ସମ୍ପୂର୍ଣ୍ଣ ହେଲା! ଲେଭଲ୍ ୩ ରୁ ଆପଣ ନିଜେ ଟର୍ମିନାଲ୍ ରେ କମାଣ୍ଡ ଚଲାଇ ଅଭ୍ୟାସ କରିବେ!",
                questComplete: true,
            }
        ],
    },

    // === LEVEL 3 (THE READING GROVE): CLONING & INSPECTING COMMANDS ===
    maren: {
        chapterId: 3,
        xpReward: 50,
        nodes: [
            {
                text: "Welcome to the field! I'm Maren. Theory gave you the map, but now you need hands on the steering wheel. Let's learn the commands to clone and inspect code on your machine.",
                text_hi: "मैदान में स्वागत है! मैं मारेन हूँ। थ्योरी ने आपको नक्शा दिया, अब असली कमांड्स चलाने का समय है। आइए रिपॉजिटरी क्लोन करने और देखने के कमांड सीखें।",
                text_od: "ସ୍ୱାଗତ! ମୁଁ ମାରେନ୍। ଏବେ ପ୍ରକୃତ କମାଣ୍ଡ ଚଲାଇବା ଶିଖିବା।",
                choices: [
                    { label: "What commands will I use?", label_hi: "हम कौन से कमांड्स इस्तेमाल करेंगे?", label_od: "ଆମେ କେଉଁ କମାଣ୍ଡ ବ୍ୟବହାର କରିବା?", next: 1 },
                ],
            },
            {
                text: "1. `git clone <url>` — downloads the remote repository to your computer.\n2. `cd <folder>` — enters inside the downloaded project folder.\n3. `git status` — inspects the state of your files and branch.",
                text_hi: "1. `git clone <url>` — रिपॉजिटरी को कंप्यूटर पर डाउनलोड करता है।\n2. `cd <folder>` — उस फ़ोल्डर के अंदर जाता है।\n3. `git status` — फ़ाइलों और ब्रांच की स्थिति दिखाता है।",
                text_od: "୧. `git clone <url>` — ଡାଉନଲୋଡ୍ କରେ।\n୨. `cd <folder>` — ଫୋଲ୍ଡର ଭିତରକୁ ଯାଏ।\n୩. `git status` — ସ୍ଥିତି ଯାଞ୍ଚ କରେ।",
            },
            {
                text: "Ready to run them yourself? Scout Tarek is standing right beside me with the interactive terminal! Speak with Tarek to type and test these commands yourself.",
                text_hi: "क्या आप इन्हें खुद चलाने के लिए तैयार हैं? मेरे पास खड़े टर्मिनल स्काउट तारेक (Tarek) से बात करें और टर्मिनल में खुद प्रैक्टिस करें!",
                text_od: "ନିଜେ ଚଲାଇବା ପାଇଁ ପ୍ରସ୍ତୁତ? ମୋ ପାଖରେ ଥିବା ତାରେକ୍ (Tarek) ଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ!",
            }
        ],
    },

    tarek: {
        chapterId: 3,
        xpReward: 100,
        nodes: [
            {
                text: "Hey! I'm Tarek, your terminal companion. Maren taught you `git clone`, `cd`, and `git status`. Let's open the terminal and practice typing them together!",
                text_hi: "नमस्ते! मैं तारेक हूँ। मारेन ने आपको clone, cd और git status सिखाया। आइए टर्मिनल खोलकर इनका अभ्यास करें!",
                text_od: "ନମସ୍କାର! ମୁଁ ତାରେକ୍। ଆସନ୍ତୁ ଟର୍ମିନାଲ୍ ଖୋଲି କମାଣ୍ଡ ଅଭ୍ୟାସ କରିବା!",
                choices: [
                    { label: "Open the terminal and let's practice!", label_hi: "टर्मिनल खोलें और अभ्यास शुरू करें!", label_od: "ଟର୍ମିନାଲ୍ ଖୋଲନ୍ତୁ!", next: 1 },
                    { label: "What if I make a typo?", label_hi: "अगर मुझसे टाइपिंग में गलती हो जाए तो?", label_od: "ଯଦି ମୋର ଭୁଲ୍ ହୋଇଯାଏ?", next: 2 }
                ],
            },
            {
                text: "Launching terminal now. Follow the on-screen goal and type each command. If you make a mistake, don't worry — I'll show you exactly how to fix it!",
                text_hi: "टर्मिनल शुरू हो रहा है। स्क्रीन पर दिए निर्देश पढ़ें। अगर कोई गलती होगी, तो आसान भाषा में सुधार का तरीक़ा दिखेगा!",
                text_od: "ଟର୍ମିନାଲ୍ ଆରମ୍ଭ ହେଉଛି। କୌଣସି ଭୁଲ୍ ହେଲେ ସରଳ ସୂଚନା ମିଳିବ!",
                triggerTerminal: true,
                terminalLevel: 3,
            },
            {
                text: "No worries at all! Our terminal is built for beginners. It never shows scary errors — just a friendly explanation of what went wrong and the exact fix. Let's try it!",
                text_hi: "बिलकुल चिंता न करें! हमारा टर्मिनल बिगिनर्स के लिए है। यह डरावने एरर नहीं दिखाता, बल्कि साफ़ बताता है कि क्या ग़लत हुआ और उसे कैसे ठीक करें।",
                text_od: "ଚିନ୍ତା କରନ୍ତୁ ନାହିଁ! ସରଳ ବୁଝାମଣା ସହ ଉତ୍ତର ମିଳିବ।",
                triggerTerminal: true,
                terminalLevel: 3,
            },
            {
                text: "🎉 Exceptional work! You cloned the project, navigated with `cd`, and inspected your repo with `git status`! Head to The Speaking Well to learn about branching!",
                text_hi: "🎉 शानदार काम! आपने रिपॉजिटरी क्लोन की, cd से अंदर गए, और git status से स्थिति देखी! अब ब्रांचिंग सीखने 'द स्पीकिंग वेल' जाएँ!",
                text_od: "🎉 ବହୁତ ବଢ଼ିଆ! ଆପଣ ସଫଳତାର ସହ କମାଣ୍ଡ ଚଲାଇଲେ। ଏବେ 'ଦ ସ୍ପିକିଙ୍ଗ ୱେଲ୍' ଯାଆନ୍ତୁ!",
                questComplete: true,
            }
        ],
    },

    // === LEVEL 4 (THE SPEAKING WELL): BRANCHING COMMANDS ===
    fenwick: {
        chapterId: 4,
        xpReward: 50,
        nodes: [
            {
                text: "Halt, traveler! I'm Fenwick. In open source, there is one golden rule: NEVER make changes directly on the `main` branch. Main is the holy production branch!",
                text_hi: "रुकिए मुसाफ़िर! मैं फेनविक हूँ। ओपन सोर्स का सुनहरा नियम: कभी भी `main` ब्रांच पर सीधे बदलाव न करें। Main मुख्य ब्रांच होती है!",
                text_od: "ମୁଁ ଫେନୱିକ। ଓପନ୍ ସୋର୍ସରେ କେବେ ବି ସିଧାସଳଖ `main` ବ୍ରାଞ୍ଚରେ କାମ କରନ୍ତୁ ନାହିଁ!",
                choices: [
                    { label: "Why do we use branches?", label_hi: "हम ब्रांच (Branch) क्यों बनाते हैं?", label_od: "ଆମେ ବ୍ରାଞ୍ଚ କାହିଁକି ବ୍ୟବହାର କରୁ?", next: 1 },
                ],
            },
            {
                text: "A ~branch~ is a safe parallel timeline. You create a branch, test your changes freely, and if something breaks, the main project is completely untouched.",
                text_hi: "एक ~branch~ एक सुरक्षित समानांतर शाखा है। आप नई ब्रांच में मनचाहे बदलाव आज़मा सकते हैं, मुख्य प्रोजेक्ट बिल्कुल सुरक्षित रहता है।",
                text_od: "ଏକ ~branch~ ହେଉଛି ସୁରକ୍ଷିତ ସମାନ୍ତରାଳ ଲାଇନ୍ ଯେଉଁଠାରେ ମୂଳ କୋଡ୍ ସୁରକ୍ଷିତ ରହେ।",
                jargon: 'branch',
            },
            {
                text: "The essential commands:\n• `git branch` — shows all existing branches.\n• `git checkout -b <name>` — creates a brand new branch and switches you onto it!",
                text_hi: "ज़रूरी कमांड्स:\n• `git branch` — सभी मौजूद ब्रांच दिखाता है।\n• `git checkout -b <name>` — नई ब्रांच बनाकर तुरंत उसमें स्विच करता है!",
                text_od: "ମୁଖ୍ୟ କମାଣ୍ଡ:\n• `git branch` — ବ୍ରାଞ୍ଚ ତାଲିକା ଦେଖାଏ।\n• `git checkout -b <name>` — ନୂଆ ବ୍ରାଞ୍ଚ ତିଆରି କରି ସୁଇଚ୍ କରେ।",
            },
            {
                text: "Nia is standing right beside me. Talk to Nia and create your very own feature branch in the terminal right now!",
                text_hi: "मेरे पास खड़ी निया (Nia) से बात करें और टर्मिनल में अपनी पहली फ़ीचर ब्रांच बनाएं!",
                text_od: "ମୋ ପାଖରେ ଥିବା ନିଆ (Nia) ଙ୍କ ସହ କଥା ହୋଇ ନିଜ ବ୍ରାଞ୍ଚ ତିଆରି କରନ୍ତୁ!",
            }
        ],
    },

    nia: {
        chapterId: 4,
        xpReward: 100,
        nodes: [
            {
                text: "Ready to branch out? I'm Nia! Let's jump into the terminal, inspect our branches, and create `fix-first-issue` using `git checkout -b`.",
                text_hi: "नई ब्रांच बनाने के लिए तैयार? मैं निया हूँ! आइए टर्मिनल में चलकर `git checkout -b fix-first-issue` चलाएं।",
                text_od: "ପ୍ରସ୍ତୁତ? ଆସନ୍ତୁ ଟର୍ମିନାଲ୍ ରେ ନୂଆ ବ୍ରାଞ୍ଚ ତିଆରି କରିବା।",
                choices: [
                    { label: "Let's create the branch!", label_hi: "टर्मिनल खोलें और ब्रांच बनाएं!", label_od: "ବ୍ରାଞ୍ଚ ତିଆରି କରିବା!", next: 1 },
                ],
            },
            {
                text: "Opening terminal now. Remember: if you forget the `-b` flag or make a spelling typo, the terminal will give you a clear hint on how to fix it!",
                text_hi: "टर्मिनल खुल रहा है। याद रखें: अगर `-b` भूल जाएं या टाइपो हो, तो टर्मिनल साफ़ सुझाव देगा।",
                text_od: "ଟର୍ମିନାଲ୍ ଖୋଲୁଛି। ଭୁଲ୍ ହେଲେ ସଠିକ୍ ସୂଚନା ମିଳିବ।",
                triggerTerminal: true,
                terminalLevel: 4,
            },
            {
                text: "🌟 You did it! You verified your branches with `git branch` and created an isolated working branch with `git checkout -b`. Travel to The Proving Grounds to learn staging and committing!",
                text_hi: "🌟 बेहतरीन! आपने अपनी नई ब्रांच सफलतापूर्वक बना ली है। अब बदलाव सेव करने के लिए 'द प्रूविंग ग्राउंड्स' जाएँ!",
                text_od: "🌟 ବହୁତ ବଢ଼ିଆ! ଆପଣ ନୂଆ ବ୍ରାଞ୍ଚ ତିଆରି କରିନେଲେ। ଏବେ 'ଦ ପ୍ରୁଭିଙ୍ଗ ଗ୍ରାଉଣ୍ଡ୍ସ' ଯାଆନ୍ତୁ!",
                questComplete: true,
            }
        ],
    },

    // === LEVEL 5 (THE PROVING GROUNDS): STAGING & COMMITTING COMMANDS ===
    oren: {
        chapterId: 5,
        xpReward: 50,
        isCampTrigger: true,
        nodes: [
            {
                text: "I am Sage Oren. You have your branch, and you've made your edit. Now you must understand how to prepare and record that edit permanently.",
                text_hi: "मैं सेज ओरेन हूँ। आपने अपनी ब्रांच में बदलाव कर लिया है। अब इसे स्थायी रूप से रिकॉर्ड करने का तरीका समझें।",
                text_od: "ମୁଁ ସେଜ୍ ଓରେନ୍। ଏବେ ଆପଣଙ୍କ ପରିବର୍ତ୍ତନକୁ ସ୍ଥାୟୀ ଭାବରେ ସେଭ୍ କରିବା ଶିଖିବା।",
                choices: [
                    { label: "What are staging and committing?", label_hi: "स्टेजिंग और कमिटिंग क्या हैं?", label_od: "Staging ଏବଂ Committing କ'ଣ?", next: 1 },
                ],
            },
            {
                text: "When you edit files, Git sees them as 'unstaged'.\n• `git status` — shows which files were touched.\n• `git add .` — stages files, putting them into the next snapshot package.\n• `git commit -m \"message\"` — seals the snapshot into history forever!",
                text_hi: "फ़ाइल एडिट करने पर:\n• `git status` — बदले हुए फ़ाइलों की सूची दिखाता है।\n• `git add .` — फ़ाइलों को स्टेज (पैकेज) में रखता है।\n• `git commit -m \"...\"` — स्नैपशॉट को इतिहास में सुरक्षित कर देता है!",
                text_od: "• `git status` — ପରିବର୍ତ୍ତିତ ଫାଇଲ୍ ଦେଖାଏ।\n• `git add .` — ଫାଇଲ୍ ଯୋଡ଼ିଥାଏ।\n• `git commit -m` — ଇତିହାସରେ ସେଭ୍ କରେ।",
            },
            {
                text: "First, watch the field below. I will scan a real beginner-friendly repository for you so you see how signals come together into a camp!",
                text_hi: "पहले नीचे मैदान में देखें। मैं आपके लिए एक असली रिपॉजिटरी स्कैन करूँगा — आप देखेंगे कि जानकारी इमारतों के रूप में नक्शे पर दिखाई देगी!",
                text_od: "ପ୍ରଥମେ ତଳେ ଦେଖନ୍ତୁ। ମୁଁ ଆପଣଙ୍କ ପାଇଁ ଏକ ପ୍ରକୃତ ରିପୋଜିଟୋରୀ ସ୍କାନ୍ କରୁଛି!",
                triggerCamp: true,
            },
            {
                text: "Your repository match is detected! Now speak with Terminal Master Kaelen beside me to stage and commit your changes in the terminal!",
                text_hi: "प्रोजेक्ट मैच हो चुका है! अब मेरे पास खड़े टर्मिनल मास्टर केलेन (Kaelen) से बात करें और टर्मिनल में add व commit का अभ्यास करें!",
                text_od: "ପ୍ରୋଜେକ୍ଟ ମ୍ୟାଚ୍ ପ୍ରସ୍ତୁତ! ଏବେ କେଲେନ୍ (Kaelen) ଙ୍କ ସହ ଟର୍ମିନାଲ୍ ଅଭ୍ୟାସ କରନ୍ତୁ!",
            }
        ],
    },

    kaelen: {
        chapterId: 5,
        xpReward: 150,
        nodes: [
            {
                text: "Greetings! I'm Kaelen. Sage Oren scanned your project, and now it's time to record your edit into Git history. Let's practice `git status`, `git add .`, and `git commit -m`!",
                text_hi: "नमस्कार! मैं केलेन हूँ। आइए टर्मिनल खोलकर `git status`, `git add .` और `git commit -m` चलाकर बदलाव सेव करें!",
                text_od: "ମୁଁ କେଲେନ୍। ଆସନ୍ତୁ ଟର୍ମିନାଲ୍ ରେ `git add` ଏବଂ `git commit` ଅଭ୍ୟାସ କରିବା!",
                choices: [
                    { label: "Open terminal and let's commit!", label_hi: "टर्मिनल खोलें और कमिट करें!", label_od: "ଟର୍ମିନାଲ୍ ଖୋଲନ୍ତୁ!", next: 1 },
                ],
            },
            {
                text: "Launching terminal. Type `git status` to view changes, `git add .` to stage, and write a clear commit message wrapped in quotes!",
                text_hi: "टर्मिनल शुरू हो रहा है। `git status` चलाएं, `git add .` करें, और कोट्स में कमिट मैसेज लिखें!",
                text_od: "ଟର୍ମିନାଲ୍ ଆରମ୍ଭ ହେଉଛି। କୋଟେସନ୍ ସହ କମିଟ୍ ମେସେଜ୍ ଲେଖନ୍ତୁ!",
                triggerTerminal: true,
                terminalLevel: 5,
            },
            {
                text: "🏆 Superb! You inspected your files, staged them with `git add .`, saved a snapshot with `git commit`, and reviewed history with `git log --oneline`! Head to Captain Voss and Lyra at The Gate of Merging for the final push!",
                text_hi: "🏆 शानदार! आपने फ़ाइलें स्टेज कीं, कमिट किया, और इतिहास देखा। अब आखिरी कदम के लिए 'द गेट ऑफ़ मर्जिंग' पर कैप्टन वॉस और लायरा से मिलें!",
                text_od: "🏆 ଚମତ୍କାର! ଆପଣ ସଫଳତାର ସହ କମିଟ୍ କଲେ। ଏବେ ଶେଷ ପାଦ ପାଇଁ 'ଦ ଗେଟ୍ ଅଫ୍ ମର୍ଜିଂ' କୁ ଯାଆନ୍ତୁ!",
                questComplete: true,
            }
        ],
    },

    // === LEVEL 6 (THE GATE OF MERGING): PUSHING & PULL REQUEST ===
    voss: {
        chapterId: 6,
        xpReward: 50,
        nodes: [
            {
                text: "Halt and be recognized! I am Captain Voss, guardian of this gate. You have learned the theory, cloned, branched, and committed your changes. The final boundary lies before you.",
                text_hi: "रुकिए! मैं कैप्टन वॉस हूँ, इस फाटक का रक्षक। आपने थ्योरी सीखी, क्लोन किया, ब्रांच बनाई और कमिट किया। अब आख़िरी कदम सामने है।",
                text_od: "ମୁଁ କ୍ୟାପଟେନ ଭସ୍। ଆପଣ ସମସ୍ତ ଅଭ୍ୟାସ ସାରିଛନ୍ତି। ଏବେ ଶେଷ ପାଦ ବାକି ଅଛି।",
                choices: [
                    { label: "What is the final step?", label_hi: "आख़िरी कदम क्या है?", label_od: "ଶେଷ ପଦକ୍ଷେପ କ'ଣ?", next: 1 },
                ],
            },
            {
                text: "Your commit is currently sitting safely on your local computer. To share it with the world, you must `push` it up to your remote fork on GitHub, and then submit a ~pull request~!",
                text_hi: "आपका कमिट अभी केवल आपके कंप्यूटर पर है। इसे दुनिया से शेयर करने के लिए आपको इसे GitHub पर `push` करना होगा और फिर ~pull request~ खोलना होगा!",
                text_od: "ଆପଣଙ୍କ କମିଟ୍ କମ୍ପ୍ୟୁଟରରେ ଅଛି। ଏହାକୁ GitHub କୁ `push` କରି ~pull request~ ପଠାଇବାକୁ ହେବ!",
                jargon: 'pull-request',
            },
            {
                text: "The final commands:\n• `git remote -v` — verifies your online GitHub connection.\n• `git push origin <branch>` — uploads your commits to GitHub!",
                text_hi: "अंतिम कमांड्स:\n• `git remote -v` — आपके ऑनलाइन GitHub कनेक्शन की पुष्टि करता है।\n• `git push origin <branch>` — आपके बदलावों को GitHub पर अपलोड करता है!",
                text_od: "• `git remote -v` — ରିମୋଟ୍ ଯାଞ୍ଚ କରେ।\n• `git push origin <branch>` — GitHub କୁ ଅପଲୋଡ୍ କରେ।",
            },
            {
                text: "Gate Operator Lyra stands right beside me at the Gate Terminal. Speak with Lyra to push your branch and unlock your real matched GitHub issue!",
                text_hi: "मेरे पास गेट ऑपरेटर लायरा (Lyra) खड़ी हैं। उनसे बात करें, अपनी ब्रांच पुश करें, और अपना असली GitHub issue हासिल करें!",
                text_od: "ମୋ ପାଖରେ ଥିବା ଲାଇରା (Lyra) ଙ୍କ ସହ କଥା ହୋଇ କୋଡ୍ ପୁଶ୍ କରନ୍ତୁ ଏବଂ ଅସଲି ଇସ୍ୟୁ ପାଆନ୍ତୁ!",
            }
        ],
    },

    lyra: {
        chapterId: 6,
        xpReward: 200,
        nodes: [
            {
                text: "Welcome to the Gate Terminal! I'm Lyra. Let's verify your remote connections and push your branch up to GitHub with `git push origin fix-first-issue`!",
                text_hi: "गेट टर्मिनल में स्वागत है! मैं लायरा हूँ। आइए रिमोट चेक करें और `git push origin fix-first-issue` चलाकर कोड अपलोड करें!",
                text_od: "ଗେଟ୍ ଟର୍ମିନାଲ୍ କୁ ସ୍ୱାଗତ! ମୁଁ ଲାଇରା। ଆସନ୍ତୁ କୋଡ୍ GitHub କୁ ପୁଶ୍ କରିବା!",
                choices: [
                    { label: "Launch the terminal and push!", label_hi: "टर्मिनल खोलें और पुश करें!", label_od: "ଟର୍ମିନାଲ୍ ଖୋଲନ୍ତୁ!", next: 1 },
                ],
            },
            {
                text: "Opening the final terminal sequence. When complete, you'll receive the direct link to a live, beginner-friendly GitHub issue matched specifically for you!",
                text_hi: "अंतिम टर्मिनल खुल रहा है। पूरा होते ही आपको सीधे एक असली, बिगिनर-फ्रेंडली GitHub issue का लिंक मिलेगा!",
                text_od: "ଟର୍ମିନାଲ୍ ଖୋଲୁଛି। ଏହା ପରେ ଆପଣଙ୍କୁ ପ୍ରକୃତ GitHub Issue ର ଲିଙ୍କ୍ ମିଳିବ!",
                triggerTerminal: true,
                terminalLevel: 6,
            },
            {
                text: "🎉 The Gate of Merging is OPEN! You have conquered theory, mastered real Git commands with hands-on practice, and prepared your first real Pull Request. Go forth — the open source realm awaits you!",
                text_hi: "🎉 फाटक खुल गया है! आपने थ्योरी पूरी की, टर्मिनल में हाथों-हाथ कमांड्स सीखे, और अपना पहला PR तैयार कर लिया। आगे बढ़ें — ओपन सोर्स की दुनिया आपका इंतज़ार कर रही है!",
                text_od: "🎉 ଦ୍ୱାର ଉନ୍ମୁକ୍ତ ହେଲା! ଆପଣ ସମସ୍ତ କମାଣ୍ଡ ଅଭ୍ୟାସ ସାରିଛନ୍ତି। ଓପନ୍ ସୋର୍ସ ଜଗତ ଆପଣଙ୍କ ଅପେକ୍ଷାରେ ଅଛି!",
                questComplete: true,
            }
        ],
    },
};

export function getNodeText(node, lang = 'en') {
    if (lang === 'hi' && node.text_hi) return node.text_hi;
    if (lang === 'od' && node.text_od) return node.text_od;
    return node.text;
}

export function getChoiceLabel(choice, lang = 'en') {
    if (lang === 'hi' && choice.label_hi) return choice.label_hi;
    if (lang === 'od' && choice.label_od) return choice.label_od;
    return choice.label;
}

export const DIALOGUE_SCRIPTS = {
    ...OSS_DIALOGUE_SCRIPTS,
    ...JAVA_DIALOGUES,
    ...DSA_DIALOGUES
};

export function getLocalizedUI(lang = 'en') {
    const UI_TRANSLATIONS = {
        en: {
            continueBtn: 'Continue →',
            completeQuestBtn: 'Complete Quest 🌟',
            scanRepoBtn: 'Scan Repository 📡',
            openTerminalBtn: 'Open Terminal 💻',
            escLeave: 'Esc · leave',
            roles: {
                borin: 'the Forge-Keeper',
                pip: 'the Forge Apprentice',
                elda: 'the Scribe',
                rowan: 'the Scribe Navigator',
                maren: 'the Cartographer',
                tarek: 'the Terminal Scout',
                fenwick: 'the Courier',
                nia: 'the Branch Specialist',
                oren: 'the Watcher',
                kaelen: 'the Commit Master',
                voss: 'the Gatekeeper',
                lyra: 'the Gate Terminal Guide',
                thorne: 'the Mill Operator',
                vane: 'the Watch Officer',
                clara: 'the Class Architect',
                roland: 'the Guild Master',
                ignis: 'the Pit Guardian',
                priya: 'the Master Librarian',
                vance: 'the Field Surveyor',
                lin: 'the Chain Tender',
                brick: 'the Storekeeper',
                sylvia: 'the Canopy Guardian',
                jax: 'the Wayfarer',
                kaida: 'the Arena Master'
            }
        },
        hi: {
            continueBtn: 'आगे बढ़ें →',
            completeQuestBtn: 'क्वेस्ट पूरा करें 🌟',
            scanRepoBtn: 'रिपॉजिटरी स्कैन करें 📡',
            openTerminalBtn: 'टर्मिनल खोलें 💻',
            escLeave: 'Esc · बाहर निकलें',
            roles: {
                borin: 'द फ़ोर्ज-कीपर (लोहार)',
                pip: 'द फ़ोर्ज अप्रेंटिस (प्रशिक्षु)',
                elda: 'द स्क्राइब (लेखक)',
                rowan: 'द स्क्राइब नेविगेटर (मार्गदर्शक)',
                maren: 'द कार्टोग्राफ़र (नक्शानवीस)',
                tarek: 'द टर्मिनल स्काउट (अभ्यासी)',
                fenwick: 'द कूरियर (संदेशवाहक)',
                nia: 'द ब्रांच विशेषज्ञ',
                oren: 'द वॉचर (ऋषि)',
                kaelen: 'द कमिट मास्टर',
                voss: 'द गेटकीपर (द्वारपाल)',
                lyra: 'द गेट टर्मिनल गाइड',
                thorne: 'द मिल ऑपरेटर',
                vane: 'द वॉच ऑफिसर',
                clara: 'द क्लास आर्किटेक्ट',
                roland: 'द गिल्ड मास्टर',
                ignis: 'द पिट गार्जियन',
                priya: 'द मास्टर लाइब्रेरियन',
                vance: 'द फील्ड सर्वेयर',
                lin: 'द चेन टेंडर (नाविक)',
                brick: 'द स्टोरकीपर (रसद अधिकारी)',
                sylvia: 'द कैनोपी गार्जियन',
                jax: 'द वेफ़ेयरर (मार्गदर्शक)',
                kaida: 'द एरीना मास्टर (विजेता)'
            }
        },
        od: {
            continueBtn: 'ଆଗକୁ ବଢ଼ନ୍ତୁ →',
            completeQuestBtn: 'କ୍ୱେଷ୍ଟ୍ ପୂରଣ କରନ୍ତୁ 🌟',
            scanRepoBtn: 'ରିପୋଜିଟୋରୀ ସ୍କାନ୍ କରନ୍ତୁ 📡',
            openTerminalBtn: 'ଟର୍ମିନାଲ୍ ଖୋଲନ୍ତୁ 💻',
            escLeave: 'Esc · ବାହାରନ୍ତୁ',
            roles: {
                borin: 'ଦ ଫୋର୍ଜ-କିପର',
                pip: 'ଦ ଫୋର୍ଜ ଆପ୍ରେଣ୍ଟିସ୍',
                elda: 'ଦ ସ୍କ୍ରାଇବ୍ (ଲେଖକ)',
                rowan: 'ଦ ସ୍କ୍ରାଇବ୍ ନେଭିଗେଟର୍',
                maren: 'ଦ କାର୍ଟୋଗ୍ରାଫର (ନକ୍ସାକାର)',
                tarek: 'ଦ ଟର୍ମିନାଲ୍ ସ୍କାଉଟ୍',
                fenwick: 'ଦ କୁରିଅର (ଦୂତ)',
                nia: 'ଦ ବ୍ରାଞ୍ଚ ସ୍ପେଶାଲିଷ୍ଟ୍',
                oren: 'ଦ ୱାଚର୍ (ଜ୍ଞାନୀ)',
                kaelen: 'ଦ କମିଟ୍ ମାଷ୍ଟର୍',
                voss: 'ଦ ଗେଟକିପର (ଦ୍ୱାରପାଳ)',
                lyra: 'ଦ ଗେଟ୍ ଟର୍ମିନାଲ୍ ଗାଇଡ୍',
                thorne: 'ଦ ମିଲ୍ ଅପରେଟର୍',
                vane: 'ଦ ୱାଚ୍ ଅଫିସର୍',
                clara: 'ଦ କ୍ଲାସ୍ ଆର୍କିଟେକ୍ଟ',
                roland: 'ଦ ଗିଲ୍ଡ ମାଷ୍ଟର୍',
                ignis: 'ଦ ପିଟ୍ ଗାର୍ଡିଆନ୍',
                priya: 'ଦ ମାଷ୍ଟର ଲାଇବ୍ରେରିଆନ୍',
                vance: 'ଦ ଫିଲ୍ଡ ସର୍ଭେୟର',
                lin: 'ଦ ଚେନ୍ ଟେଣ୍ଡର (ନାଉରିଆ)',
                brick: 'ଦ ଷ୍ଟୋରକିପର',
                sylvia: 'ଦ କାନୋପି ଗାର୍ଡିଆନ୍',
                jax: 'ଦ ୱେଫେୟାରର୍ (ମାର୍ଗଦର୍ଶକ)',
                kaida: 'ଦ ଆରେନା ମାଷ୍ଟର୍'
            }
        }
    };
    return UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;
}

/**
 * Process dialogue text: convert ~term~ markers into jargon chip HTML.
 * @param {string} text — raw dialogue text
 * @param {string} lang — 'en', 'hi', or 'od'
 * @returns {string} — HTML string
 */
export function processDialogueText(text, lang = 'en') {
    return text.replace(/~([^~]+)~/g, (match, term) => {
        // Find matching jargon key
        const key = term.toLowerCase().replace(/\s+/g, '-');
        const def = getJargonDefinition(key, lang);
        if (def && def.definition) {
            return `<span class="jargon-inline jargon" data-term="${key}" tabindex="0" title="${def.definition}">${term}<span class="jargon-tip">${def.definition}</span></span>`;
        }
        return `<strong>${term}</strong>`;
    });
}
