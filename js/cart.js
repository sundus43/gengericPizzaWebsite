/*
Style Methods for cart page
Author: Sundus Kalyar
Date: November 19th, 2025

Filename: cart.js
Description: This script manages the shopping cart functionality including rendering cart items,
             calculating totals, and handling quantity changes.
             This file also RELIES on getCartItems, saveCartItems, and removeItemFromCart
             being defined GLOBALLY in productHandler.js.          
*/
let PRODUCT_DATABASE; 

// Function to find product details from the loaded database
function findProductDetails(item) {
    const categoryArray = PRODUCT_DATABASE[item.type]; 
    if (!categoryArray || item.index >= categoryArray.length) return null;
    
    const details = categoryArray[item.index];
    if (details) {
        details.type = item.type; 
    }
    return details;
}

function updateCart() {

    let grandTotal = 0;
    const cartItems = document.querySelectorAll('.cart-item');
    
    const itemsToSave = [];

    cartItems.forEach(item => {
        const priceElement = item.querySelector('.item-price');
        const quantityInput = item.querySelector('.item-qty-input');
        const subtotalElement = item.querySelector('.item-subtotal');

        const price = parseFloat(priceElement.textContent);
        let quantity = parseInt(quantityInput.value || 0);

        const type = item.dataset.itemType; 
        const index = parseInt(item.dataset.itemIndex);

        if (quantity === 0) {
            removeItemFromCart(type, index); 
            return;
        }

        const subtotal = (quantity > 0) ? (price * quantity) : 0.00;
        subtotalElement.textContent = subtotal.toFixed(2);
        grandTotal += subtotal;

        itemsToSave.push({
            type: type,
            index: index,
            amount: quantity 
        });
    });

    // Update the grand total display
    const totalElement = document.querySelector('.cart-total');
    totalElement.textContent = `Total: $${grandTotal.toFixed(2)}`;

    saveCartItems(itemsToSave); 
}

// Function to build and show the cart list (renderCartItems)
function renderCartItems(cartState) {

    const container = document.querySelector('.cart-items-container');
    container.innerHTML = ''; 

    if (cartState.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 50px;">Your cart is empty! Add some items from the menu.</p>';
        document.querySelector('.cart-total').textContent = 'Total: $0.00';
        return;
    }

    cartState.forEach(item => {
        const details = findProductDetails(item);
        
        if (details) {
            const price = details.price;
            const subtotal = price * item.amount; 

            // Generate the HTML using the item.amount
            const itemHTML = `
                <div class="cart-item" data-item-type="${item.type}" data-item-index="${item.index}">
                    <div class="item-image">
                        <img src="${details.imgSource}" alt="${details.name}" class="cart-item-img">
                    </div>
                    <div class="item-details">
                        <p>Name: <strong>${details.name}</strong></p>
                        <p>Price: $<span class="item-price">${price.toFixed(2)}</span></p>
                        <div class="item-quantity">
                            <label for="qty-${details.name}">Qty:</label>
                            <input type="number" 
                                   id="qty-${details.name}" 
                                   class="item-qty-input" 
                                   value="${item.amount}" 
                                   min="0"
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

document.addEventListener('DOMContentLoaded', () => {
    fetch("/js/database.json")
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        PRODUCT_DATABASE = data; 
        
        const currentCartState = getCartItems(); 
        renderCartItems(currentCartState);
      })
      .catch(error => {
        console.error('Error fetching the JSON data for cart:', error);
        document.querySelector('.cart-items-container').innerHTML = 
          '<p style="color: red; padding: 20px;">Error loading menu data. Please run on a local server.</p>';
      });
});