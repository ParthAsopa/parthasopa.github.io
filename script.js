const outputDiv = document.getElementById('console-output');

// The lines to type out. You can customize these!
const logData = [
    { text: "Initializing kernel...", type: "info", delay: 500 },
    { text: "Loading modules: cybersecurity, automation, networking...", type: "info", delay: 800 },
    { text: "Verifying secure handshake...", type: "warning", delay: 1200 },
    { text: "Access Granted.", type: "success", delay: 1500 },
    { text: "----------------------------------------", type: "info", delay: 1600 },
    { text: "USER DETECTED: [Visitor]", type: "info", delay: 2000 },
    { text: "PROJECT STATUS: Under Construction", type: "warning", delay: 2500 },
    { text: "ESTIMATED LAUNCH: T-Minus 30 Days", type: "info", delay: 3000 },
    { text: "Please check back later.", type: "success", delay: 3500 }
];

let lineIndex = 0;

function typeLine() {
    if (lineIndex < logData.length) {
        const line = logData[lineIndex];
        
        setTimeout(() => {
            const p = document.createElement('div');
            p.className = `log-line ${line.type}`;
            p.textContent = `> ${line.text}`;
            outputDiv.appendChild(p);
            
            lineIndex++;
            typeLine(); // Recursion for next line
        }, line.delay - (lineIndex > 0 ? logData[lineIndex-1].delay : 0)); // Calculate relative delay
    }
}

// Start the sequence
window.onload = typeLine;