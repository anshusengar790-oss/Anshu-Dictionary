const dictionary = {
  apple: "A juicy red fruit.",
  banana: "A long, curved fruit.",
  cat: "A small, furry animal.",
  dog: "A loyal, four-legged animal.",
  computer: "An electronic device",
  training: "technical knowledge of industry",
  javascript: "A programming language",
  html: "A markup language",
  css: "A styling language",
};

const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const definitionDiv = document.getElementById("definition");

searchBtn.addEventListener("click", async () => {
  const word = searchInput.value.trim().toLowerCase();

  if (word === "") {
    definitionDiv.innerHTML = `<p>Please enter a word.</p>`;
    return;
  }

  if (word in dictionary) {
    definitionDiv.innerHTML = `<p>${dictionary[word]}</p>`;
  } else {
    try {
      definitionDiv.innerHTML = `<p>Searching...</p>`;

      const response = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`,
      );

      if (!response.ok) {
        throw new Error("Word not found");
      }

      const data = await response.json();

      const meaning = data[0].meanings[0].definitions[0].definition;

      definitionDiv.innerHTML = `<p>${meaning}</p>`;
    } catch (error) {
      definitionDiv.innerHTML = `<p>Word not found.</p>`;
    }
  }
});
