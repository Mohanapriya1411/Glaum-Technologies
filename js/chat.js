"use strict";

/*==========================================
        GLAUM AI CHATBOT
        PART - 1
==========================================*/

/*==========================================
        GLOBAL VARIABLES
==========================================*/

let chatBox = null;
let userForm = null;
let aiChat = null;
let chatMessages = null;
let typingIndicator = null;
let userInput = null;

/*==========================================
        INITIALIZE
==========================================*/

function initializeChat() {

    chatBox = document.getElementById("chatBox");
    userForm = document.getElementById("userForm");
    aiChat = document.getElementById("aiChat");
    chatMessages = document.getElementById("chatMessages");
    typingIndicator = document.getElementById("typingIndicator");
    userInput = document.getElementById("userInput");

    if (userInput) {

        userInput.addEventListener("keydown", function (e) {

            if (e.key === "Enter" && !e.shiftKey) {

                e.preventDefault();

                sendMessage();

            }

        });

    }

}

/*==========================================
        OPEN CHAT
==========================================*/

window.openChat = function () {

    initializeChat();

    if (!chatBox) return;

    chatBox.style.display = "flex";

    setTimeout(function () {

        chatBox.classList.add("show");

        if (userInput) {

            userInput.focus();

        }

    }, 50);

};

/*==========================================
        CLOSE CHAT
==========================================*/

window.closeChat = function () {

    if (!chatBox) return;

    chatBox.classList.remove("show");
    chatBox.classList.remove("fullscreen");

    setTimeout(function () {

        chatBox.style.display = "none";

    }, 300);

};

/*==========================================
        FULLSCREEN
==========================================*/

window.toggleChatSize = function () {

    if (!chatBox) return;

    chatBox.classList.toggle("fullscreen");

};

/*==========================================
        START CHAT
==========================================*/

window.startChat = function () {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "") {

        alert("Please enter your name.");

        return;

    }

    if (email === "") {

        alert("Please enter your email.");

        return;

    }

    if (message === "") {

        alert("Please enter your message.");

        return;

    }

    userForm.style.display = "none";

    aiChat.style.display = "flex";

    chatMessages.innerHTML = "";

    addBotMessage("👋 Hello <b>" + name + "</b>");

    addBotMessage("Welcome to <b>GLAUM Technologies</b>.");

    addBotMessage("How can I help you today?");

};

/*==========================================
        AUTO LOAD
==========================================*/

document.addEventListener("DOMContentLoaded", function () {

    initializeChat();

});
/*==========================================
        GLAUM AI CHATBOT
        PART - 2
==========================================*/

/*==========================================
        SEND MESSAGE
==========================================*/

window.sendMessage = function () {

    if (!userInput) return;

    const message = userInput.value.trim();

    if (message === "") return;

    addUserMessage(message);

    userInput.value = "";

    showTyping();

    setTimeout(function () {

        hideTyping();

        botReply(message.toLowerCase());

    }, 1000);

};

/*==========================================
        TYPING INDICATOR
==========================================*/

function showTyping() {

    if (!typingIndicator) return;

    typingIndicator.style.display = "block";

    scrollChat();

}

function hideTyping() {

    if (!typingIndicator) return;

    typingIndicator.style.display = "none";

}

/*==========================================
        BOT REPLY
==========================================*/

function botReply(message) {

    let reply = "";

    if (
        message.includes("hi") ||
        message.includes("hello") ||
        message.includes("hey")
    ) {

        reply =
            "👋 Hello! Welcome to <b>GLAUM Technologies</b>.<br><br>" +
            "How can I help you today?";

    }

    else if (
        message.includes("website") ||
        message.includes("web")
    ) {

        reply =
            "<b>🌐 Website Development</b><br><br>" +
            "✔ Corporate Website<br>" +
            "✔ Business Website<br>" +
            "✔ Portfolio Website<br>" +
            "✔ Ecommerce Website";

    }

    else if (
        message.includes("software") ||
        message.includes("erp")
    ) {

        reply =
            "<b>💻 Software Development</b><br><br>" +
            "✔ ERP Software<br>" +
            "✔ CRM Software<br>" +
            "✔ Billing Software<br>" +
            "✔ Inventory Software";

    }

    else if (
        message.includes("app") ||
        message.includes("android") ||
        message.includes("ios")
    ) {

        reply =
            "<b>📱 Mobile App Development</b><br><br>" +
            "✔ Android Apps<br>" +
            "✔ iOS Apps<br>" +
            "✔ Flutter Apps";

    }

    else if (
        message.includes("seo")
    ) {

        reply =
            "<b>📈 SEO Services</b><br><br>" +
            "✔ On Page SEO<br>" +
            "✔ Off Page SEO<br>" +
            "✔ Technical SEO";

    }

    else if (
        message.includes("marketing") ||
        message.includes("digital")
    ) {

        reply =
            "<b>📢 Digital Marketing</b><br><br>" +
            "✔ Google Ads<br>" +
            "✔ Facebook Ads<br>" +
            "✔ Instagram Marketing";

    }

    else if (
        message.includes("contact") ||
        message.includes("phone")
    ) {

        reply =
            "<b>📞 Contact Us</b><br><br>" +
            "📱 +91 87786 08389<br>" +
            "📧 support@glaum.in";

    }

    else if (
        message.includes("thank")
    ) {

        reply =
            "😊 You're welcome!<br><br>" +
            "Thank you for contacting GLAUM Technologies.";

    }

    else {

        reply =
            "🤖 Sorry, I couldn't understand your question.<br><br>" +
            "You can ask about:<br><br>" +
            "• Website Development<br>" +
            "• Software Development<br>" +
            "• Mobile Apps<br>" +
            "• SEO Services<br>" +
            "• Digital Marketing";

    }

    addBotMessage(reply);

}

