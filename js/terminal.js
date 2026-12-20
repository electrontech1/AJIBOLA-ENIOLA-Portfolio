
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("terminal-form");
    const input = document.getElementById("terminal-input");
    const output = document.getElementById("terminal-output");
    document.querySelector(".terminal-window")?.addEventListener("click", () => {
    if (!input.disabled) {
        input.focus();
    }
});

    if (!form || !input || !output) return;

    const history = [];
    let historyIndex = -1;

    const commands = {
        help: () => [
            "AVAILABLE COMMANDS",
            "------------------------------",
            "help       - Show available commands",
            "whoami     - Identify current user",
            "pwd        - Display current directory",
            "ls         - List simulated files",
            "date       - Display current date",
            "uname      - System information",
            "neofetch   - Display system overview",
            "hack       - Attempt simulated access",
            "clear      - Clear terminal",
            "exit       - Leave simulation",
            "------------------------------"
        ],

        whoami: () => ["root"],

        pwd: () => ["/home/cybersec"],

        ls: () => [
            "Desktop/",
            "Documents/",
            "research/",
            "tools/",
            "secrets.txt"
        ],

        date: () => [new Date().toString()],

        uname: () => [
            "Linux cybersec 6.8.0-simulated x86_64 GNU/Linux"
        ],

        neofetch: () => [
            "       .--.          root@cybersec",
            "      |o_o |         ----------------",
            "      |:_/ |         OS: CerberSec Linux",
            "     //   \\ \\        Kernel: 6.8.0-sim",
            "    (|     | )       Shell: simulated-bash",
            "   /'\\_   _/`\\       Terminal: Web",
            "   \\___)=(___/       Status: Fictional"
        ],

        hack: () => [

    "[+] Initializing exploit...",
    "[+] Scanning environment...",
    "[+] Enumerating services...",
    "[+] Establishing connection...",
    
    "[+] Access granted!",
  
    "[!] Just kidding. No system was accessed."
],

        clear: () => {
            output.innerHTML = "";
            return [];
        },

        exit: () => [
            "You cannot escape the internet that easily.",
            "Simulation remains active. Type help to continue."
        ]
    };

    function printLine(text, type = "") {
    const line = document.createElement("p");
    line.className = `terminal-line ${type}`;
    line.textContent = text;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
    return line;
}

async function typeLine(text, type = "", speed = 30) {
    const line = document.createElement("p");
    line.className = `terminal-line ${type}`;
    output.appendChild(line);

    for (const character of text) {
        line.textContent += character;
        output.scrollTop = output.scrollHeight;
        await sleep(speed);
    }

    return line;
}
    // BOOT-UP ANIMATION
const sleep = (ms) =>
    new Promise(resolve => setTimeout(resolve, ms));


async function bootSequence() {
    input.disabled = true;

    const bootMessages = [
        { text: "CYBERSEC SYSTEM INITIALIZATION", type: "success", delay: 700 },
        { text: "[+] Loading environment...", type: "success", delay: 900 },
        { text: "[+] Checking system integrity...", type: "success", delay: 1000 },
        { text: "[+] Initializing network interface...", type: "success", delay: 1100 },
        { text: "[+] Running security diagnostics...", type: "success", delay: 1200 },
        { text: "[!] UNAUTHORIZED ACCESS DETECTED", type: "alert", delay: 1300 },
        { text: "[+] Establishing connection...", type: "success", delay: 1100 },
        { text: "[+] ACCESS GRANTED", type: "success", delay: 1200 },
        { text: "[!] Just kidding. No system was accessed.", type: "warning", delay: 18000 },
        { text: " ", type: "", delay: 500 },
        { text: "Welcome to the CyberSec interactive terminal.", type: "", delay: 500 },
        { text: "Type 'help' to explore available commands.", type: "success", delay: 500 }
    ];

    for (const message of bootMessages) {
        await sleep(message.delay);
const line = await typeLine(message.text, message.type, 25);

if (message.text === "[+] SIMULATION ACCESS GRANTED") {
    line.classList.add("hack-space");
}

        if (message.text === "[+] SIMULATION ACCESS GRANTED") {
            output.lastElementChild.classList.add("hack-space");
        }
    }

    input.disabled = false;
    input.focus();
}


    function runCommand(rawCommand) {
        const command = rawCommand.trim().toLowerCase();

        printLine(`root@cybersec:~# ${rawCommand}`);

        if (!command) return;

        if (command === "clear") {
            commands.clear();
            return;
        }

        if (commands[command]) {
            const result = commands[command]();

            result.forEach((line) => {
    const type =
        line.startsWith("[+]") ? "success" :
        line.startsWith("[!]") ? "warning" : "";

    printLine(line, type);

    if (line === "[+] Access granted!") {
        output.lastElementChild.classList.add("hack-space");
    }
});

            return;
        }

        printLine(
            `bash: ${command}: command not found. Type 'help'.`,
            "warning"
        );
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const command = input.value.trim();

        if (!command) return;

        history.push(command);
        historyIndex = history.length;

        runCommand(command);

        input.value = "";
    });

    input.addEventListener("keydown", (event) => {
        if (event.key === "ArrowUp") {
            event.preventDefault();

            if (historyIndex > 0) {
                historyIndex--;
                input.value = history[historyIndex];
            }
        }

        if (event.key === "ArrowDown") {
            event.preventDefault();

            if (historyIndex < history.length - 1) {
                historyIndex++;
                input.value = history[historyIndex];
            } else {
                historyIndex = history.length;
                input.value = "";
            }
        }
    });

    if (window.lucide) {
        window.lucide.createIcons();
    }

    bootSequence();
});

