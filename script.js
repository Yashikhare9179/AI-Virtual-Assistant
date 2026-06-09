let btn = document.querySelector("#btn");
let content = document.querySelector("#content");
let voice = document.querySelector("#voice");

function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.volume = 1;
    text_speak.lang = "en-IN";

    window.speechSynthesis.speak(text_speak);
}

function wishMe() {
    let day = new Date();
    let hours = day.getHours();
    if (hours >= 0 && hours < 12) {
        speak("Good Morning");
    }
    else if (hours >= 12 && hours < 16) {
        speak("Good Afternoon");
    }
    else {
        speak("Good Evening");
    }
}
window.addEventListener('load', () => {
    wishMe();
});

let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new speechRecognition();

recognition.onresult = (event) => {
    let currentIndex = event.resultIndex;
    let transcript = event.results[currentIndex][0].transcript;
    content.innerText = transcript;
    takeCommand(transcript.toLowerCase());
    console.log(event);
};

btn.addEventListener("click", () => {
    recognition.start();
    btn.style.display = "none";
    voice.style.display = "block";
});

function takeCommand(message) {
    btn.style.display = "flex";
    voice.style.display = "none";
    message = message.toLowerCase();

    if (message.includes("hello") || message.includes("hey")) {
        speak("hello, what can I help you?");
    }
    else if (message.includes("who are you") || message.includes("hu r u")) {
    speak("I am a virtual assistant, created by Yashi Akanksha Yuvanshi and Ragini.");
    }
    else if (
        message.includes("open youtube") ||
        message.includes("youtube") ||
        message.includes("open you tube")
    ) {
        speak("Opening YouTube...");
        window.open("https://youtube.com/", "_blank");
    }
    else if (message.includes("open google")) {
        speak("Opening Google...");
        window.open("https://www.google.com", "_blank");
    }
    else if (message.includes("google")) {
        speak("Opening Google...");
        window.open("https://www.google.com", "_blank");
    }
    else if (message.includes("time")) {
        let time = new Date().toLocaleString(undefined, { hour: "numeric", minute: "numeric" });
        speak("Current time is " + time);
    }
    else if (message.includes("open calculator") || message.includes("calculator")) {
        speak("Opening calculator...");
        window.open("https://www.google.com/search?q=calculator", "_blank");
    }
    else if (message.includes("open whatsapp") || message.includes("whatsapp")) {
        speak("Opening WhatsApp...");
        window.open("https://web.whatsapp.com/", "_blank");
    }
    else if (message.includes("open facebook") || message.includes("facebook")) {
        speak("Opening Facebook...");
        window.open("https://www.facebook.com", "_blank");
    }
    else if (message.includes("date")) {
        let date = new Date().toLocaleString(undefined, { day: "numeric", month: "short" });
        speak("Today's date is " + date);
    }
    else {
        let searchText = message.replace("shipra", "").replace("shifra", "");
        let finalText = "This is what I found on the internet regarding " + searchText;
        speak(finalText);
        window.open(`https://www.bing.com/search?q=${searchText}`, "_blank");
    }
}
