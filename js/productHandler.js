// productHandler.js

// This file contains functions to manage the cart state in localStorage
// and to add items to the cart from various pages.

// The main action when an item is clicked
function addToCart(type, index) {
    let cartList = getCartItems();
    
    // Check if this item is already in the list
    const existingItem = cartList.find(
        item => item.type === type && item.index === index
    );

    if (existingItem) {
        // If it exists, just add 1 to the amount
        existingItem.amount += 1;
    } else {
        // If it's new, add it to the list
        cartList.push({
            type: type, 
            index: index, 
            amount: 1
        });
    }

    // Save the list, making it stick around!
    saveCartItems(cartList);
    
    console.log(`Item added to cart: ${type} at index ${index}. Cart state updated in storage.`);

        // Only re-render if the change was final (i.e., not called from the updateCart loop)
        if (!skipRender) {
            renderCartItems(cartList);
        }
    }

// Helper function to call after a full quantity loop or button click
function saveAndRefreshCart() {
    const cartList = getCartState();
    // Assuming renderCartItems is global in cart.js
    if (typeof renderCartItems === 'function') {
        renderCartItems(cartList);
    } else {
        window.location.reload(); 
    }
}
