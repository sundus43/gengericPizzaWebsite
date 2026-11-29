/*
Style Methods for cart page
Author: Sundus Kalyar
Date: November 24th, 2025

Filename: cart.js
Description: This script manages the shopping cart functionality including rendering cart items,
             calculating totals, and handling quantity changes.
             This file also RELIES on getCartItems, saveCartItems, and removeItemFromCart
             being defined GLOBALLY in productHandler.js.          
*/
// Global variable to hold product database
let PRODUCT_DATABASE;

//Find Product Details
function findProductDetails(item) {
    const categoryArray = PRODUCT_DATABASE[item.type];
    if (!categoryArray || item.index >= categoryArray.length) return null;
    const details = categoryArray[item.index];
    if (details) details.type = item.type;
    return details;
}

// Update Cart Totals
function updateCart() {
    let grandTotal = 0;
    const cartItems = document.querySelectorAll('.cart-item');
    const itemsToSave = [];

    cartItems.forEach(item => {
        const price = parseFloat(item.querySelector('.item-price').textContent);
        let quantity = parseInt(item.querySelector('.item-qty-input').value || 0);

        const type = item.dataset.itemType;
        const index = parseInt(item.dataset.itemIndex);

        // Remove item if quantity is zero
        if (quantity === 0) {
            removeItemFromCart(type, index);
            return;
        }

        const subtotal = price * quantity;
        item.querySelector('.item-subtotal').textContent = subtotal.toFixed(2);
        grandTotal += subtotal;

        itemsToSave.push({ type, index, amount: quantity });
    });

    document.querySelector('.cart-total').textContent = `Total: $${grandTotal.toFixed(2)}`;
    saveCartItems(itemsToSave);
}

// Render Cart Items
function renderCartItems(cartState) {
    const container = document.querySelector('.cart-items-container');
    container.innerHTML = '';

    if (cartState.length === 0) {
        container.innerHTML = '<p style="text-align:center;padding:50px;">Your cart is empty! Add some items from the menu.</p>';
        document.querySelector('.cart-total').textContent = 'Total: $0.00';
        return;
    }

    cartState.forEach(item => {
        const details = findProductDetails(item);
        if (!details) return;

        const subtotal = details.price * item.amount;

        //HTML creation using template string
        const itemHTML = `
            <div class="cart-item" data-item-type="${item.type}" data-item-index="${item.index}">
                <div class="item-image">
                    <img src="${details.imgSource}" alt="${details.name}" class="cart-item-img">
                </div>
                <div class="item-details">
                    <p>Name: <strong>${details.name}</strong></p>
                    <p>Price: $<span class="item-price">${details.price.toFixed(2)}</span></p>
                    <div class="item-quantity">
                        <label for="qty-${details.name}">Qty:</label>
                        <input type="number" 
                            id="qty-${details.name}" 
                            name="qty-${details.name}" 
                            class="item-qty-input" 
                            value="${item.amount}" 
                            min="0"
                            placeholder="Enter quantity"
                            title="Quantity of ${details.name}"
                            onchange="updateCart()">
                    </div>
                    <p>Subtotal: $<span class="item-subtotal">${subtotal.toFixed(2)}</span></p>
                </div>
            </div>
        `;

        container.insertAdjacentHTML('beforeend', itemHTML);
    });

    // Add quantity change listeners AFTER rendering all items
    document.querySelectorAll('.item-qty-input').forEach(input => {
        input.addEventListener('change', updateCart);
    });

    updateCart(); // Calculate totals after rendering
}

//Load Product Database 
document.addEventListener('DOMContentLoaded', () => {
    fetch("../js/database.json")
        .then(response => {
            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
            return response.json();
        })
        .then(data => {
            PRODUCT_DATABASE = data;
            renderCartItems(getCartItems());
        })
        .catch(error => {
            console.error('Error loading database:', error);
            document.querySelector('.cart-items-container').innerHTML =
                '<p style="color:red;padding:20px;">Error loading menu data. Please run on a local server.</p>';
        });
});

document.addEventListener("DOMContentLoaded", function () {
    const clearBtn = document.getElementById("clearCartBtn");

    if (clearBtn) {
        clearBtn.addEventListener("click", function () {
            localStorage.removeItem("shoppingCart");
            location.reload();
        });
    }
});

// Pay Button 
document.addEventListener('DOMContentLoaded', function() {
    const payButton = document.querySelector(".cart-pay");
    payButton.addEventListener("click", () => { alert("Payment approved. Surprise! There is no pizza. Enjoy existential hunger.");

    // Clear all items from the cart
    localStorage.removeItem("shoppingCart");
    location.reload();
    });
});