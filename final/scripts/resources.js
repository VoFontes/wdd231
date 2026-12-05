// IMPORT DATA MODULE
import { fetchResources } from "./modules/data.js";

// SELECT HTML ELEMENTS
const resourcesContainer = document.querySelector("#resources-container");
const resourceSearch = document.querySelector("#resource-search");
const categoryFilter = document.querySelector("#category-filter");
const resourceCount = document.querySelector("#resource-count");

const resourceDialog = document.querySelector("#resource-dialog");
const modalTitle = document.querySelector("#modal-title");
const modalDetails = document.querySelector("#modal-details");
const closeModal = document.querySelector("#close-modal");

// STORE RESOURCES
let allResources = [];

// LOCAL STORAGE
const STORAGE_KEY = "developerHubFavorites";

// GET FAVORITES
  function readFavorites() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

// TOGGLE FAVORITES
function toggleFavorite(resourceId) {

    let favorites = readFavorites();

    if (favorites.includes(resourceId)) {
        favorites = favorites.filter(id => id !== resourceId);
    } else {
        favorites.push(resourceId);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));

    displayResources(allResources);
}

// LOAD RESOURCES
async function loadResources() {

    try {

        allResources = await fetchResources();

        displayResources(allResources);

    } catch (error) {

        console.error("Error loading resources:", error);

        resourcesContainer.innerHTML = `
            <p class="error-message">
                Sorry, resources could not be loaded.
                Please try again later.
            </p>
        `;

        resourceCount.textContent = "Unable to load resources.";

    }

}

// DISPLAY RESOURCE CARDS
function displayResources(resources) {

    resourcesContainer.innerHTML = "";

    resourceCount.textContent =
        `Showing ${resources.length} resources`;

    if (resources.length === 0) {

        resourcesContainer.innerHTML = `
            <p class="no-results">
                No resources found. Try another search.
            </p>
        `;

        return;

    }

    resources.forEach(resource => {

        const card = document.createElement("article");

        card.classList.add("resource-card");

        const isFavorite = readFavorites().includes(resource.id);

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

                    <button
                        class="details-button"
                        data-id="${resource.id}">
                        View Details
                    </button>

                    <a
                        href="${resource.url}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="resource-link">
                        Visit Website
                    </a>

                    <button
                        class="favorite-button"
                        data-id="${resource.id}">
                        ${isFavorite ? "♥ Remove Favorite" : "♡ Add to Favorites"}
                    </button>

                </div>

            </div>
        `;

        resourcesContainer.appendChild(card);

    });

}

// SEARCH AND FILTER RESOURCES
function filterResources() {

    const searchValue = resourceSearch.value.toLowerCase();

    const selectedCategory = categoryFilter.value;

    const filteredResources = allResources.filter(resource => {

        const matchesSearch =
            resource.name.toLowerCase().includes(searchValue) ||
            resource.description.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            resource.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayResources(filteredResources);

}

// OPEN RESOURCE MODAL
function openResourceModal(resourceId) {

    const resource = allResources.find(item =>
        item.id === Number(resourceId)
    );

    if (!resource) {
        return;
    }

    modalTitle.textContent = resource.name;

    modalDetails.innerHTML = `
        <p><strong>Category:</strong> ${resource.category}</p>

        <p><strong>Description:</strong> ${resource.description}</p>

        <p><strong>Recommended Level:</strong> ${resource.level}</p>

        <a
            href="${resource.url}"
            target="_blank"
            rel="noopener noreferrer"
            class="primary-button">
            Visit Resource
        </a>
    `;

    resourceDialog.showModal();

}

// EVENT LISTENERS

resourceSearch.addEventListener("input", filterResources);

categoryFilter.addEventListener("change", filterResources);

resourcesContainer.addEventListener("click", event => {

    const detailsButton = event.target.closest(".details-button");

    const favoriteButton = event.target.closest(".favorite-button");

    if (detailsButton) {

        openResourceModal(detailsButton.dataset.id);

    }

    if (favoriteButton) {

        toggleFavorite(Number(favoriteButton.dataset.id));

    }

});

// CLOSE MODAL
closeModal.addEventListener("click", () => {

    resourceDialog.close();

});

// CLOSE MODAL WHEN CLICKING OUTSIDE
resourceDialog.addEventListener("click", event => {

    if (event.target === resourceDialog) {

        resourceDialog.close();

    }

});

// INITIALIZE PAGE
loadResources();