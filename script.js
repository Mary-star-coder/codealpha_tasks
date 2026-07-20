const inputText = document.getElementById("inputText");

const outputText = document.getElementById("outputText");

const sourceLanguage =
    document.getElementById("sourceLanguage");

const targetLanguage =
    document.getElementById("targetLanguage");

const translateBtn =
    document.getElementById("translateBtn");

const copyBtn =
    document.getElementById("copyBtn");

const speakBtn =
    document.getElementById("speakBtn");

const swapBtn =
    document.getElementById("swapBtn");

const status =
    document.getElementById("status");


// Translation Function

translateBtn.addEventListener("click", async () => {

    const text = inputText.value.trim();

    const source = sourceLanguage.value;

    const target = targetLanguage.value;


    if (text === "") {

        alert("Please enter some text to translate.");

        return;

    }


    if (source === target) {

        outputText.value = text;

        return;

    }


    status.textContent = "Translating...";

    translateBtn.disabled = true;


    try {

        const url =
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;


        const response = await fetch(url);


        const data = await response.json();


        if (data.responseData) {

            outputText.value =
                data.responseData.translatedText;

            status.textContent =
                "Translation completed successfully.";

        }

    }

    catch (error) {

        console.error(error);

        status.textContent =
            "Translation failed. Please try again.";

    }

    finally {

        translateBtn.disabled = false;

    }

});


// Copy Button

copyBtn.addEventListener("click", () => {

    const text = outputText.value;

    if (text === "") {

        alert("There is no translation to copy.");

        return;

    }

    navigator.clipboard.writeText(text);

    alert("Translation copied!");

});


// Text-to-Speech

speakBtn.addEventListener("click", () => {

    const text = outputText.value;

    if (text === "") {

        alert("There is no translation to speak.");

        return;

    }

    const speech =
        new SpeechSynthesisUtterance(text);

    speech.lang =
        targetLanguage.value;

    window.speechSynthesis.speak(speech);

});


// Swap Languages

swapBtn.addEventListener("click", () => {

    const sourceValue =
        sourceLanguage.value;

    sourceLanguage.value =
        targetLanguage.value;

    targetLanguage.value =
        sourceValue;


    const inputValue =
        inputText.value;

    inputText.value =
        outputText.value;

    outputText.value =
        inputValue;

});