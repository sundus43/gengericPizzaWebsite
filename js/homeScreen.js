document.addEventListener('DOMContentLoaded', () => {
    let itemIndex = 0;
    const target = document.getElementsByClassName('homeItemTarget');

    function spawnItem() {
        for(itemIndex; itemIndex <4; itemIndex++)
        {
        const newHomeItem = document.createElement('div');
        newHomeItem.textContent = 'A new item has spawned!';
        newHomeItem.style.backgroundImage = "/image/testPicture.jpg";
        newHomeItem.style.padding = '5px';
        newHomeItem.style.margin = '5px 0';
        newHomeItem.style.border = '1px solid #ccc';

        target[itemIndex].appendChild(newHomeItem);
        }

    }

    spawnItem();    

});