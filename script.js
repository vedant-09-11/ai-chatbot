/**
 * Arya AI - Frontend Controller Script (Vanilla JS)
 * Specializing in Aryabhata's astronomical and mathematical sciences.
 */

// Global State
let sessions = [];
let currentSessionId = "";

// DOM Elements
const sidebar = document.getElementById("sidebar");
const toggleSidebarBtn = document.getElementById("toggle-sidebar-btn");
const newChatSidebarBtn = document.getElementById("new-chat-sidebar-btn");
const newChatNavBtn = document.getElementById("new-chat-nav-btn");
const chatFeed = document.getElementById("chat-feed");
const welcomeContainer = document.getElementById("welcome-container");
const messagesContainer = document.getElementById("messages-container");
const typingIndicator = document.getElementById("typing-indicator");
const messageInput = document.getElementById("message-input");
const sendBtn = document.getElementById("send-btn");
const historyList = document.getElementById("history-list");
const toast = document.getElementById("toast");

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
    loadSessions();
    setupEventListeners();
    
    // Auto-expand input height based on lines
    messageInput.addEventListener("input", autoGrowInput);
});

// Setup Events
function setupEventListeners() {
    // Sidebar toggle (Supports slide-out mobile layouts)
    toggleSidebarBtn.addEventListener("click", () => {
        sidebar.classList.toggle("open");
        sidebar.classList.toggle("collapsed");
    });

    // New Conversation triggers
    newChatSidebarBtn.addEventListener("click", startNewChat);
    newChatNavBtn.addEventListener("click", startNewChat);

    // Send Button Dispatch
    sendBtn.addEventListener("click", () => sendMessage());

    // Enter Key capture
    messageInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Handle focus enabling send button states
    messageInput.addEventListener("input", () => {
        sendBtn.disabled = !messageInput.value.trim();
    });

    // Delegate shortcut starters
    document.querySelectorAll(".starter-card").forEach(card => {
        card.addEventListener("click", () => {
            const prompt = card.getAttribute("data-prompt");
            if (prompt) {
                sendMessage(prompt);
            }
        });
    });
}

// Session Directory management
function loadSessions() {
    const saved = localStorage.getItem("arya_ai_vanilla_sessions_v1");
    if (saved) {
        try {
            sessions = JSON.parse(saved);
            if (sessions.length > 0) {
                currentSessionId = sessions[0].id;
            } else {
                createNewSession();
            }
        } catch (e) {
            console.error("Storage corrupt, creating clean state:", e);
            createNewSession();
        }
    } else {
        createNewSession();
    }
    renderSidebarHistory();
    renderActiveFeed();
}

function saveSessions() {
    localStorage.setItem("arya_ai_vanilla_sessions_v1", JSON.stringify(sessions));
}

function createNewSession(initialMsg = null) {
    const newId = "session-" + Date.now();
    const newSession = {
        id: newId,
        title: initialMsg ? truncateTitle(initialMsg.text) : "New Chat about Aryabhata",
        messages: [
            {
                id: "welcome-" + Date.now(),
                sender: "bot",
                text: "Hello! I am Arya AI. I can help you explore the life, discoveries, astronomy, mathematics, and achievements of Aryabhata. What would you like to learn today?",
                timestamp: getCurrentTime()
            }
        ]
    };

    if (initialMsg) {
        newSession.messages.push(initialMsg);
    }

    sessions.unshift(newSession);
    currentSessionId = newId;
    saveSessions();
}

function startNewChat() {
    const current = sessions.find(s => s.id === currentSessionId);
    if (current && current.messages.length <= 1) {
        // If there's an already active blank session, just close mobile sidebar and refocus
        if (window.innerWidth < 1024) sidebar.classList.remove("open");
        messageInput.focus();
        return;
    }
    createNewSession();
    renderSidebarHistory();
    renderActiveFeed();
    
    // Close sidebar slide on mobile screens on selecting a state
    if (window.innerWidth < 1024) {
        sidebar.classList.remove("open");
    }
    messageInput.focus();
}

