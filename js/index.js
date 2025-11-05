fetch("/js/database.json")
  .then(response => {
    // 1. Check if the request was successful
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    // 2. Parse the JSON response
    return response.json();
  })
  .then(data => {
    let itemIndex = 0;
    const target = document.getElementsByClassName('homeItemTarget');

    function spawnHomeItem() {
        for(itemIndex; itemIndex <4; itemIndex++){
        itemData = data[itemIndex];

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

        target[itemIndex].appendChild(newHomeItem);
        }
    }

    spawnHomeItem();

  })
  .catch(error => {
    console.error('Error fetching the JSON data:', error);
  });

