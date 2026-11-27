// 1. DATA: an array (a list) that stores our facts
const facts = [
  "Honey never spoils.",
  "Octopuses have three hearts.",
  "Bananas are berries, but strawberries are not.",
  "A day on Venus is longer than a year on Venus."
];

// 2. GRAB elements from the HTML so JavaScript can control them
const factList = document.getElementById("fact-list");
const factCount = document.getElementById("fact-count");
const randomBtn = document.getElementById("random-btn");
const randomFact = document.getElementById("random-fact");
const addForm = document.getElementById("add-form");
const factInput = document.getElementById("fact-input");

// 3. FUNCTION: show every fact in the list
function showFacts() {
  factList.innerHTML = ""; // clear the old list first

  for (let i = 0; i < facts.length; i++) {
    const li = document.createElement("li"); // make a new <li>
    li.textContent = facts[i];               // put the fact inside it
    factList.appendChild(li);                // add it to the <ul>
  }

  factCount.textContent = facts.length;      // update the number
}

// 4. FUNCTION: get a random fact from the API (with our list as backup)
async function showRandomFact() {
  randomFact.textContent = "Loading...";

  try {
    const response = await fetch("https://uselessfacts.jsph.pl/api/v2/facts/random");
    const data = await response.json();
    randomFact.textContent = data.text;      // show the fact from the API
  } catch (error) {
    // If the API is down or there's no internet, use our own list
    const index = Math.floor(Math.random() * facts.length);
    randomFact.textContent = facts[index];
  }
}

// 5. EVENTS: run the functions when the user does something
randomBtn.addEventListener("click", showRandomFact);

addForm.addEventListener("submit", function (event) {
  event.preventDefault();                    // stop the page from reloading

  const newFact = factInput.value.trim();    // read the text, remove extra spaces
  if (newFact === "") {
    return;                                  // do nothing if it's empty
  }

  facts.push(newFact);                       // add to the array
  factInput.value = "";                      // clear the input box
  showFacts();                               // redraw the list
});

// 6. START: show the facts when the page first loads
showFacts();
