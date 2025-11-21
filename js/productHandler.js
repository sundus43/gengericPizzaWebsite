/*
Methods for cart.js
Author: Sundus Kalyar
Date: November 20th, 2025

Filename: productHandler.js
Description: This script contains functions to manage the cart state in localStorage
             and to add items to the cart from various pages.        
*/

function getCartItems() {
    const cartJson = localStorage.getItem('shoppingCart');
    return cartJson ? JSON.parse(cartJson) : [];
}

// Save the updated cart back to browser storage
function saveCartItems(cartState) {
    localStorage.setItem('shoppingCart', JSON.stringify(cartState));
}
// Function when an item is clicked
function addToCart(type, index) {
    let cartList = getCartItems();
    
    const existingItem = cartList.find(
        item => item.type === type && item.index === index
    );

    if (existingItem) {
        existingItem.amount += 1;
    } else {
        cartList.push({
            type: type, 
            index: index, 
            amount: 1
        });
    }

    saveCartItems(cartList);
    
    console.log(`Item added to cart: ${type} at index ${index}. Cart state updated in storage.`);
    }

function removeItemFromCart(type, index) { 
    let cartList = getCartItems();
    
    const itemIndexToRemove = cartList.findIndex(
        item => item.type === type && item.index === index
    );

    if (itemIndexToRemove !== -1) {
        cartList.splice(itemIndexToRemove, 1);
        saveCartItems(cartList);
        renderCartItems(cartList);
    }
}


