// IMPORT DATA MODULE
import { fetchResources } from "./modules/data.js";

// SELECT HTML ELEMENTS
const favoritesContainer = document.querySelector("#favorites-container");
const favoritesCount = document.querySelector("#favorites-count");

// LOCAL STORAGE KEY
const STORAGE_KEY = "developerHubFavorites";

// GET SAVED FAVORITES
function getFavorites() {

    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

}

// DISPLAY FAVORITES
async function displayFavorites() {

    try {

        const resources = await fetchResources();

        const favoriteIds = getFavorites();

        const favoriteResources = resources.filter(resource =>
            favoriteIds.includes(resource.id)
        );

        favoritesContainer.innerHTML = "";

        favoritesCount.textContent =
            `You have ${favoriteResources.length} favorite resources`;

        if (favoriteResources.length === 0) {

            favoritesContainer.innerHTML = `
                <p class="no-results">
                    You haven't saved any favorites yet.
                    Explore resources and add your favorites!
                </p>
            `;

            return;

        }

        favoriteResources.forEach(resource => {

            const card = document.createElement("article");

            card.classList.add("resource-card");

            card.innerHTML = `
                <div class="resource-card-content">

                    <span class="resource-category">
                        ${resource.category}
                    </span>

                    <h3>${resource.name}</h3>

                    <p>${resource.description}</p>

                    <p class="resource-level">
                        <strong>Level:</strong> ${resource.level}
                    </p>

                    <div class="resource-actions">

                        <a
                            href="${resource.url}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="resource-link">
                            Visit Website
                        </a>

                        <button
                            class="remove-favorite"
                            data-id="${resource.id}">
                            Remove Favorite
                        </button>

                    </div>

                </div>
            `;

            favoritesContainer.appendChild(card);

        });

    } catch (error) {

        console.error("Error loading favorites:", error);

        favoritesContainer.innerHTML = `
            <p class="error-message">
                Unable to load your favorite resources.
            </p>
        `;

    }

}

// REMOVE FAVORITE
favoritesContainer.addEventListener("click", event => {

    const removeButton = event.target.closest(".remove-favorite");

    if (!removeButton) {
        return;
    }

    const resourceId = Number(removeButton.dataset.id);

    const updatedFavorites = getFavorites().filter(id =>
        id !== resourceId
    );

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedFavorites)
    );

    displayFavorites();

});

// INITIALIZE PAGE
displayFavorites();