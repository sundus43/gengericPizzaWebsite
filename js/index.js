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

        newHomeItem.style.backgroundImage = `url('${itemData.imgSource}')`;
        newHomeItem.style.position = 'relative';
        newHomeItem.style.height = '1fr';
        newHomeItem.style.fontSize = '1rem';
        newHomeItem.style.margin = '5px 0';
        newHomeItem.style.border = '1px solid #ccc';

        topContainer.style.height = '20%';
        topContainer.style.paddingLeft = '5px';
        topContainer.style.backgroundColor = 'var(--dark-translucent)';

        bottomContainer.style.backgroundColor = 'var(--accent-translucent)';
        bottomContainer.style.height = '15%';
        bottomContainer.style.position = 'absolute';
        bottomContainer.style.bottom = '0px';
        bottomContainer.style.left = '0px';
        bottomContainer.style.padding = '5px';

        homeTarget[itemIndex].appendChild(newHomeItem);
        }
    }

    function bestSellingItem() {
        for(bestIndex; bestIndex <4; bestIndex++){
        itemData = data.pizza[bestIndex];

        const newBestItem = document.createElement('div');

        const topContainer = document.createElement('div');
        const headingBox = document.createElement('h1');
        const priceBox = document.createElement('p');

        const bottomContainer = document.createElement('div');
        const descriptionBox = document.createElement('p');

        headingBox.textContent = itemData.name;
        priceBox.textContent = itemData.price;
        descriptionBox.textContent = itemData.description;

        newBestItem.appendChild(topContainer);
        topContainer.appendChild(headingBox);
        topContainer.appendChild(priceBox);

        newBestItem.appendChild(bottomContainer);
        bottomContainer.appendChild(descriptionBox);

        newBestItem.style.backgroundImage = `url('${itemData.imgSource}')`;
        newBestItem.style.position = 'relative';
        newBestItem.style.height = '1fr';
        newBestItem.style.fontSize = '1rem';
        newBestItem.style.margin = '5px 0';
        newBestItem.style.border = '1px solid #ccc';

        topContainer.style.height = '20%';
        topContainer.style.paddingLeft = '5px';
        topContainer.style.backgroundColor = 'var(--dark-translucent)';

        bottomContainer.style.backgroundColor = 'var(--accent-translucent)';
        bottomContainer.style.height = '15%';
        bottomContainer.style.position = 'absolute';
        bottomContainer.style.bottom = '0px';
        bottomContainer.style.left = '0px';
        bottomContainer.style.padding = '5px';

        bestSellingTarget[bestIndex].appendChild(newBestItem);
        }
    }

    spawnHomeItem();

    bestSellingItem();
  })
  .catch(error => {
    console.error('Error fetching the JSON data:', error);
  });

