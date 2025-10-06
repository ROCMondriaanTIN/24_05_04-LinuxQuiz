// Linux Quiz Questions Database

class Questions {
    constructor() {
        this.questions = [
            {
                question: "When choosing a distribution of Linux, you should consider: (choose four)",
                answers: [
                    { text: "Popularity on social media", correct: false },
                    { text: "Does your organization require long-term support for the system", correct: true },
                    { text: "Will commercial support be required for the OS", correct: true },
                    { text: "If the application software is supported by the distribution", correct: true },
                    { text: "Does the distribution offer a \"stable\" version", correct: true }
                ],
                explanation: "When choosing a Linux distribution, you should consider long-term support, commercial support availability, application software compatibility, and stable versions. Social media popularity is not a technical consideration."
            },
            {
                question: "Embedded Systems means:",
                answers: [
                    { text: "Businesses cannot charge anything for the software, only the hardware", correct: false },
                    { text: "Companies must share their changes", correct: false },
                    { text: "Users must support the systems themselves", correct: false },
                    { text: "You can view the software's source code", correct: false },
                    { text: "Systems designed to do a specific task on hardware optimized for only that purpose", correct: true }
                ],
                explanation: "Embedded systems are specialized computer systems designed to perform specific tasks on hardware that is optimized for that particular purpose."
            },
            {
                question: "In Linux, RPM can be defined as:",
                answers: [
                    { text: "The Package Manager program for Red Hat Linux", correct: true },
                    { text: "The speed a record plays back at", correct: false },
                    { text: "Relational peak monitoring", correct: false },
                    { text: "Random program memory", correct: false },
                    { text: "Radical performance machine", correct: false }
                ],
                explanation: "RPM stands for Red Hat Package Manager, which is the package management system used by Red Hat-based Linux distributions."
            },
            {
                question: "Artificial intelligence has little potential for gains in efficiency, safety and productivity.",
                answers: [
                    { text: "True", correct: false },
                    { text: "False", correct: true }
                ],
                explanation: "False. Artificial intelligence has significant potential for gains in efficiency, safety, and productivity across many industries and applications."
            },
            {
                question: "Linux Mint is:",
                answers: [
                    { text: "A proprietary version of Ubuntu with advanced features", correct: false },
                    { text: "A refreshing after dinner treat", correct: false },
                    { text: "Distributed in every country without license restrictions", correct: false },
                    { text: "A fork of Ubuntu Linux", correct: true },
                    { text: "Compatible with Android systems", correct: false }
                ],
                explanation: "Linux Mint is a Linux distribution that is based on Ubuntu, making it a fork of Ubuntu Linux."
            },
            {
                question: "Bundling utilities, management tools, and application software with a Linux kernel is called:",
                answers: [
                    { text: "A text editor", correct: false },
                    { text: "A distribution of Linux", correct: true },
                    { text: "A type of hardware", correct: false },
                    { text: "A trademark", correct: false }
                ],
                explanation: "A Linux distribution is created by bundling the Linux kernel with utilities, management tools, and application software."
            },
            {
                question: "A software release cycle describes:",
                answers: [
                    { text: "How often security fixes are implemented", correct: false },
                    { text: "How often the computer must be rebooted", correct: false },
                    { text: "How often upgrades come out for software", correct: true },
                    { text: "How often the software's memory is released back to the operating system", correct: false },
                    { text: "How often the computer must be upgraded to support new software", correct: false }
                ],
                explanation: "A software release cycle describes how often new versions or upgrades of software are released."
            },
            {
                question: "A maintenance cycle:",
                answers: [
                    { text: "Should be long so that you have time before you need to upgrade", correct: false },
                    { text: "Should be short so you always have the freshest releases", correct: false },
                    { text: "Describes how often updates for software come out", correct: false },
                    { text: "Only has meaning for paid software", correct: false },
                    { text: "Describes how long a version of software will be supported", correct: true }
                ],
                explanation: "A maintenance cycle describes how long a particular version of software will be supported with updates and patches."
            },
            {
                question: "Software is backward compatible if:",
                answers: [
                    { text: "People still use old versions", correct: false },
                    { text: "It still supports old file formats or applications", correct: true },
                    { text: "It works across Linux/Mac/Windows", correct: false },
                    { text: "If the next version still works the same way", correct: false },
                    { text: "It can be upgraded without downtime", correct: false }
                ],
                explanation: "Backward compatibility means that newer versions of software can still work with older file formats or applications."
            },
            {
                question: "Microsoft Windows: (choose three)",
                answers: [
                    { text: "Offers both desktop and server products", correct: true },
                    { text: "Has a new desktop version every year", correct: false },
                    { text: "Is generally backwards compatible with previous versions", correct: true },
                    { text: "Has a short maintenance cycle", correct: false },
                    { text: "Has a scripting environment called PowerShell", correct: true },
                    { text: "Has a Linux compatibility mode", correct: false }
                ],
                explanation: "Microsoft Windows offers both desktop and server products, maintains backward compatibility, and includes PowerShell as its scripting environment."
            },
            {
                question: "Linux distributions use this to add and remove software from the system:",
                answers: [
                    { text: "Bash", correct: false },
                    { text: "Partitioning tool", correct: false },
                    { text: "Application Programming Interface (API)", correct: false },
                    { text: "Compiler", correct: false },
                    { text: "Package manager", correct: true }
                ],
                explanation: "Linux distributions use package managers to install, update, and remove software packages from the system."
            },
            {
                question: "In Linux, RPM can be defined as:",
                answers: [
                    { text: "Random program memory", correct: false },
                    { text: "Relational peak monitoring", correct: false },
                    { text: "The Package Manager program for Red Hat Linux", correct: true },
                    { text: "Radical performance machine", correct: false },
                    { text: "The speed a record plays back at", correct: false }
                ],
                explanation: "RPM stands for Red Hat Package Manager, which is the package management system used by Red Hat-based Linux distributions."
            },
            {
                question: "Linux originally only ran on:",
                answers: [
                    { text: "Xerox copy machines", correct: false },
                    { text: "Specialized processor chips", correct: false },
                    { text: "Raspberry Pi computers", correct: false },
                    { text: "Macintosh", correct: false },
                    { text: "Intel 386 PCs", correct: true }
                ],
                explanation: "Linux was originally developed for Intel 386 PCs by Linus Torvalds in 1991."
            },
            {
                question: "A long software release cycle is:",
                answers: [
                    { text: "Better because old hardware can be utilized beyond its service life", correct: false },
                    { text: "Characterized by infrequent security fixes", correct: false },
                    { text: "Valued by businesses that want stability", correct: true },
                    { text: "Only offered by Red Hat and SUSE", correct: false },
                    { text: "Makes programming more difficult since new features cannot be used", correct: false }
                ],
                explanation: "A long software release cycle is valued by businesses that prioritize stability over having the latest features."
            },
            {
                question: "Artificial intelligence has little potential for gains in efficiency, safety and productivity.",
                answers: [
                    { text: "True", correct: false },
                    { text: "False", correct: true }
                ],
                explanation: "False. Artificial intelligence has significant potential for gains in efficiency, safety, and productivity across many industries and applications."
            },
            {
                question: "The release cycle:",
                answers: [
                    { text: "Should be short so you always have the freshest releases", correct: false },
                    { text: "Dictates how often software is updated", correct: true },
                    { text: "Should be long so that you have time before you need to upgrade", correct: false },
                    { text: "Describes how long software will be supported", correct: false },
                    { text: "Only has meaning for paid software", correct: false }
                ],
                explanation: "The release cycle dictates how often software is updated with new versions or patches."
            },
            {
                question: "A software release cycle describes:",
                answers: [
                    { text: "How often the computer must be rebooted", correct: false },
                    { text: "How often upgrades come out for software", correct: true },
                    { text: "How often security fixes are implemented", correct: false },
                    { text: "How often the software's memory is released back to the operating system", correct: false },
                    { text: "How often the computer must be upgraded to support new software", correct: false }
                ],
                explanation: "A software release cycle describes how often new versions or upgrades of software are released."
            },
            {
                question: "The most important consideration when choosing an operating system is:",
                answers: [
                    { text: "The licensing model of the operating system", correct: false },
                    { text: "Whether or not it is cloud-friendly", correct: false },
                    { text: "What the intended use of the system is", correct: true },
                    { text: "How much performance is needed", correct: false },
                    { text: "The total cost of ownership", correct: false }
                ],
                explanation: "The most important consideration when choosing an operating system is what the intended use of the system is, as this determines all other requirements."
            },
            {
                question: "If a software release is in a state in that it has many new features that have not been rigorously tested, it is typically referred to as beta software. True or False?",
                answers: [
                    { text: "True", correct: true },
                    { text: "False", correct: false }
                ],
                explanation: "True. Beta software refers to software that contains new features but has not been fully tested and may contain bugs."
            },
            {
                question: "Microsoft Windows: (choose three)",
                answers: [
                    { text: "Has a Linux compatibility mode", correct: false },
                    { text: "Has a new desktop version every year", correct: false },
                    { text: "Has a scripting environment called PowerShell", correct: true },
                    { text: "Is generally backwards compatible with previous versions", correct: true },
                    { text: "Offers both desktop and server products", correct: true },
                    { text: "Has a short maintenance cycle", correct: false }
                ],
                explanation: "Microsoft Windows has PowerShell as its scripting environment, maintains backward compatibility, and offers both desktop and server products."
            },
            {
                question: "Apple's OS X is: (choose three)",
                answers: [
                    { text: "Partially based on code from the FreeBSD project", correct: true },
                    { text: "Derived from Linux", correct: false },
                    { text: "Tightly integrated with Apple hardware", correct: true },
                    { text: "Able to natively run Windows binaries", correct: false },
                    { text: "A fully certified UNIX distribution", correct: true },
                    { text: "Primarily used to manage network services", correct: false }
                ],
                explanation: "Apple's OS X is partially based on FreeBSD code, is tightly integrated with Apple hardware, and is a fully certified UNIX distribution."
            },
            {
                question: "SUSE is derived from which distribution?",
                answers: [
                    { text: "Debian", correct: false },
                    { text: "Slackware", correct: true },
                    { text: "Scientific Linux", correct: false },
                    { text: "Red Hat Enterprise Linux", correct: false },
                    { text: "Fedora", correct: false }
                ],
                explanation: "SUSE Linux is derived from Slackware, one of the earliest Linux distributions."
            },
            {
                question: "The Raspberry Pi is popular with experimenters because:",
                answers: [
                    { text: "It's cheap and adaptable", correct: true },
                    { text: "It runs Microsoft Office", correct: false },
                    { text: "It takes months or years to develop an application", correct: false },
                    { text: "The hardware never changes", correct: false },
                    { text: "End users have to pay for programming expenses", correct: false }
                ],
                explanation: "The Raspberry Pi is popular with experimenters because it's inexpensive and highly adaptable for various projects."
            },
            {
                question: "The Linux platform that runs on mobile phones is called:",
                answers: [
                    { text: "Android", correct: true },
                    { text: "Teledroid", correct: false },
                    { text: "MicroLinux", correct: false },
                    { text: "LinuxMobile", correct: false },
                    { text: "IOS", correct: false }
                ],
                explanation: "Android is the Linux-based operating system that runs on mobile phones and other mobile devices."
            }
        ];
    }

    // Get all available questions
    getAllQuestions() {
        return this.questions;
    }

    // Get a random question
    getRandomQuestion() {
        const randomIndex = Math.floor(Math.random() * this.questions.length);
        return this.questions[randomIndex];
    }

    // Get a question by ID
    getQuestionById(id) {
        return this.questions.find(q => q.id === id);
    }

    // Get total number of questions
    getTotalQuestions() {
        return this.questions.length;
    }
}
