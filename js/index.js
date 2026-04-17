

const form = document.getElementById("form");
const result = document.getElementById("result");
const error = document.getElementById("error");
const phoneticEl = document.getElementById("phonetic");    
const synonymsEl = document.getElementById("synonyms");     
const playAudioBtn = document.getElementById("playAudio");  

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const word = document.getElementById("word").value.trim(); 

  if (word === "") {
    error.textContent = "Please enter a word";
    return;
  }

  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Word not found");
      }
      return response.json();
    })
    .then(data => {
     
      error.textContent = "";
      
      const definition = data[0].meanings[0].definitions[0].definition;
      result.textContent = definition;
      
      const phonetic = data[0].phonetic || "No pronunciation available";
      phoneticEl.textContent = phonetic;
      
      if (synonymsEl) {
        const synonyms = data[0].meanings[0].definitions[0].synonyms || [];
        if (synonyms.length > 0) {
          synonymsEl.textContent = synonyms.slice(0, 5).join(", ");
        } else {
          synonymsEl.textContent = "No synonyms found";
        }
      }
      
      if (playAudioBtn) {
        const audioUrl = data[0].phonetics?.find(p => p.audio)?.audio;
        if (audioUrl) {
          playAudioBtn.disabled = false;
          playAudioBtn.onclick = () => {
            new Audio(audioUrl).play().catch(e => console.log("Audio error"));
          };
        } else {
          playAudioBtn.disabled = true;
          playAudioBtn.title = "No audio available";
        }
      }
    })
    .catch(() => {
      result.textContent = "";
      error.textContent = "Word not found. Please try another word.";
      phoneticEl.textContent = "";
      if (synonymsEl) synonymsEl.textContent = "";
    });
});