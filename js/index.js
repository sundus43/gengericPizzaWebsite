fetch("/js/database.json")
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
  })
  .then(data => {
    let itemIndex = 0;
    let dealIndex = 0;

    const homeTarget = document.getElementsByClassName('homeItemTarget');
    const bestSellingTarget = document.getElementsByClassName('bestSellingTarget');

    function spawnHomeItem() {
        for(itemIndex; itemIndex <4; itemIndex++){
        itemData = data.pizza[itemIndex];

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
        const newCartItem = {
        "type": "pizza",
        "index": variableIndex,
        "amount": 1
        };
        
        topContainer.style.backgroundColor = 'var(--dark-translucent)';
        setTimeout(() => {
          topContainer.style.backgroundColor = 'var(--accent-translucent)';
        }, 50);

        data.cart.push(newCartItem);
        console.log(data.cart);
        });

        homeTarget[itemIndex].appendChild(newHomeItem);
      }
    }

    function dealBoxItem() {
        for(dealIndex; dealIndex <3; dealIndex++){
        itemData = data.dealBox[dealIndex];

        const newDealItem = document.createElement('div');

        const topContainer = document.createElement('div');
        const headingBox = document.createElement('h1');
        const priceBox = document.createElement('p');

        const bottomContainer = document.createElement('div');
        const descriptionBox = document.createElement('p');

        headingBox.textContent = itemData.name;
        priceBox.textContent = itemData.price;
        descriptionBox.textContent = itemData.description;

        newDealItem.appendChild(topContainer);
        topContainer.appendChild(headingBox);
        topContainer.appendChild(priceBox);

        newDealItem.appendChild(bottomContainer);
        bottomContainer.appendChild(descriptionBox);

        newDealItem.style.backgroundImage = `url('${itemData.imgSource}')`;
        newDealItem.style.position = 'relative';
        newDealItem.style.height = '1fr';
        newDealItem.style.fontSize = '1rem';
        newDealItem.style.margin = '5px 0';
        newDealItem.style.border = '1px solid #ccc';

        topContainer.style.height = '20%';
        topContainer.style.paddingLeft = '5px';
        topContainer.style.backgroundColor = 'var(--dark-translucent)';

        bottomContainer.style.backgroundColor = 'var(--accent-translucent)';
        bottomContainer.style.height = '15%';
        bottomContainer.style.position = 'absolute';
        bottomContainer.style.bottom = '0px';
        bottomContainer.style.left = '0px';
        bottomContainer.style.padding = '5px';

        newDealItem.addEventListener('mouseover', () => {
        topContainer.style.backgroundColor = 'var(--accent-translucent)';
        });
        
        newDealItem.addEventListener('mouseleave', () => {
        topContainer.style.backgroundColor = 'var(--dark-translucent)';
        });
        const variableIndex = dealIndex;
        newDealItem.addEventListener('click', () => {
        const newDealItem = {
        "type": "dealBox",
        "index": variableIndex,
        "amount": 1
        };

        topContainer.style.backgroundColor = 'var(--dark-translucent)';
        setTimeout(() => {
          topContainer.style.backgroundColor = 'var(--accent-translucent)';
        }, 50);
        
        data.cart.push(newDealItem);
        console.log(data.cart);
        });

        bestSellingTarget[dealIndex].appendChild(newDealItem);
      }
    }

    spawnHomeItem();
    dealBoxItem();

  })
  .catch(error => {
    console.error('Error fetching the JSON data:', error);
  });



