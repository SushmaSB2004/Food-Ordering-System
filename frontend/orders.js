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

    const ordersContent = document.getElementById('orders-content');
    let orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];

    function renderOrders() {
        if (orderHistory.length === 0) {
            ordersContent.innerHTML = `
                <div class="empty-orders">
                    <i class="fa-solid fa-receipt"></i>
                    <h2>No past orders found</h2>
                    <p style="margin-top: 1rem;"><a href="menu.html" class="primary-btn" style="text-decoration:none; display:inline-block;">Order Now</a></p>
                </div>
            `;
            return;
        }

        // Sort orders by date descending
        orderHistory.sort((a, b) => new Date(b.date) - new Date(a.date));

        let html = '';
        orderHistory.forEach(order => {
            let dishesHtml = '<ul class="dish-list">';
            order.items.forEach(item => {
                dishesHtml += `
                    <li class="dish-item">
                        <span class="dish-name">${item.quantity}x ${item.name}</span>
                        <span>₹${item.price * item.quantity}</span>
                    </li>
                `;
            });
            dishesHtml += '</ul>';

            html += `
                <div class="order-card">
                    <div class="order-header-info">
                        <div>
                            <div class="order-id">Order #${order.id}</div>
                            <div class="order-date">${new Date(order.date).toLocaleString()}</div>
                        </div>
                        <div class="order-status"><i class="fa-solid fa-circle-check"></i> Preparing</div>
                    </div>
                    ${dishesHtml}
                    <div class="order-footer">
                        <div class="delivery-address-display">
                            <div><i class="fa-solid fa-location-dot" style="color: var(--primary-color);"></i> ${order.address}</div>
                            <div style="margin-top: 0.5rem; font-size: 0.9rem; color: var(--text-muted);">
                                <i class="fa-solid fa-credit-card" style="color: var(--primary-color);"></i> Payment: ${order.paymentMethod || 'Cash on Delivery'}
                            </div>
                        </div>
                        <div class="order-total">Total: <span class="highlight">₹${order.total}</span></div>
                    </div>
                </div>
            `;
        });

        ordersContent.innerHTML = html;
    }

    renderOrders();
});
