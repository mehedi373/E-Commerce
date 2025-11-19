
        
        const products = [
            { id: 1, name: 'Wireless Headphones Pro', price: 99.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400&h=320&fit=crop', rating: 4.8, badge: 'Best Seller' },
            { id: 2, name: 'Smart Watch Ultra', price: 249.99, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400&h=320&fit=crop', rating: 4.6, badge: 'New' },
            { id: 3, name: 'Premium Cotton T-Shirt', price: 34.99, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400&h=320&fit=crop', rating: 4.4 },
            { id: 4, name: 'Air Cushion Running Shoes', price: 119.99, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400&h=320&fit=crop', rating: 4.7, badge: 'Top Rated' },
            { id: 5, name: 'Genuine Leather Laptop Bag', price: 79.99, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400&h=320&fit=crop', rating: 4.5 },
            { id: 6, name: 'Ceramic Coffee Mug Set', price: 24.99, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400&h=320&fit=crop', rating: 4.3 },
            { id: 7, name: 'Bluetooth Speaker Max', price: 89.99, image: 'https://i5.walmartimages.com/seo/beFree-Sound-5-1-Channel-Surround-Sound-Bluetooth-Speaker-System-Blue_5cbd8112-519f-4fbd-951f-7ade85457893_1.a3e350f053431db90b5abd747deac3f7.jpeg', rating: 4.9, badge: 'Premium' },
            { id: 8, name: 'Non-Slip Yoga Mat Pro', price: 44.99, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=400&h=320&fit=crop', rating: 4.7 }
        ];

        let cart = [];

        // Render Products
        function renderProducts() {
            const grid = document.getElementById('products-grid');
            grid.innerHTML = products.map(product => `
                <div class="product-card">
                    ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                    <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <div class="product-rating">
                            ${'<i class="fas fa-star"></i>'.repeat(Math.floor(product.rating))}
                            ${product.rating % 1 >= 0.5 ? '<i class="fas fa-star-half-alt"></i>' : ''}
                            <span>${product.rating}</span>
                            <span class="review-count">(${Math.floor(Math.random() * 300) + 50} reviews)</span>
                        </div>
                        <p class="product-price">$${product.price.toFixed(2)}</p>
                        <button class="add-to-cart" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            `).join('');
        }

        // Add to Cart
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ ...product, quantity: 1 });
            }

            updateCart();
            showNotification(`"${product.name}" added to cart!`);
        }

        // Remove from Cart
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCart();
        }

        // Update Cart Display
        function updateCart() {
            const cartItems = document.getElementById('cart-items');
            const cartCount = document.getElementById('cart-count');
            const cartTotal = document.getElementById('cart-total');

            if (cart.length === 0) {
                cartItems.innerHTML = '<p style="text-align:center; color:#999; padding:2rem;">Your cart is empty</p>';
            } else {
                cartItems.innerHTML = cart.map(item => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="cart-item-info">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">$${item.price.toFixed(2)} × ${item.quantity}</div>
                        </div>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `).join('');
            }

            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;

            const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            cartTotal.textContent = `Total: $${totalPrice.toFixed(2)}`;
        }

        // Toggle Cart
        function toggleCart() {
            const cart = document.getElementById('cart');
            const overlay = document.getElementById('overlay');
            cart.classList.toggle('open');
            overlay.classList.toggle('active');
        }

        // Checkout
        function checkout() {
            if (cart.length === 0) {
                alert('Your cart is empty!');
                return;
            }
            alert('Thank you for shopping with Easy Shop!\n\nThis is a demo. In a real store, you would now proceed to payment.');
            cart = [];
            updateCart();
            toggleCart();
        }

        // Notification
        function showNotification(message) {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed; top: 20px; right: 20px; background: #27ae60; color: white; 
                padding: 1rem 1.5rem; border-radius: 12px; box-shadow: 0 8px 25px rgba(39,174,96,0.3);
                z-index: 9999; font-weight: 500; animation: slideIn 0.4s ease, fadeOut 0.4s ease 2.6s forwards;
            `;
            notification.textContent = message;
            document.body.appendChild(notification);
            setTimeout(() => notification.remove(), 3000);
        }

        // Add CSS for notifications
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
            @keyframes fadeOut { to { opacity: 0; transform: translateY(-20px); } }
        `;
        document.head.appendChild(style);

        // Smooth Scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            renderProducts();
            updateCart();
        });
    