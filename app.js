const messagesEl = document.getElementById("messages");
const welcomeEl = document.getElementById("welcome");
const inputEl = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const toastEl = document.getElementById("toast");
const modeHint = document.getElementById("modeHint");
const pageTitle = document.getElementById("pageTitle");
const languageSelect = document.getElementById("languageSelect");
const connectionText = document.getElementById("connectionText");

let mode = "chat";
let history = [];
let busy = false;

const modeInfo = {
  chat: ["AI Chat", "✦ General assistant"],
  writer: ["AI Writer", "✎ Writing and content assistant"],
  coding: ["Coding Assistant", "⌘ Programming and debugging"],
  research: ["Research Assistant", "⌕ Research and explanation"]
};

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 2600);
}

function addMessage(role, text) {
  welcomeEl.classList.add("hidden");
  const row = document.createElement("div");
  row.className = `message ${role}`;
  const avatar = document.createElement("div");
  avatar.className = "message-avatar";
  avatar.textContent = role === "user" ? "YOU" : "NA";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  row.append(avatar, bubble);
  messagesEl.appendChild(row);
  document.getElementById("chatArea").scrollTop = document.getElementById("chatArea").scrollHeight;
  return row;
}

function setMode(nextMode) {
  mode = nextMode;
  const info = modeInfo[mode] || modeInfo.chat;
  pageTitle.textContent = info[0];
  modeHint.textContent = info[1];
  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });
  document.getElementById("sidebar").classList.remove("open");
}

function resetChat() {
  history = [];
  messagesEl.replaceChildren();
  welcomeEl.classList.remove("hidden");
  inputEl.value = "";
  inputEl.focus();
}

async function sendMessage(textOverride) {
  const message = (textOverride ?? inputEl.value).trim();
  if (!message || busy) return;
  if (message.length > 6000) return showToast("Message is too long.");
  const previousHistory = history.slice(-10);
  addMessage("user", message);
  history.push({ role: "user", text: message });
  inputEl.value = "";
  inputEl.style.height = "auto";
  busy = true;
  sendBtn.disabled = true;
  sendBtn.innerHTML = "<span>Thinking…</span> ⋯";
  const typing = addMessage("model", "Thinking…");
  typing.querySelector(".bubble").classList.add("typing");

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        mode,
        language: languageSelect.value,
        history: previousHistory
      })
    });
    const data = await response.json().catch(() => ({}));
    typing.remove();
    if (!response.ok) throw new Error(data.error || "Something went wrong.");
    addMessage("model", data.answer);
    history.push({ role: "model", text: data.answer });
    history = history.slice(-20);
  } catch (error) {
    typing.remove();
    addMessage("model", `Sorry, ${error.message}`);
  } finally {
    busy = false;
    sendBtn.disabled = false;
    sendBtn.innerHTML = "<span>Send</span> ↑";
    inputEl.focus();
  }
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => setMode(button.dataset.mode));
});
document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => sendMessage(button.dataset.prompt));
});
sendBtn.addEventListener("click", () => sendMessage());
inputEl.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});
inputEl.addEventListener("input", () => {
  inputEl.style.height = "auto";
  inputEl.style.height = `${Math.min(inputEl.scrollHeight, 160)}px`;
});
document.getElementById("newChatBtn").addEventListener("click", resetChat);
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

async function checkHealth() {
  try {
    const response = await fetch("/api/health");
    const data = await response.json();
    connectionText.textContent = data.aiConfigured ? `AI connected · ${data.model}` : "API key setup required";
    document.querySelector(".status-dot").style.background = data.aiConfigured ? "#55d69a" : "#d7a83b";
  } catch {
    connectionText.textContent = "Connection unavailable";
  }
}
checkHealth();
