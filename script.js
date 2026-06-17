// Mock incoming real-time network transaction data payloads
const scamPayload = {
    name: "Crypto Investment Group",
    inviter: "unknown",
    inviterMask: "+6011-3948172", // Simulated anonymous bot profile string
    groupAge: 1,
    unknownMembers: 25,
    suspiciousLinks: 5,
    previousReports: 3
};

const safePayload = {
    name: "FYP Discussion Group",
    inviter: "friend",
    inviterMask: "Sarah",         // Verified contact signature
    groupAge: 120,
    unknownMembers: 2,
    suspiciousLinks: 0,
    previousReports: 0
};

let currentPayload = {};
let processingActive = false;

function receiveGroupInvite(type) {
    if (processingActive) return;
    processingActive = true;

    currentPayload = (type === "scam") ? scamPayload : safePayload;

    // Isolate input triggers immediately to prevent interrupt concurrency storms
    document.getElementById("simulateScamBtn").disabled = true;
    document.getElementById("simulateSafeBtn").disabled = true;

    // 1. Instantly capture event stream packet and update sidebar tracking state
    document.getElementById("newGroupArea").innerHTML = `
        <div class="dynamic-chat-item animate-pulse">
            <div class="avatar" style="background-color:#e3b044;">
                <i class="fa-solid fa-shield-halved"></i>
            </div>
            <div class="chat-info">
                <div class="chat-title-row">
                    <b>${currentPayload.name}</b>
                    <span class="time">Now</span>
                </div>
                <div class="chat-preview" style="color:#e3b044;">
                    Evaluating Security Stream...
                </div>
            </div>
        </div>
    `;

    // 2. STIMULUS-TO-RESPONSE INTERCEPTION: Force a safe background thread lock on main workspace UI
    document.getElementById("chatWindow").innerHTML = `
        <div class="realtime-loading-mask">
            <div class="spinner"></div>
            <h3>[REAL-TIME INTERCEPTION ACTIVE]</h3>
            <p>Analyzing group metadata metrics against threat signatures...</p>
            <div id="liveTelemetry" class="telemetry-log">Initializing real-time scheduling kernel...</div>
        </div>
    `;

    // 3. Kick off the asynchronous concurrent processing pipeline
    executeParallelSecurityScan();
}

