// Mock data for frontend restaurants on Home Page
const restaurants = [
    {
        id: 1,
        name: "Spice Symphony",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
        tags: "Indian • Curry • Tandoori",
        rating: "4.8",
        time: "30-40 min"
    },
    {
        id: 2,
        name: "Neon Burger Bar",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
        tags: "American • Burgers • Fast Food",
        rating: "4.5",
        time: "15-25 min"
    },
    {
        id: 3,
        name: "Sushi Zen",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80",
        tags: "Japanese • Sushi • Asian",
        rating: "4.9",
        time: "40-50 min"
    },
    {
        id: 4,
        name: "Pizza Paradiso",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
        tags: "Italian • Pizza • Pasta",
        rating: "4.6",
        time: "25-35 min"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // Auth logic for navbar
    const user = JSON.parse(localStorage.getItem('user'));
    const loginBtn = document.querySelector('.login-btn');
    if (user && loginBtn) {
        loginBtn.innerText = 'Logout';
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('user');
            window.location.href = 'signin.html';
        });
    }
    
    // "Find Food" and other links protection
    const findFoodBtn = document.querySelector('.hero .primary-btn');
    if (findFoodBtn) {
        findFoodBtn.addEventListener('click', () => {
            if (!user) {
                window.location.href = 'signup.html';
            } else {
                window.location.href = 'menu.html';
            }
        });
    }

    // 1. Initialize Cart Badge
    const badge = document.getElementById('cart-badge');
    function updateCartBadge() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if(badge) {
            badge.innerText = totalItems;
        }
    }
    updateCartBadge();

    // 2. Render Popular Restaurants if grid exists (index.html)
    const grid = document.getElementById('restaurant-grid');
    if(grid) {
        restaurants.forEach(restaurant => {
            const card = document.createElement('div');
            card.className = 'restaurant-card';
            card.innerHTML = `
                <img src="${restaurant.image}" alt="${restaurant.name}" class="card-img">
                <div class="card-content">
                    <h3 class="card-title">${restaurant.name}</h3>
                    <p class="card-tags">${restaurant.tags}</p>
                    <div class="card-footer">
                        <span class="rating"><i class="fa-solid fa-star"></i> ${restaurant.rating}</span>
                        <span class="delivery-time"><i class="fa-regular fa-clock"></i> ${restaurant.time}</span>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }
});
