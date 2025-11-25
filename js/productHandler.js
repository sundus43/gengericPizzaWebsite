/*
Methods for cart.js
Author: Sundus Kalyar
Date: November 20th, 2025

Filename: productHandler.js
Description: This script contains functions to manage the cart state in localStorage
             and to add items to the cart from various pages.        
*/

// Get Cart Items from localStorage 
// Returns an array of items in the cart
function getCartItems() {
    const cartJson = localStorage.getItem('shoppingCart'); // Get stored JSON
    return cartJson ? JSON.parse(cartJson) : [];           // Parse or return empty array
}

// Save Cart Items to localStorage 
// Accepts an array of items to store in the cart
function saveCartItems(cartState) {
    localStorage.setItem('shoppingCart', JSON.stringify(cartState));
}

// Add Item to Cart
// type = category (pizza, drink, etc.), index = position in that category
function addToCart(type, index) {
    let cartList = getCartItems(); // Get current cart

    // Check if item already exists in cart
    const existingItem = cartList.find(item => item.type === type && item.index === index);

    if (existingItem) {
        // If it exists, increase quantity by 1
        existingItem.amount += 1;
    } else {
        // Otherwise, add new item
        cartList.push({
            type: type,
            index: index,
            amount: 1
        });
    }

    saveCartItems(cartList); // Save updated cart

    console.log(`Item added: ${type} at index ${index}. Cart updated.`);
}

// Remove Item from Cart
function removeItemFromCart(type, index) {
    let cartList = getCartItems(); // Get current cart

    // Find index of item to remove
    const itemIndexToRemove = cartList.findIndex(item => item.type === type && item.index === index);

    if (itemIndexToRemove !== -1) {
        cartList.splice(itemIndexToRemove, 1);  // Remove it
        saveCartItems(cartList);                 // Save updated cart
        renderCartItems(cartList);               // Update cart display
    }
}


