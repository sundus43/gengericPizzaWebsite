/*
Style Sheet for cart page
Author: Sundus Kalyar
Date: November 19th, 2025

Filename: cart.js
Description: This script manages the shopping cart functionality including rendering cart items,
             calculating totals, and handling quantity changes.
             
*/

// Get the current cart from browser storage
function getCartItems() {
    const cartJson = localStorage.getItem('shoppingCart');
    return cartJson ? JSON.parse(cartJson) : [];
}

// Save the updated cart back to browser storage
function saveCartItems(cartState) {
    localStorage.setItem('shoppingCart', JSON.stringify(cartState));
}

// -----------------------------------------------------------------

// GLOBAL VARIABLE to hold the database after fetching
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

// Function to calculate and update the total (updateCart logic remains the same)
function updateCart() {
    // Note for my understanding: This function calculates totals and saves the new quantities to storage.
    // It is designed to be called by onchange events and ensures the loop breaks 
    // by only redrawing (via removeItemFromCart) when a deletion occurs (quantity = 0).
    
    let grandTotal = 0;
    const cartItems = document.querySelectorAll('.cart-item');
    
    // save the valid items back to storage after the loop completes
    const itemsToSave = [];

    cartItems.forEach(item => {
        const priceElement = item.querySelector('.item-price');
        const quantityInput = item.querySelector('.item-qty-input');
        const subtotalElement = item.querySelector('.item-subtotal');

        const price = parseFloat(priceElement.textContent);
        let quantity = parseInt(quantityInput.value || 0);

        // Get unique identifiers from the HTML element
        const type = item.dataset.itemType; 
        const index = parseInt(item.dataset.itemIndex);

        //DELETE LOGIC: // If quantity is 0, delete it from persistent storage AND re-render immediately.
        if (quantity === 0) {
            removeItemFromCart(type, index); 
            return; // Exit the loop because the cart is now being redrawn
        }

        // Calculate subtotal and add to grand total only if quanitity is greater than 0
        const subtotal = (quantity > 0) ? (price * quantity) : 0.00;
        subtotalElement.textContent = subtotal.toFixed(2);
        grandTotal += subtotal;

        // Gather valid item data to save, only if the item has been added at least once.
        // save the quantity the user typed, even if it's 0.
        itemsToSave.push({
            type: item.dataset.itemType,
            index: parseInt(item.dataset.itemIndex),
            amount: quantity 
        });
    });

    const totalElement = document.querySelector('.cart-total');
    totalElement.textContent = `Total: $${grandTotal.toFixed(2)}`;

    // Save the updated valid quantities and redraw the cart
    // We already handled items with quantity=0 earlier (calling removeItemFromCart).
    // Now we save the valid items (stored in itemsToSave) and re-render.

    saveCartItems(itemsToSave); // Save the list of valid items
}

// Function to build and show the cart list (renderCartItems)
function renderCartItems(cartState) {
    // Comment for my understanding: //This function must NOT call updateCart() unless it is the final step
    // in the initialization or render process. Calling it mid-render causes an infinite loop.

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

            // Generate the HTML using the persistent item.amount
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

// Function to remove a specific item from the persistent cart
function removeItemFromCart(type, index) {
    // NOTE: This uses saveCartItems and getCartItems, which must also be defined in this file (see below)
    let cartList = getCartItems();
    
    // Find the item's position in the array
    const itemIndexToRemove = cartList.findIndex(
        item => item.type === type && item.index === index
    );

    if (itemIndexToRemove !== -1) {
        // Remove the item using the splice method
        cartList.splice(itemIndexToRemove, 1);
        
        // Save the updated list immediately
        saveCartItems(cartList);
        
        // Re-render the cart page to reflect the deletion
        if (typeof renderCartItems === 'function') {
            renderCartItems(cartList);
        } else {
            // Fallback
            window.location.reload(); 
        }

        console.log(`Item removed from storage: ${type} at index ${index}.`);
    }
}

// --- ASYNCHRONOUS INITIALIZATION: Loads data, then renders cart ---

document.addEventListener('DOMContentLoaded', () => {
    // 1. Start loading the JSON file
    fetch("/js/database.json")
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        // 2. Save the loaded data globally
        PRODUCT_DATABASE = data; 
        
        // 3. Now get the persistent cart state and render
        const currentCartState = getCartItems(); 
        renderCartItems(currentCartState);
      })
      .catch(error => {
        console.error('Error fetching the JSON data for cart:', error);
        // Show an error message if loading fails
        document.querySelector('.cart-items-container').innerHTML = 
          '<p style="color: red; padding: 20px;">Error loading menu data. Please run on a local server.</p>';
      });
});