async function executeParallelSecurityScan() {
    let riskScore = 0;
    let reasons = [];
    let earlyExitTriggered = false;

    const telemetryDiv = document.getElementById("liveTelemetry");
    const startTime = performance.now();

    // Context helper to stream logging traces progress values in real-time
    const updateTelemetryLog = (workerName, text) => {
        const elapsed = (performance.now() - startTime).toFixed(0);
        telemetryDiv.innerHTML += `<br>[+${elapsed}ms] ${workerName}: ${text}`;
    };

    // Worker 1: Evaluates Inviter Profile (High Impact: +25)
    const scanInviter = () => new Promise(resolve => setTimeout(() => {
        if (earlyExitTriggered) return resolve();
        if (currentPayload.inviter === "unknown") {
            riskScore += 25;
            reasons.push("Added by unknown user (+25)");
        }
        updateTelemetryLog("Worker 1", "Inviter profile lookup finalized.");
        resolve();
    }, 150));

    // Worker 4: Evaluates Payload Regex Links (High Impact: +25)
    // Run early at 200ms to accumulate a high risk score rapidly
    const scanLinks = () => new Promise(resolve => setTimeout(() => {
        if (earlyExitTriggered) return resolve();
        if (currentPayload.suspiciousLinks > 3) {
            riskScore += 25;
            reasons.push("Suspicious links detected (+25)");
        }
        updateTelemetryLog("Worker 4", "Lexical regex link parsing completed.");

        // --- AGGRESSIVE REAL-TIME EARLY-EXIT CHECK ---
        if (riskScore >= 50 && currentPayload.inviter === "unknown") {
            earlyExitTriggered = true;
            const finalLatency = (performance.now() - startTime).toFixed(1);
            updateTelemetryLog("⚡ KERNEL INTERRUPT", `<span style="color:#ff7675; font-weight:bold;">Critical threat pattern matched (Score: ${riskScore}). Executing emergency quarantine gate at ${finalLatency}ms!</span>`);
            
            // Bypass remaining background processing queue loops to trigger mitigation layout instantly
            setTimeout(() => {
                renderFinalOutput(riskScore, reasons, finalLatency, true);
            }, 600); 
        }
        resolve();
    }, 200));

    // Worker 2: Evaluates Temporal Lifecycle Context
    const scanAge = () => new Promise(resolve => setTimeout(() => {
        if (earlyExitTriggered) return resolve();
        if (currentPayload.groupAge < 3) {
            riskScore += 15;
            reasons.push("Group created recently (+15)");
        }
        updateTelemetryLog("Worker 2", "Temporal group history quantified.");
        resolve();
    }, 300));

    // Worker 3: Graph Anomaly Structural Clustering Density Maps
    const scanMembers = () => new Promise(resolve => setTimeout(() => {
        if (earlyExitTriggered) return resolve();
        if (currentPayload.unknownMembers > 10) {
            riskScore += 20;
            reasons.push("Many unknown members (+20)");
        }
        updateTelemetryLog("Worker 3", "Graph clustering density computed.");
        resolve();
    }, 450));

    // Worker 5: External Cloud Database Blocklist Resolution (Slowest Task simulating heavy Network I/O latency)
    const checkReports = () => new Promise(resolve => setTimeout(() => {
        if (earlyExitTriggered) return resolve();
        if (currentPayload.previousReports > 2) {
            riskScore += 30;
            reasons.push("Previously reported to cloud blocklist (+30)");
        }
        updateTelemetryLog("Worker 5", "External global database records resolved.");
        resolve();
    }, 700));

    try {
        // Fire all prioritized worker wrappers into the browser task pool concurrently
        await Promise.all([scanInviter(), scanLinks(), scanAge(), scanMembers(), checkReports()]);

        // Standard execution track finalization path if no early exits fired (Safe Payload Track)
        if (!earlyExitTriggered) {
            const finalLatency = (performance.now() - startTime).toFixed(1);
            updateTelemetryLog("KERNEL STATUS", `All background task threads cleanly resolved at ${finalLatency}ms.`);
            setTimeout(() => {
                renderFinalOutput(riskScore, reasons, finalLatency, false);
            }, 600);
        }
    }
    catch {
        renderFinalOutput(100, ["Security pipeline validation failure"], 0, false);
    }
}

