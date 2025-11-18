/*
Javascript for item instantiation on pizza, drinks, sides, and dessert pages
Author: Luke Walsh
Date: November 12th, 2025

Filename: items.js
Description: This script instantiates objects from our json database
and displays them on the html pages depending on which page the user is viewing 
             
*/
fetch("/js/database.json")
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
  })
    .then(data => {
    let itemIndex = 0;
    let bestIndex = 0;

    const itemTarget = document.getElementsByClassName('item');


    function spawnItem(database) {
        for(itemIndex; itemIndex <16; itemIndex++){
        itemData = database[itemIndex];

        const newItem = document.createElement('div');

        const topContainer = document.createElement('div');
        const headingBox = document.createElement('h1');
        const priceBox = document.createElement('p');

        const bottomContainer = document.createElement('div');
        const descriptionBox = document.createElement('p');

        headingBox.textContent = itemData.name;
        priceBox.textContent = itemData.price;
        descriptionBox.textContent = itemData.description;

        newItem.appendChild(topContainer);
        topContainer.appendChild(headingBox);
        topContainer.appendChild(priceBox);

        newItem.appendChild(bottomContainer);
        bottomContainer.appendChild(descriptionBox);

        topContainer.style.pointerEvents = 'none';
        bottomContainer.style.pointerEvents = 'none';

        newItem.style.backgroundImage = `url('${itemData.imgSource}')`;
        newItem.style.backgroundRepeat = 'no-repeat'; 
        newItem.style.backgroundPosition = 'center'; 
        newItem.style.backgroundSize = 'cover';
        newItem.style.position = 'relative';
        newItem.style.minHeight = '300px';
        newItem.style.fontSize = '.8rem';
        newItem.style.margin = '5px 0';
        newItem.style.borderRadius = '10px';
        newItem.style.border = '1px solid #ccc';

        topContainer.style.height = '20%';
        topContainer.style.paddingLeft = '5px';
        topContainer.style.borderRadius = '10px';
        topContainer.style.backgroundColor = 'var(--dark-translucent)';

        bottomContainer.style.backgroundColor = 'var(--accent-translucent)';
        bottomContainer.style.height = '15%';
        bottomContainer.style.position = 'absolute';
        bottomContainer.style.bottom = '0px';
        bottomContainer.style.left = '0px';
        bottomContainer.style.borderRadius = '10px';
        bottomContainer.style.minWidth = '100%';
        bottomContainer.style.padding = '5px';

        
        newItem.addEventListener('mouseover', () => {
        topContainer.style.backgroundColor = 'var(--accent-translucent)';
        });
        
        newItem.addEventListener('mouseleave', () => {
        topContainer.style.backgroundColor = 'var(--dark-translucent)';
        });
        
        var variableType = currentType;
        const variableIndex = itemIndex;

        switch (variableType) {
        case 'sides.html':
          variableType = "side";
          break;
        case 'drinks.html':
          variableType = "drink";
          break;
        case 'pizza.html':
          variableType = "pizza";
          break;
        case 'desserts.html':
          variableType = "dessert";
          break;
        default:
          console.log("womp womp");
      }

        newItem.addEventListener('click', () => {
        const newCartItem = {
        "type": variableType,
        "index": variableIndex,
        "amount": 1
        };
        
        topContainer.style.backgroundColor = 'var(--dark-translucent)';
        setTimeout(() => {
          topContainer.style.backgroundColor = 'var(--accent-translucent)';
        }, 50);

        
        let currentCart = JSON.parse(localStorage.getItem('myPizzaCart')) || [];
        currentCart.push(newCartItem);
        localStorage.setItem('myPizzaCart', JSON.stringify(currentCart));
        
        const savedCart = JSON.parse(localStorage.getItem('myPizzaCart'));
        console.log("Found these items:", savedCart);
        });


        itemTarget[itemIndex].appendChild(newItem);
        }
        }
        
        var currentType = trackCurrentPage();
        const currentPage = trackCurrentPage();

      switch (currentPage) {
        case 'sides.html':
          spawnItem(data.side);
          break;
        case 'drinks.html':
          spawnItem(data.drink);
          break;
        case 'pizza.html':
          spawnItem(data.pizza);
          break;
        case 'desserts.html':
          spawnItem(data.dessert);
          break;
        default:
          console.log("womp womp");
      }

    })
        
    .catch(error => {
    console.error('Error fetching the JSON data:', error);
  });
    
    function trackCurrentPage() {
    //grabs filepath user is currrently viewing
    var currentPath = window.location.pathname;

    //cleans up filepath and returns it
    let pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);
    return pageName;
  }




    