// Left Sidebar list drawer
function renderSidebarHistory() {
    historyList.innerHTML = "";
    
    sessions.forEach(sess => {
        const isActive = sess.id === currentSessionId;
        
        const item = document.createElement("div");
        item.className = `history-item ${isActive ? "active" : ""}`;
        item.style.position = "relative";
        
        const label = document.createElement("span");
        label.className = "history-item-label";
        label.innerHTML = "💬&nbsp;&nbsp;&nbsp;" + sess.title;
        
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-chat-btn";
        deleteBtn.innerHTML = "✕";
        deleteBtn.title = "Delete Chat";
        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            deleteSession(sess.id);
        });

        item.appendChild(label);
        item.appendChild(deleteBtn);
        
        item.addEventListener("click", () => {
            currentSessionId = sess.id;
            renderSidebarHistory();
            renderActiveFeed();
            if (window.innerWidth < 1024) sidebar.classList.remove("open");
        });
        
        historyList.appendChild(item);
    });
}

function deleteSession(sessionId) {
    sessions = sessions.filter(s => s.id !== sessionId);
    if (sessions.length === 0) {
        createNewSession();
    } else if (currentSessionId === sessionId) {
        currentSessionId = sessions[0].id;
    }
    saveSessions();
    renderSidebarHistory();
    renderActiveFeed();
}

// Conversation messages feed layout builder
function renderActiveFeed() {
    const session = sessions.find(s => s.id === currentSessionId);
    const messages = session ? session.messages : [];

    if (messages.length <= 1) {
        welcomeContainer.style.display = "flex";
        messagesContainer.style.display = "none";
    } else {
        welcomeContainer.style.display = "none";
        messagesContainer.style.display = "flex";
        messagesContainer.innerHTML = "";

        messages.forEach(msg => {
            const wrapper = document.createElement("div");
            wrapper.className = `message-wrapper ${msg.sender}`;
            
            const header = document.createElement("div");
            header.className = "message-header";
            
            const senderSpan = document.createElement("span");
            senderSpan.className = "sender";
            senderSpan.textContent = msg.sender === "user" ? "You" : "Arya AI";
            
            const dot = document.createTextNode(" • ");
            
            const timeSpan = document.createElement("span");
            timeSpan.className = "timestamp";
            timeSpan.textContent = msg.timestamp;
            
            header.appendChild(senderSpan);
            header.appendChild(dot);
            header.appendChild(timeSpan);

            const bubble = document.createElement("div");
            bubble.className = "message-bubble";
            
            if (msg.sender === "user") {
                bubble.textContent = msg.text;
            } else {
                bubble.innerHTML = parseMarkdownResponse(msg.text);
                
                // Add Copy hover triggers for bot responses
                const copyBtn = document.createElement("button");
                copyBtn.className = "copy-bubble-btn";
                copyBtn.innerHTML = "📋 Copy";
                copyBtn.title = "Copy Response text";
                copyBtn.addEventListener("click", () => copyText(msg.text));
                bubble.appendChild(copyBtn);
            }

            wrapper.appendChild(header);
            wrapper.appendChild(bubble);
            
            messagesContainer.appendChild(wrapper);
        });
    }
    
    scrollFeedToBottom();
}

// Send user transaction
async function sendMessage(customPrompt = null) {
    const query = (customPrompt || messageInput.value).trim();
    if (!query) return;

    if (!customPrompt) {
        messageInput.value = "";
        autoGrowInput();
        sendBtn.disabled = true;
    }

    const currentSess = sessions.find(s => s.id === currentSessionId);
    if (!currentSess) return;

    const userMsg = {
        id: "msg-" + Date.now(),
        sender: "user",
        text: query,
        timestamp: getCurrentTime()
    };

    // Update conversation title from first user query
    if (currentSess.messages.length <= 1) {
        currentSess.title = truncateTitle(query);
    }

    currentSess.messages.push(userMsg);
    saveSessions();
    renderSidebarHistory();
    renderActiveFeed();

    // Show typing skeletons
    typingIndicator.style.display = "flex";
    scrollFeedToBottom();

    try {
        // Collect safe structure
        const formattedHistory = currentSess.messages.map(m => ({
            role: m.sender === "user" ? "user" : "model",
            text: m.text
        }));

        const response = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                message: query,
                history: formattedHistory.slice(0, -1) // Current user text dispatched independently
            })
        });

        if (!response.ok) {
            throw new Error("HTTP failure level status: " + response.status);
        }

        const data = await response.json();
        const botReply = data.text || "Diagnostic failed: Response parsing offline.";

        const botMsg = {
            id: "msg-bot-" + Date.now(),
            sender: "bot",
            text: botReply,
            timestamp: getCurrentTime()
        };

        currentSess.messages.push(botMsg);
    } catch (err) {
        console.error("Networking connection down:", err);
        
        // Return offline robust informative backup response
        const fallbackMsg = {
            id: "msg-err-" + Date.now(),
            sender: "bot",
            text: "I am having difficulty connecting with my central language processor. However, I can still share that Aryabhata computed the approximate value of Pi as 3.1416, authored the 'Aryabhatiya' in 499 CE, and was a profound pioneer of cosmic trigonometry and Earth rotation theories. What specific aspect of Aryabhata's science can I explain for you local offline mode?",
            timestamp: getCurrentTime()
        };
        currentSess.messages.push(fallbackMsg);
    } finally {
        typingIndicator.style.display = "none";
        saveSessions();
        renderSidebarHistory();
        renderActiveFeed();
        messageInput.focus();
    }
}

