let currentSuggestion = "";

const suggestions = {
    Happy: "Try making a cheerful playlist or write down three things you enjoy!",
    Bored: "Try a 10-minute drawing challenge or learn something new.",
    Relaxed: "Take a little time to journal or enjoy a peaceful break.",
    Focused: "Try completing one small coding task or learning challenge.",
    Energetic: "Try a fun dance break or organise your study space!"
};

function showMood(mood) {
    currentSuggestion = suggestions[mood];

    document.getElementById("suggestion").innerHTML =
        "<h3>" + mood + " Mood</h3><p>" + currentSuggestion + "</p>";
}

function saveFavourite() {
    if (currentSuggestion === "") {
        alert("Please choose a mood first!");
        return;
    }

    let favourites = JSON.parse(localStorage.getItem("moodFavourites")) || [];

    if (!favourites.includes(currentSuggestion)) {
        favourites.push(currentSuggestion);
        localStorage.setItem("moodFavourites", JSON.stringify(favourites));
    }

    displayFavourites();
}

function displayFavourites() {
    let favourites = JSON.parse(localStorage.getItem("moodFavourites")) || [];

    let list = document.getElementById("favourites");
    list.innerHTML = "";

    favourites.forEach(function(item) {
        let li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });
}

displayFavourites();