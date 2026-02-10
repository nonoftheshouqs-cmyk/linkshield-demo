const button = document.querySelector("button");
const resultText = document.querySelector(".result-status span:last-child");
const resultMessage = document.querySelector(".result-message");
const resultBox = document.querySelector(".result-box");

button.addEventListener("click", () => {

    const urlInput = document.getElementById("url").value;

    if (!urlInput) {
        resultText.textContent = "Please enter a URL";
        resultMessage.textContent = "Enter a link first.";
        return;
    }

    resultText.textContent = "Checking...";
    resultMessage.textContent = "Analyzing the link...";

    // مؤقت (لين نربط الموديل)
    setTimeout(() => {
        resultText.textContent = "✅ Safe";
        resultMessage.textContent = "This link appears safe.";
    }, 1500);
});