// HTML elementen ophalen
let button = document.getElementById("submitBtn");
let input = document.getElementById("search");
let results = document.getElementById("results");


// 🔹 FUNCTIE 1: data ophalen van OpenLibrary API
async function getData(zoekterm) {
    try {
        // fetch naar API (ZOEKEN OP TITEL!)
        let response = await fetch(`https://openlibrary.org/search.json?title=${zoekterm}`);

        // fout check
        if (!response.ok) {
            throw new Error("API fout");
        }

        // JSON maken
        let data = await response.json();

        return data.docs;

    } catch (error) {
        console.error(error);
        results.innerHTML = "<p>Fout bij ophalen data</p>";
    }
}


// 🔹 FUNCTIE 2: data tonen in de DOM
function showData(books) {

    // oude resultaten leegmaken
    results.innerHTML = "";

    // niets gevonden
    if (!books || books.length === 0) {
        results.innerHTML = "<p>Niets gevonden</p>";
        return;
    }

    // loop door resultaten
    books.forEach(book => {

        let div = document.createElement("div");

        // titel
        let title = document.createElement("h3");
        title.textContent = book.title || "Geen titel";

        // auteur
        let author = document.createElement("p");
        author.textContent = book.author_name 
            ? book.author_name[0] 
            : "Onbekende auteur";

        // jaar
        let year = document.createElement("p");
        year.textContent = book.first_publish_year || "Geen jaar";

        div.appendChild(title);
        div.appendChild(author);
        div.appendChild(year);

        results.appendChild(div);
    });
}


// 🔹 EVENT: knop klikken
button.addEventListener("click", async () => {

    let zoekterm = input.value.trim();

    // leeg veld
    if (zoekterm.length === 0) {
        results.innerHTML = "<p>Typ iets om te zoeken</p>";
        return;
    }

    // data ophalen
    let data = await getData(zoekterm);

    // tonen
    showData(data);
});


// 🔹 EXTRA: zoeken met enter
input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        button.click();
    }
});