/*==========================================
        USER MESSAGE
==========================================*/

function addUserMessage(text) {

    const div = document.createElement("div");

    div.className = "user-message";

    div.innerHTML = `

        <div class="message">

            ${text}

            <span class="time">

                ${getCurrentTime()}

            </span>

        </div>

    `;

    chatMessages.appendChild(div);

    scrollChat();

}

/*==========================================
        BOT MESSAGE
==========================================*/

function addBotMessage(text) {

    const div = document.createElement("div");

    div.className = "bot-message";

    div.innerHTML = `

        <img
            src="images/AIass.png"
            class="bot-avatar"
            alt="GLAUM Assistant">

        <div class="message">

            ${text}

            <span class="time">

                ${getCurrentTime()}

            </span>

        </div>

    `;

    chatMessages.appendChild(div);

    scrollChat();

}

/*==========================================
        AUTO SCROLL
==========================================*/

function scrollChat() {

    if (!chatMessages) return;

    chatMessages.scrollTop = chatMessages.scrollHeight;

}

/*==========================================
        CURRENT TIME
==========================================*/

function getCurrentTime() {

    const now = new Date();

    return now.toLocaleTimeString([], {

        hour: "2-digit",
        minute: "2-digit"

    });

}
/*==========================================
        GLAUM AI CHATBOT
        PART - 3
==========================================*/

/*==========================================
        CLEAR CHAT
==========================================*/

function clearChat() {

    if (!chatMessages) return;

    chatMessages.innerHTML = "";

    addBotMessage("👋 Hello! Welcome to <b>GLAUM Technologies</b>.");

    addBotMessage("I'm your AI Assistant.");

    addBotMessage("How can I help you today?");

}

/*==========================================
        RESET FORM
==========================================*/

function resetUserForm() {

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";

}

/*==========================================
        RESET CHAT
==========================================*/

window.resetChat = function () {

    initializeChat();

    userForm.style.display = "block";

    aiChat.style.display = "none";

    resetUserForm();

    clearChat();

};

/*==========================================
        RESTART CHAT
==========================================*/

window.restartChat = function () {

    resetChat();

    openChat();

};

/*==========================================
        AUTO FOCUS
==========================================*/

function focusInput() {

    if (!userInput) return;

    setTimeout(function () {

        userInput.focus();

    }, 200);

}

/*==========================================
        MESSAGE ANIMATION
==========================================*/

function animateMessage(element) {

    element.style.opacity = "0";

    element.style.transform = "translateY(20px)";

    setTimeout(function () {

        element.style.transition = ".35s";

        element.style.opacity = "1";

        element.style.transform = "translateY(0)";

    }, 10);

}

/*==========================================
        ESC KEY CLOSE
==========================================*/

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        closeChat();

    }

});

/*==========================================
        AUTO SCROLL OBSERVER
==========================================*/

const chatObserver = new MutationObserver(function () {

    scrollChat();

});

window.addEventListener("load", function () {

    initializeChat();

    if (chatMessages) {

        chatObserver.observe(chatMessages, {

            childList: true

        });

    }

});

/*==========================================
        WINDOW RESIZE
==========================================*/

window.addEventListener("resize", function () {

    scrollChat();

});

/*==========================================
        AUTO WELCOME
==========================================*/

window.addEventListener("load", function () {

    clearChat();

});

/*==========================================
        OPEN CHAT IMPROVEMENT
==========================================*/

const baseOpenChat = window.openChat;

window.openChat = function () {

    baseOpenChat();

    focusInput();

    scrollChat();

};

/*==========================================
        MESSAGE ANIMATION WRAPPER
==========================================*/

const originalUserMessage = addUserMessage;

addUserMessage = function (text) {

    originalUserMessage(text);

    animateMessage(chatMessages.lastElementChild);

};

const originalBotMessage = addBotMessage;

addBotMessage = function (text) {

    originalBotMessage(text);

    animateMessage(chatMessages.lastElementChild);

};

/*==========================================
        CHAT READY
==========================================*/

document.addEventListener("DOMContentLoaded", function () {

    initializeChat();

});

console.log("GLAUM AI Assistant Loaded Successfully");