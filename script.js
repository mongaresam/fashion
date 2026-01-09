// Smooth scroll to products section
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Shopping cart functionality
let cart = [];
let cartCount = 0;

// Add event listeners to all "Add to Cart" buttons
document.addEventListener('DOMContentLoaded', function() {
    const addToCartButtons = document.querySelectorAll('.product button');
    
    addToCartButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            const product = this.parentElement;
            const name = product.querySelector('h3').textContent;
            const price = product.querySelector('p').textContent;
            
            cart.push({ name, price });
            cartCount++;
            
            // Update cart display
            updateCart();
            
            // Visual feedback
            this.textContent = 'Added!';
            setTimeout(() => {
                this.textContent = 'Add to Cart';
            }, 1500);
        });
    });
});

// Update cart section
function updateCart() {
    const cartSection = document.querySelector('.cart');
    cartSection.innerHTML = `<h2>Your Shopping Cart (${cartCount} items)</h2>`;
    
    cart.forEach(item => {
        cartSection.innerHTML += `<p>${item.name} - ${item.price}</p>`;
    });
}

// Handle contact form submission
function submitForm(event) {
    event.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    event.target.reset();
}