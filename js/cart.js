/*
Style Sheet for cart page
Author: Sundus Kalyar
Date: November 5th, 2025

Filename: cart.js
Description: This script manages the shopping cart functionality including rendering cart items,
             calculating totals, and handling quantity changes.
             
*/
//  product database (simulating a database.json file)
const PRODUCT_DATABASE = {
    "pizza": [
        { "name": "pepperoni", "price": 15.99, "imgSource": "/image/testPicture.jpg" },
        { "name": "meat lovers", "price": 17.99, "imgSource": "/image/testPicture2.jpg" },
        { "name": "hawaian", "price": 14.99, "imgSource": "/image/testPicture3.jpg" },
        { "name": "Golgoroth", "price": 500.99, "imgSource": "/image/testPicture4.jpeg" }
    ],
    "drink": [
        { "name": "cola", "price": 2.50, "imgSource": "/image/testPicture4.jpeg" },
        { "name": "iced tea", "price": 1.99, "imgSource": "/image/icedtea.jpg" },
    ]
};

// initial cart state (should be empty on real application load)
const initialCartState = [
    { category: "pizza", name: "pepperoni", quantity: 2 },
    { category: "pizza", name: "meat lovers", quantity: 1 },
    { category: "pizza", name: "hawaian", quantity: 1 },
    { category: "drink", name: "cola", quantity: 3 }
];


// helper function to find product details from database
function findProductDetails(item) {
    const categoryArray = PRODUCT_DATABASE[item.category];
    if (!categoryArray) return null;
    
    // Find the product by name within the category
    const details = categoryArray.find(product => product.name === item.name);
    if (details) {
        details.category = item.category; 
    }
    return details;
}


// calculation function (called on page load and input change)
function updateCart() {
    let grandTotal = 0;
    const cartItems = document.querySelectorAll('.cart-item');
    
    cartItems.forEach(item => {
        const priceElement = item.querySelector('.item-price');
        const quantityInput = item.querySelector('.item-qty-input');
        const subtotalElement = item.querySelector('.item-subtotal');

        const price = parseFloat(priceElement.textContent);
        let quantity = parseInt(quantityInput.value);

        // Validation: ensure quantity is at least 1  --> later chnage to if quantity is 0 remove item from cart
        if (quantity < 1 || isNaN(quantity)) {
            quantity = 1;
            quantityInput.value = 1;
        }

        const subtotal = price * quantity;
        subtotalElement.textContent = subtotal.toFixed(2);
        grandTotal += subtotal;
    });

    const totalElement = document.querySelector('.cart-total');
    totalElement.textContent = `Total: $${grandTotal.toFixed(2)}`;
}

// render cart items on page load

function renderCartItems(cartState) {
    const container = document.querySelector('.cart-items-container');
    container.innerHTML = ''; // Clear existing content

    cartState.forEach(item => {
        const details = findProductDetails(item);
        
        if (details) {
            const price = details.price;
            const subtotal = price * item.quantity;

            // Generate the HTML for one item (instantiating the view)
            const itemHTML = `
                <div class="cart-item" data-item-name="${item.name}" data-category="${item.category}">
                    <div class="item-image">
                        <img src="${details.imgSource}" alt="${details.name}" class="cart-item-img">
                    </div>
                    <div class="item-details">
                        <p>Name: <strong>${details.name.charAt(0).toUpperCase() + details.name.slice(1)}</strong></p>
                        <p>Price: $<span class="item-price">${price.toFixed(2)}</span></p>
                        <div class="item-quantity">
                            <label for="qty-${item.name}">Quantity:</label>
                            <input type="number" 
                                   id="qty-${item.name}" 
                                   class="item-qty-input" 
                                   value="${item.quantity}" 
                                   min="1" 
                                   onchange="updateCart()">
                        </div>
                        <p>Subtotal: $<span class="item-subtotal">${subtotal.toFixed(2)}</span></p>
                    </div>
                </div>
            `;
            
            container.insertAdjacentHTML('beforeend', itemHTML);
        }
    });
    
    // Calculate final totals once all items are rendered
    updateCart(); 
}


// initializaion on page load
document.addEventListener('DOMContentLoaded', () => {
    renderCartItems(initialCartState);
});