// Safe Markup parser supporting standard Markdown formats
function parseMarkdownResponse(text) {
    if (!text) return "";
    const lines = text.split("\n");
    let htmlResult = "";
    let isInsideList = false;

    lines.forEach(line => {
        const trimmed = line.trim();

        // Close list block if the line doesn't start with lists
        if (isInsideList && !trimmed.startsWith("- ") && !trimmed.startsWith("* ")) {
            htmlResult += "</ul>";
            isInsideList = false;
        }

        // List starts matching
        if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
            if (!isInsideList) {
                htmlResult += "<ul style='list-style-type: disc; margin-left: 20px; margin-bottom: 8px;'>";
                isInsideList = true;
            }
            const cleanContent = trimmed.substring(2);
            htmlResult += `<li style='margin-bottom: 4px;'>${parseInlineFormatting(cleanContent)}</li>`;
            return;
        }

        // Subheaders
        if (trimmed.startsWith("### ")) {
            htmlResult += `<h4 style="color: var(--accent-secondary); font-family: var(--font-display); font-weight: 600; font-size: 14px; margin: 12px 0 4px 0;">${parseInlineFormatting(trimmed.substring(4))}</h4>`;
            return;
        }
        if (trimmed.startsWith("## ")) {
            htmlResult += `<h3 style="color: var(--accent-primary); font-family: var(--font-display); font-weight: 700; font-size: 16px; margin: 16px 0 6px 0; letter-spacing: -0.2px;">${parseInlineFormatting(trimmed.substring(3))}</h3>`;
            return;
        }

        // Empty lines
        if (trimmed === "") {
            htmlResult += "<div style='height: 8px;'></div>";
            return;
        }

        // Monospace lines
        if (trimmed.startsWith("`") && trimmed.endsWith("`")) {
            const codeText = trimmed.replace(/`/g, "");
            htmlResult += `<pre>${codeText}</pre>`;
            return;
        }

        // Ordinary paragraph paragraph matching
        htmlResult += `<p style='margin-bottom: 8px;'>${parseInlineFormatting(line)}</p>`;
    });

    if (isInsideList) {
        htmlResult += "</ul>";
    }

    return htmlResult;
}

// Inline formatting parser matching **bold** rules
function parseInlineFormatting(text) {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map(part => {
        if (part.startsWith("**") && part.endsWith("**")) {
            return `<strong style="color: var(--accent-primary); font-weight: 600;">${part.substring(2, part.length - 2)}</strong>`;
        }
        return part;
    }).join("");
}

// Utility tools
function getCurrentTime() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function truncateTitle(text) {
    return text.length > 25 ? text.substring(0, 25) + "..." : text;
}

function scrollFeedToBottom() {
    chatFeed.scrollTop = chatFeed.scrollHeight;
}

function autoGrowInput() {
    messageInput.style.height = "auto";
    const targetHeight = Math.min(messageInput.scrollHeight, 120);
    messageInput.style.height = targetHeight + "px";
}

function copyText(text) {
    navigator.clipboard.writeText(text).then(() => {
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 1800);
    }).catch(e => {
        console.error("Copy triggered permission denial:", e);
    });
}
