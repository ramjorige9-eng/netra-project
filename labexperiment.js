const loadBtn = document.getElementById("load-btn");
const restaurantList = document.getElementById("restaurant-list");
const statusMessage = document.getElementById("status-message");

async function loadRestaurants() {
  statusMessage.textContent = "Loading restaurants...";
  statusMessage.classList.remove("error");
  restaurantList.innerHTML = "";

  try {
    const response = await fetch("restaurants.json");

    // fetch() only rejects on network failure, so check response.ok for HTTP errors (e.g., 404)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const restaurants = await response.json();

    if (!Array.isArray(restaurants) || restaurants.length === 0) {
      statusMessage.textContent = "No restaurants available.";
      return;
    }

    // Dynamically create and append DOM elements for each restaurant
    restaurants.forEach((restaurant) => {
      const card = document.createElement("article");
      card.className = "restaurant-card";

      const name = document.createElement("h3");
      name.textContent = restaurant.name;

      const category = document.createElement("p");
      category.innerHTML = `<strong>Category:</strong> ${restaurant.category}`;

      const location = document.createElement("p");
      location.innerHTML = `<strong>Location:</strong> ${restaurant.location}`;

      card.append(name, category, location);
      restaurantList.appendChild(card);
    });

    statusMessage.textContent = `Showing ${restaurants.length} available restaurants.`;
  } catch (error) {
    console.error("Failed to fetch restaurant data:", error);
    statusMessage.textContent = `Error loading restaurants: ${error.message}`;
    statusMessage.classList.add("error");
  }
}

loadBtn.addEventListener("click", loadRestaurants);