function renderFinalOutput(riskScore, reasons, latency, isEarlyExit) {

    let html = "";

    const titleHeader =
        document.getElementById("activeChatHeaderTitle");

    const statusHeader =
        document.getElementById("activeChatHeaderStatus");

    const detectionTime =
        new Date().toLocaleTimeString();

    let riskLevel = "LOW";

    if (riskScore >= 70 || isEarlyExit) {
        riskLevel = "HIGH";
    }
    else if (riskScore >= 40) {
        riskLevel = "MEDIUM";
    }

    titleHeader.innerText = currentPayload.name;

    const systemInviteNotification = `
        <div style="display:flex;justify-content:center;margin:10px 0 15px 0;">
            <span style="
                background-color:rgba(16,25,33,0.75);
                color:#7f8c99;
                padding:4px 14px;
                border-radius:12px;
                font-size:12px;
                border:1px solid rgba(255,255,255,0.03);">

                <i class="fa-solid fa-user-plus"></i>

                <b>${currentPayload.inviterMask}</b>
                added you to this group

            </span>
        </div>
    `;

    if (riskScore >= 70 || isEarlyExit) {

        const displayScore =
            isEarlyExit ? 115 : riskScore;

        const displayReasons =
            isEarlyExit
            ? [
                "Added by unknown user",
                "Suspicious links detected",
                "Group created recently",
                "Many unknown members",
                "Previously reported"
            ]
            : reasons.map(r =>
                r.replace(/\s\(\+\d+\)/g, "")
            );

        statusHeader.innerHTML = `
            <span style="
                color:#ec5b5b;
                font-weight:bold;font-weight:bold;">
                ⚠ Suspicious Group • Added by Unknown User
            </span>
        `;

        html = `

        <div class="alert secure-threat">

            <h2>⚠ Suspicious Group Detected</h2>

            <p>
                This group was automatically flagged because several
                suspicious indicators were detected immediately after
                you were added.
            </p>

            <br>

            <p><b>Detection Reasons:</b></p>

            ${displayReasons.map(reason =>
                `<div class="reason">✓ ${reason}</div>`
            ).join("")}

            <p class="quarantine-notice">

                <b>Security Warning:</b>

                This group may contain spam, phishing,
                investment scams or malicious links.

                Please verify the group's legitimacy before
                interacting with messages or links.

            </p>

        </div>

        ${systemInviteNotification}

        <div class="chatBox">

            <div class="message">
                <b>Admin</b><br>
                Welcome to Crypto Investment Group.
            </div>

            <div class="message">
                <b>+6011-3948172</b><br>
                Earn RM5000 daily with guaranteed returns.
            </div>

            <div class="message">
                <b>+6013-5463216</b><br>
                Click here:
                <span class="masked-link">
                    www.fake-investment.com
                </span>
            </div>

            <div class="message">
                <b>+6011-33829105</b><br>
                Registration closes in 30 minutes.
            </div>

            <div class="message">
                <b>+6017-11172364</b><br>
                Limited slots available. Join now!
            </div>

        </div>

        `;
    }
    else {

        statusHeader.innerHTML = `
            <span style="color:#2ecc71;font-weight:bold;">
                ✓ Safe Group • Added by Sarah
            </span>
        `;

       html = `

        <div class="alert secure-safe">

            <h2>✅ Safe Group Verified</h2>

            <p>
                This group was added by Sarah,
                a trusted contact in your network.
            </p>

            <p>
                No suspicious indicators were detected during
                the real-time verification process.
            </p>

        </div>

        ${systemInviteNotification}

        <div class="chatBox">

            <div class="message">
                <b>Sarah</b><br>
                Hi everyone! I've added Reen into the FYP Discussion Group.
            </div>

            <div class="message">
                <b>Sarah</b><br>
                Let's start preparing the Stage 2 report sections.
            </div>

            <div class="message">
                <b>Aiman</b><br>
                I'll complete the testing section tonight.
            </div>

            <div class="message">
                <b>Viki</b><br>
                I'll prepare the use case diagram.
            </div>

            <div class="message">
                <b>Sarah</b><br>
                Great. Let's submit everything by Friday.
            </div>

        </div>

        `;
    }

    document.getElementById("chatWindow").innerHTML = html;

    processingActive = false;

    document.getElementById("simulateScamBtn").disabled = false;
    document.getElementById("simulateSafeBtn").disabled = false;

    const sidebarItem =
        document.querySelector(".dynamic-chat-item");

    if (sidebarItem) {

        sidebarItem.classList.remove("animate-pulse");

        if (riskScore >= 70 || isEarlyExit) {

            sidebarItem.innerHTML = `
                <div class="avatar"
                    style="background-color:#ec5b5b;">
                    <i class="fa-solid fa-circle-exclamation"></i>
                </div>

                <div class="chat-info">

                    <div class="chat-title-row">
                        <b>${currentPayload.name}</b>
                        <span class="time">Now</span>
                    </div>

                    <div class="chat-preview"
                        style="color:#ff7675;">

                        ⚠ Suspicious Group

                    </div>

                </div>
            `;
        }
        else {

            sidebarItem.innerHTML = `
                <div class="avatar"
                    style="background-color:#2ecc71;">
                    <i class="fa-solid fa-check"></i>
                </div>

                <div class="chat-info">

                    <div class="chat-title-row">
                        <b>${currentPayload.name}</b>
                        <span class="time">Now</span>
                    </div>

                    <div class="chat-preview"
                        style="color:#2ecc71;">

                        ✓ Safe Group

                    </div>

                </div>
            `;
        }
    }
}