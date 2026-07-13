const chatBox = document.getElementById("chatBox");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const voiceBtn = document.getElementById("voiceBtn");
const typing = document.getElementById("typing");

// Hide typing indicator
typing.style.display = "none";

// Send message on button click
sendBtn.addEventListener("click", sendMessage);

// Send message on Enter key
input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        sendMessage();
    }
});

function sendMessage() {

    const text = input.value.trim();

    if (text === "") return;

    // Show user message
    chatBox.innerHTML += `
        <div class="user">${text}</div>
    `;

    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    // Show typing indicator
    typing.style.display = "flex";

    setTimeout(() => {

        typing.style.display = "none";

        const reply = getReply(text);

        chatBox.innerHTML += `
            <div class="bot">${reply}</div>
        `;

        chatBox.scrollTop = chatBox.scrollHeight;

    }, 1200);
}

function getReply(message) {

    message = message.toLowerCase();

    if (message.includes("hi") || message.includes("hello"))
        return "👋 Hello! Nice to meet you.";

    if (message.includes("how are you"))
        return "😊 I'm doing great! Thanks for asking.";

    if (message.includes("your name"))
        return "🤖 I'm Kishore AI.";

    if (message.includes("who are you friends"))
        return "Amarpukesh, Yashumunda, Kojjavardhan, Trikile, Love faliure dhanish.";

    if (message.includes("time"))
        return "🕒 Current time: " + new Date().toLocaleTimeString();

    if (message.includes("bye"))
        return "👋 Goodbye! Have a wonderful day.";

    if (message.includes("what are your hobbies"))
        return "🤖 I enjoy seeing porn videos.";

    if (message.includes("who are your friends"))
        return "Amarpukesh, Yashumunda, Kojjavardhan, Trikile and Dhainsh.";

    if (message.includes("who is amaresh"))
        return "A man who recently fell i in love.";

    return "🤖 Sorry, I don't know the answer to that yet.";
}

// Voice Input
if ("webkitSpeechRecognition" in window) {

    const recognition = new webkitSpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = function (event) {

        input.value = event.results[0][0].transcript;
        sendMessage();

    };

    recognition.onerror = function () {
        alert("Voice recognition failed.");
    };

    voiceBtn.onclick = function () {
        recognition.start();
    };
}