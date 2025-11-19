//clear db: localStorage.removeItem('myPizzaCart');

fetch("/js/database.json")
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
  })
  .then(data => {
    const homeTarget = document.getElementsByClassName('homeItemTarget');
    const bestSellingTarget = document.getElementsByClassName('bestSellingTarget');

    const pizzaData = data.pizza;
    const dealData = data.dealBox;

    function spawnHomeItem(target, database, type, index) {
        for(itemIndex = 0; itemIndex <index; itemIndex++){
        itemData = database[itemIndex];

        const newHomeItem = document.createElement('div');

        const topContainer = document.createElement('div');
        const headingBox = document.createElement('h1');
        const priceBox = document.createElement('p');

        const bottomContainer = document.createElement('div');
        const descriptionBox = document.createElement('p');

        headingBox.textContent = itemData.name;
        priceBox.textContent = itemData.price;
        descriptionBox.textContent = itemData.description;

        newHomeItem.appendChild(topContainer);
        topContainer.appendChild(headingBox);
        topContainer.appendChild(priceBox);

        newHomeItem.appendChild(bottomContainer);
        bottomContainer.appendChild(descriptionBox);

        topContainer.style.pointerEvents = 'none';
        bottomContainer.style.pointerEvents = 'none';

        newHomeItem.style.backgroundImage = `url('${itemData.imgSource}')`;
        newHomeItem.style.position = 'relative';
        newHomeItem.style.height = '100%';
        newHomeItem.style.fontSize = '1rem';
        newHomeItem.style.margin = '5px 0';
        newHomeItem.style.border = '1px solid #ccc';
        newHomeItem.style.backgroundRepeat = 'no-repeat';
        newHomeItem.style.backgroundSize = 'cover';

        topContainer.style.height = 'auto';
        topContainer.style.paddingLeft = '5px';
        topContainer.style.backgroundColor = 'var(--dark-translucent)';

        bottomContainer.style.backgroundColor = 'var(--accent-translucent)';
        bottomContainer.style.height = '15%';
        bottomContainer.style.position = 'absolute';
        bottomContainer.style.bottom = '0px';
        bottomContainer.style.left = '0px';
        bottomContainer.style.padding = '5px';

        newHomeItem.addEventListener('mouseover', () => {
        topContainer.style.backgroundColor = 'var(--accent-translucent)';
        });
        
        newHomeItem.addEventListener('mouseleave', () => {
        topContainer.style.backgroundColor = 'var(--dark-translucent)';
        });
        
        const variableIndex = itemIndex;
        newHomeItem.addEventListener('click', () => {
        addToCart(type, variableIndex);
        
        topContainer.style.backgroundColor = 'var(--dark-translucent)';
        setTimeout(() => {
          topContainer.style.backgroundColor = 'var(--accent-translucent)';
        }, 50);

<<<<<<< HEAD
        
      });
      
=======
        /*Setting up localstorage (loading it in)*/
        let currentCart = JSON.parse(localStorage.getItem('myPizzaCart')) || [];

        /*Checks if item exists, and adds one if it does*/
        elementExists = false;
        currentCart.forEach(element => {
          if(element.type == newCartItem.type && element.index == newCartItem.index){
            element.amount++;
            elementExists = true;
          }
        });

        /*Creates item if it does not exist*/
        if(elementExists!=true)
          currentCart.push(newCartItem);

        /*Saving to localstorage*/
        localStorage.setItem('myPizzaCart', JSON.stringify(currentCart));
        
        /*Pulling from localstorage and printing to console*/
        const savedCart = JSON.parse(localStorage.getItem('myPizzaCart'));
        console.log("Found these items:", savedCart);1
        });

>>>>>>> ad95f4b2ef9c2e4855b1ff9af26371228e204f8b
        target[itemIndex].appendChild(newHomeItem);
      }
    }

    spawnHomeItem(homeTarget, pizzaData, "pizza", 4);
    spawnHomeItem(bestSellingTarget, dealData, "dealBox", 3);
  })
  
  .catch(error => {
    console.error('Error fetching the JSON data:', error);
  });



