const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");


function toggleTheme() {
  document.body.classList.toggle("light");
}

function addUserMessage(text) {
  const msg = document.createElement("div");

  msg.className = "user-msg pop";
  msg.textContent = text;

  chatBox.appendChild(msg);
  scrollBottom();
}

function addBotMessage(text) {
  const msg = document.createElement("div");

  msg.className = "bot-msg pop";

  if (typeof marked === "undefined" ||
      typeof DOMPurify === "undefined") {

    console.error("Markdown libraries not loaded!");
    msg.textContent = text;

  } else {

    const formattedHTML = marked.parse(text);

    msg.innerHTML = DOMPurify.sanitize(formattedHTML);
  }

  chatBox.appendChild(msg);
  scrollBottom();
}

function showTypingDots() {
  const typing = document.createElement("div");

  typing.className = "bot-msg pop";

  typing.innerHTML = `
    <div class="typing">
      <span></span>
      <span></span>
      <span></span>
    </div>
  `;

  chatBox.appendChild(typing);
  scrollBottom();

  return typing;
}

async function sendMessage() {

  const message = userInput.value.trim();

  if (message === "") return;

  addUserMessage(message);
  userInput.value = "";
  const typingDots = showTypingDots();

  try {

    const response = await fetch("http://localhost:5000/chat", {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        message: message
      })
    });
    const data = await response.json();

    console.log("Backend reply:", data);
    if (!response.ok) {
      throw new Error(data.reply || "Backend request failed");
    }
    typingDots.remove();
    addBotMessage(
      typeof data.reply === "string"
        ? data.reply
        : "Sorry! I couldn't understand the response."
    );

  } catch (error) {

    console.error("Chat Error:", error);
    typingDots.remove();

    addBotMessage(
      "⚠️ Sorry! Cosmo AI is unable to respond right now. Please try again."
    );
  }
}

function scrollBottom() {
  chatBox.scrollTop = chatBox.scrollHeight;
}
