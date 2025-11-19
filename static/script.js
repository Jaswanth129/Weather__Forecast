// Initialize Firebase (make sure your firebase-config.js has your config)
const db = firebase.firestore();

// Function to save a city to favorites in Firebase
function saveFavorite(city) {
    if (!city) return; // Don't save empty values
    db.collection("favorites").add({
        city: city,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    })
        .then(() => {
            console.log("City saved to favorites.");
            loadFavorites();
        })
        .catch(error => console.error("Error saving city:", error));
}

// Function to load favorite cities from Firebase
function loadFavorites() {
    const list = document.getElementById("favoritesList");
    list.innerHTML = ""; // Clear current list

    db.collection("favorites")
        .orderBy("timestamp", "desc")
        .limit(5)
        .get()
        .then(snapshot => {
            snapshot.forEach(doc => {
                const li = document.createElement("li");
                li.textContent = doc.data().city;
                list.appendChild(li);
            });
        })
        .catch(error => console.error("Error loading favorites:", error));
}


document.querySelector("form").addEventListener("submit", function (event) {
    const cityInput = document.querySelector("input[name='city']");
    if (cityInput.value) {
        saveFavorite(cityInput.value);
    }
});


window.onload = loadFavorites;
