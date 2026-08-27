// Detailed Menu Mock Data
const menuItems = [
    // Breakfast
    { id: 101, name: "Masala Dosa", category: "Breakfast", type: "veg", price: "80", image: "https://foodish-api.com/images/dosa/dosa1.jpg", desc: "Crispy rice crepe with potato filling." },
    { id: 102, name: "Idli Sambar", category: "Breakfast", type: "veg", price: "60", image: "https://foodish-api.com/images/idly/idly1.jpg", desc: "Soft steamed rice cakes with lentil soup." },
    { id: 103, name: "Egg Continental", category: "Breakfast", type: "non-veg", price: "150", image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=80", desc: "Sunny side up eggs with toast and sausages." },
    { id: 104, name: "Pancakes", category: "Breakfast", type: "veg", price: "120", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80", desc: "Fluffy pancakes with maple syrup." },
    { id: 105, name: "Chicken Sausage Omelette", category: "Breakfast", type: "non-veg", price: "130", image: "images/omelette.png", desc: "3-egg omelette loaded with chicken sausages." },
    
    // Lunch
    { id: 201, name: "Chicken Biryani", category: "Lunch", type: "non-veg", price: "250", image: "https://foodish-api.com/images/biryani/biryani1.jpg", desc: "Aromatic basmati rice cooked with spiced chicken." },
    { id: 202, name: "Mutton Biryani", category: "Lunch", type: "non-veg", price: "320", image: "https://foodish-api.com/images/biryani/biryani2.jpg", desc: "Rich dum biryani with tender mutton." },
    { id: 203, name: "Paneer Butter Masala", category: "Lunch", type: "veg", price: "200", image: "images/paneer.png", desc: "Rich cottage cheese curry with butter naan." },
    { id: 204, name: "Dal Makhani & Rice", category: "Lunch", type: "veg", price: "180", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80", desc: "Creamy black lentils served with jeera rice." },
    { id: 205, name: "Grilled Salmon", category: "Lunch", type: "non-veg", price: "450", image: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?auto=format&fit=crop&w=800&q=80", desc: "Fresh salmon steak with asparagus." },
    
    // Dinner
    { id: 301, name: "Butter Chicken", category: "Dinner", type: "non-veg", price: "280", image: "https://foodish-api.com/images/butter-chicken/butter-chicken1.jpg", desc: "Classic creamy tomato curry with roasted chicken." },
    { id: 302, name: "Mutton Rogan Josh", category: "Dinner", type: "non-veg", price: "350", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80", desc: "Tender lamb cooked in Kashmiri spices." },
    { id: 303, name: "Veg Hakka Noodles", category: "Dinner", type: "veg", price: "180", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80", desc: "Stir-fried noodles with fresh vegetables." },
    { id: 304, name: "Margherita Pizza", category: "Dinner", type: "veg", price: "220", image: "https://foodish-api.com/images/pizza/pizza1.jpg", desc: "Classic tomato and mozzarella cheese pizza." },
    { id: 305, name: "Pepperoni Pizza", category: "Dinner", type: "non-veg", price: "290", image: "https://foodish-api.com/images/pizza/pizza2.jpg", desc: "Thin crust pizza topped with spicy pepperoni." },
    
    // Snacks
    { id: 401, name: "Samosa Chaat", category: "Snacks", type: "veg", price: "60", image: "https://foodish-api.com/images/samosa/samosa1.jpg", desc: "Crushed samosas topped with yogurt and chutneys." },
    { id: 402, name: "Pani Puri", category: "Snacks", type: "veg", price: "40", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80", desc: "Crispy puris with spicy mint water." },
    { id: 403, name: "Chicken Wings", category: "Snacks", type: "non-veg", price: "190", image: "images/wings.png", desc: "Spicy and crispy BBQ chicken wings." },
    { id: 404, name: "Fish Tikka", category: "Snacks", type: "non-veg", price: "240", image: "images/fish_tikka.png", desc: "Tandoori grilled fish chunks." },
    { id: 405, name: "French Fries", category: "Snacks", type: "veg", price: "90", image: "images/fries.png", desc: "Golden crinkle-cut potato fries." },
    
    // Juices
    { id: 501, name: "Fresh Orange Juice", category: "Juices", type: "veg", price: "90", image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80", desc: "Freshly squeezed oranges." },
    { id: 502, name: "Watermelon Breeze", category: "Juices", type: "veg", price: "100", image: "https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?auto=format&fit=crop&w=800&q=80", desc: "Chilled watermelon juice with mint." },
    { id: 503, name: "Mango Shake", category: "Juices", type: "veg", price: "120", image: "images/mango.png", desc: "Thick and creamy alphonso mango milkshake." },
    { id: 504, name: "Lemon Iced Tea", category: "Juices", type: "veg", price: "80", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80", desc: "Refreshing iced tea with lemon slices." }
];

document.addEventListener('DOMContentLoaded', () => {
    // Auth Guard
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
        window.location.href = 'signup.html';
        return;
    }

    // Logout handler
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn) {
        loginBtn.innerText = 'Logout';
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('user');
            window.location.href = 'signin.html';
        });
    }

    const grid = document.getElementById('menu-grid');
    const catButtons = document.querySelectorAll('.cat-btn');
    const vegToggle = document.getElementById('veg-toggle');
    
    let currentCategory = 'all';
    let vegOnly = false;
    const badge = document.getElementById('cart-badge');

    function updateCartBadge() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if(badge) {
            badge.innerText = totalItems;
            badge.style.transform = 'scale(1.5)';
            setTimeout(() => badge.style.transform = 'scale(1)', 200);
        }
    }

    function renderMenu() {
        grid.innerHTML = '';
        
        const filteredMenu = menuItems.filter(item => {
            const catMatch = currentCategory === 'all' || item.category.toLowerCase() === currentCategory.toLowerCase();
            const dietMatch = !vegOnly || item.type === 'veg';
            return catMatch && dietMatch;
        });

        if (filteredMenu.length === 0) {
            grid.innerHTML = '<p style="text-align:center; grid-column: 1/-1; font-size: 1.2rem; color: var(--text-muted);">No items found for this selection.</p>';
            return;
        }

        filteredMenu.forEach(item => {
            const card = document.createElement('div');
            card.className = 'restaurant-card';
            
            const dietIconClass = item.type === 'veg' ? 'veg' : 'non-veg';
            
            card.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="card-img">
                <div class="card-content">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                        <h3 class="card-title">${item.name}</h3>
                        <span class="food-type-icon ${dietIconClass}"></span>
                    </div>
                    <p class="card-tags">${item.desc}</p>
                    <div class="price-row">
                        <span class="price">₹${item.price}</span>
                        <button class="add-to-cart-btn" onclick="addToCart(${item.id})"><i class="fa-solid fa-plus"></i> Add</button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // Category Filter Logic
    catButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            catButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentCategory = e.target.getAttribute('data-cat');
            renderMenu();
        });
    });

    // Veg Toggle Logic
    vegToggle.addEventListener('change', (e) => {
        vegOnly = e.target.checked;
        renderMenu();
    });

    // Initial Render
    renderMenu();
    updateCartBadge();

    // Global Add to Cart function
    window.addToCart = function(itemId) {
        const item = menuItems.find(i => i.id === itemId);
        if(item) {
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            const existing = cart.find(i => i.id === itemId);
            if(existing) {
                existing.quantity += 1;
            } else {
                cart.push({...item, quantity: 1});
            }
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartBadge();
        }
    };
});
