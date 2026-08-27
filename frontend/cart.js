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

    const cartContent = document.getElementById('cart-content');
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    function renderCart() {
        if (cart.length === 0) {
            cartContent.innerHTML = `
                <div class="empty-cart">
                    <i class="fa-solid fa-basket-shopping"></i>
                    <h2>Your cart is empty</h2>
                    <p style="margin-top: 1rem;"><a href="menu.html" class="primary-btn" style="text-decoration:none; display:inline-block;">Browse Menu</a></p>
                </div>
            `;
            return;
        }

        let html = '<div class="cart-items">';
        let subtotal = 0;

        cart.forEach(item => {
            const itemTotal = parseInt(item.price) * item.quantity;
            subtotal += itemTotal;
            html += `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="item-details">
                        <h3>${item.name}</h3>
                        <p>₹${item.price} / item</p>
                    </div>
                    <div class="item-quantity">
                        <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                    </div>
                    <div class="item-price">₹${itemTotal}</div>
                </div>
            `;
        });

        html += '</div>';

        const taxes = Math.round(subtotal * 0.05); // 5% tax
        const delivery = 40;
        const total = subtotal + taxes + delivery;

        html += `
            <div class="delivery-address-section" style="margin-bottom: 2rem; background: var(--dark-bg); padding: 1.5rem; border-radius: 15px; border: 1px solid var(--glass-border);">
                <h3 style="margin-bottom: 1rem;"><i class="fa-solid fa-location-dot" style="color: var(--primary-color);"></i> Delivery Address</h3>
                <div style="display: flex; gap: 1rem;">
                    <input type="text" id="delivery-address" list="address-suggestions" placeholder="Start typing your area or landmark..." style="flex: 1; padding: 1rem; background: var(--darker-bg); border: 1px solid var(--glass-border); border-radius: 10px; color: var(--text-light); font-size: 1rem; outline: none; transition: border-color 0.3s;" required>
                    <button id="gps-btn" style="background: var(--primary-color); border: none; color: white; padding: 0 1.5rem; border-radius: 10px; cursor: pointer; font-weight: bold; transition: all 0.3s;" onclick="getGPSLocation()" title="Use GPS Location"><i class="fa-solid fa-location-crosshairs"></i> GPS</button>
                </div>
                <datalist id="address-suggestions">
                    <option value="Ameerpet, Hyderabad"></option>
                    <option value="Banjara Hills, Hyderabad"></option>
                    <option value="Hitech City, Hyderabad"></option>
                    <option value="Kondapur, Hyderabad"></option>
                    <option value="Madhapur, Hyderabad"></option>
                    <option value="Gachibowli, Hyderabad"></option>
                    <option value="Kukatpally, Hyderabad"></option>
                    <option value="Jubilee Hills, Hyderabad"></option>
                    <option value="Secunderabad, Hyderabad"></option>
                </datalist>
            </div>

            <div class="payment-section" style="margin-bottom: 2rem; background: var(--dark-bg); padding: 1.5rem; border-radius: 15px; border: 1px solid var(--glass-border);">
                <h3 style="margin-bottom: 1rem;"><i class="fa-solid fa-credit-card" style="color: var(--primary-color);"></i> Payment Method</h3>
                <div style="display: flex; flex-direction: column; gap: 1rem;">
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                        <input type="radio" name="payment-method" value="Google Pay" style="accent-color: var(--primary-color);"> Google Pay <i class="fa-brands fa-google-pay" style="font-size: 1.5rem; margin-left: auto;"></i>
                    </label>
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                        <input type="radio" name="payment-method" value="PhonePe" style="accent-color: var(--primary-color);"> PhonePe
                    </label>
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                        <input type="radio" name="payment-method" value="Credit/Debit Card" style="accent-color: var(--primary-color);"> Credit/Debit Card <i class="fa-regular fa-credit-card" style="margin-left: auto;"></i>
                    </label>
                    <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                        <input type="radio" name="payment-method" value="Cash on Delivery" checked style="accent-color: var(--primary-color);"> Cash on Delivery <i class="fa-solid fa-money-bill-wave" style="margin-left: auto;"></i>
                    </label>
                </div>
            </div>

            <div class="cart-summary">
                <div class="summary-row"><span>Subtotal:</span> <span>₹${subtotal}</span></div>
                <div class="summary-row"><span>Taxes (5%):</span> <span>₹${taxes}</span></div>
                <div class="summary-row"><span>Delivery Fee:</span> <span>₹${delivery}</span></div>
                <div class="summary-row summary-total"><span>Total:</span> <span>₹${total}</span></div>
                <button class="place-order-btn" onclick="placeOrder()"><i class="fa-solid fa-check"></i> Place Order</button>
            </div>
        `;

        cartContent.innerHTML = html;
        
        // Add focus effect to address input
        const addrInput = document.getElementById('delivery-address');
        if(addrInput) {
            addrInput.addEventListener('focus', () => addrInput.style.borderColor = 'var(--primary-color)');
            addrInput.addEventListener('blur', () => addrInput.style.borderColor = 'var(--glass-border)');
        }
    }

    window.updateQty = function(id, change) {
        const itemIndex = cart.findIndex(i => i.id === id);
        if (itemIndex > -1) {
            cart[itemIndex].quantity += change;
            if (cart[itemIndex].quantity <= 0) {
                cart.splice(itemIndex, 1); // remove if 0
            }
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
        }
    };

    window.getGPSLocation = function() {
        const addrInput = document.getElementById('delivery-address');
        const gpsBtn = document.getElementById('gps-btn');
        
        if (navigator.geolocation) {
            gpsBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;
                    try {
                        const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
                        const data = await response.json();
                        if (data && data.display_name) {
                            addrInput.value = data.display_name;
                        } else {
                            addrInput.value = `GPS Location: ${lat.toFixed(4)}, ${lon.toFixed(4)}`;
                        }
                    } catch (error) {
                        addrInput.value = `GPS Location: ${lat.toFixed(4)}, ${lon.toFixed(4)}`;
                    }
                    gpsBtn.innerHTML = '<i class="fa-solid fa-location-crosshairs"></i> GPS';
                },
                (error) => {
                    alert('Unable to retrieve your location.');
                    gpsBtn.innerHTML = '<i class="fa-solid fa-location-crosshairs"></i> GPS';
                }
            );
        } else {
            alert('Geolocation is not supported by your browser.');
        }
    };

    window.placeOrder = function() {
        const addressInput = document.getElementById('delivery-address');
        if (!addressInput || addressInput.value.trim() === '') {
            alert('Please enter your delivery address before placing the order.');
            addressInput.focus();
            return;
        }

        const paymentMethodRadios = document.getElementsByName('payment-method');
        let selectedPaymentMethod = 'Cash on Delivery';
        if (paymentMethodRadios && paymentMethodRadios.length > 0) {
            for (const radio of paymentMethodRadios) {
                if (radio.checked) {
                    selectedPaymentMethod = radio.value;
                    break;
                }
            }
        }

        const address = addressInput.value;
        const subtotal = cart.reduce((sum, item) => sum + (parseInt(item.price) * item.quantity), 0);
        const taxes = Math.round(subtotal * 0.05);
        const delivery = 40;
        const total = subtotal + taxes + delivery;

        const newOrder = {
            id: Math.floor(Math.random() * 900000) + 100000, // 6 digit random order ID
            date: new Date().toISOString(),
            address: address,
            paymentMethod: selectedPaymentMethod,
            items: [...cart],
            total: total
        };

        let orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];
        orderHistory.push(newOrder);
        localStorage.setItem('orderHistory', JSON.stringify(orderHistory));

        // Clear cart
        localStorage.removeItem('cart');
        cart = []; // Empty the in-memory array so logic holds
        
        cartContent.innerHTML = `
            <div class="empty-cart" style="max-width: 600px; margin: 0 auto; background: var(--dark-bg); padding: 3rem 2rem; border-radius: 15px; border: 1px solid var(--glass-border);">
                <i class="fa-solid fa-circle-check" style="color: #2ecc71; font-size: 3.5rem; margin-bottom: 1rem;"></i>
                <h2 style="color: white; margin-bottom: 0.5rem;">Order Placed Successfully!</h2>
                <p style="color: var(--text-muted);">Delivering to: <strong>${address}</strong></p>
                
                <hr style="border-color: var(--glass-border); margin: 2rem 0; opacity: 0.5;">
                
                <h3 style="color: white; margin-bottom: 1rem;">How was your experience?</h3>
                
                <div class="star-rating" id="star-rating" style="font-size: 2.5rem; color: #444; margin-bottom: 1.5rem; cursor: pointer; display: flex; justify-content: center; gap: 15px; transition: color 0.2s;">
                    <i class="fa-solid fa-star" data-value="1"></i>
                    <i class="fa-solid fa-star" data-value="2"></i>
                    <i class="fa-solid fa-star" data-value="3"></i>
                    <i class="fa-solid fa-star" data-value="4"></i>
                    <i class="fa-solid fa-star" data-value="5"></i>
                </div>
                
                <textarea id="review-comment" placeholder="Leave a comment (optional)..." style="width: 100%; height: 100px; padding: 1rem; background: var(--darker-bg); border: 1px solid var(--glass-border); border-radius: 10px; color: white; resize: none; margin-bottom: 1.5rem; outline: none; font-family: inherit; font-size: 1rem;"></textarea>
                
                <div style="display: flex; gap: 1rem; justify-content: center; align-items: center;">
                    <button onclick="submitReview()" class="primary-btn" style="border-radius: 30px; border: none; padding: 0.8rem 2rem; font-weight: bold; cursor: pointer; font-size: 1.1rem;">Submit Review</button>
                    <a href="orders.html" style="color: var(--text-muted); text-decoration: none; font-weight: 600;">Skip</a>
                </div>
            </div>
        `;

        // Initialize Star Rating Logic
        setTimeout(() => {
            const stars = document.querySelectorAll('#star-rating i');
            let currentRating = 0;
            
            stars.forEach(star => {
                star.addEventListener('mouseover', (e) => {
                    const value = parseInt(e.target.getAttribute('data-value'));
                    stars.forEach((s, idx) => {
                        if (idx < value) s.style.color = '#f1c40f'; // Gold
                        else s.style.color = '#444'; // Gray
                    });
                });
                
                star.addEventListener('mouseout', () => {
                    stars.forEach((s, idx) => {
                        if (idx < currentRating) s.style.color = '#f1c40f';
                        else s.style.color = '#444';
                    });
                });
                
                star.addEventListener('click', (e) => {
                    currentRating = parseInt(e.target.getAttribute('data-value'));
                    window.currentOrderRating = currentRating;
                    // Add subtle pop animation
                    e.target.style.transform = 'scale(1.2)';
                    setTimeout(() => e.target.style.transform = 'scale(1)', 150);
                });
            });
        }, 100);

        window.submitReview = function() {
            const comment = document.getElementById('review-comment').value.trim();
            const rating = window.currentOrderRating || 0;
            
            if (rating === 0) {
                alert('Please select a star rating first!');
                return;
            }
            
            let reviews = JSON.parse(localStorage.getItem('reviews')) || [];
            reviews.push({ orderId: newOrder.id, rating, comment, date: new Date().toISOString() });
            localStorage.setItem('reviews', JSON.stringify(reviews));
            
            cartContent.innerHTML = `
                <div class="empty-cart" style="max-width: 600px; margin: 0 auto; padding: 4rem 0;">
                    <i class="fa-solid fa-heart" style="color: var(--primary-color); font-size: 5rem; margin-bottom: 1.5rem;"></i>
                    <h2 style="color: white; margin-bottom: 1rem; font-size: 2.2rem;">Thank you!</h2>
                    <p style="color: var(--text-muted); font-size: 1.1rem;">Your feedback helps us improve.</p>
                    <p style="margin-top: 3rem;"><a href="orders.html" class="primary-btn" style="text-decoration:none; display:inline-block; padding: 1rem 3rem;">View Orders</a></p>
                </div>
            `;
        };

        // Update badge
        const badge = document.getElementById('cart-badge');
        if(badge) {
            badge.innerText = "0";
        }
    };

    // Initial render
    renderCart();
});
