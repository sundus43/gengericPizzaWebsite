// productHandler.js

// This file contains functions to manage the cart state in localStorage
// and to add items to the cart from various pages.
function getCartItems() {
    const cartJson = localStorage.getItem('shoppingCart');
    return cartJson ? JSON.parse(cartJson) : [];
}

// Save the updated cart back to browser storage
function saveCartItems(cartState) {
    localStorage.setItem('shoppingCart', JSON.stringify(cartState));
}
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

    function removeItemFromCart(type, index) { 
    let cartList = getCartItems();
    
    // Find the item's position in the array
    const itemIndexToRemove = cartList.findIndex(
        item => item.type === type && item.index === index
    );

    if (itemIndexToRemove !== -1) {
        cartList.splice(itemIndexToRemove, 1);
        saveCartItems(cartList);
        
        // CRITICAL: Call the global renderer function from cart.js to refresh the view
        if (typeof renderCartItems === 'function') {
            renderCartItems(cartList);
        } else {
            // Fallback
            window.location.reload(); 
        }

        console.log(`Item removed from storage: ${type} at index ${index}.`);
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
