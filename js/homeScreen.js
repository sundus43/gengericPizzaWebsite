imgIndex = 0;
const elements = document.getElementsByClassName('img');
const projectImage = document.getElementsByClassName('projectsImage');
const intervalId = setInterval(showImage, 5000);

elements[0].style.opacity = 1;
function showImage() {
    currentIndex = imgIndex;
    elements[currentIndex].classList.add('fadeOut');
    elements[currentIndex].style.zIndex = 9;

    setTimeout(() => {
        elements[currentIndex].classList.remove('fadeOut');
        elements[currentIndex].style.zIndex = 1;
        elements[currentIndex].style.opacity = 0;
    }, 1000);

    imgIndex++;
    if (index >= elements.length)
        imgIndex = 0;
    
    elements[imgIndex].style.opacity = 1;
}

itemIndex = 0;
const target = document.getElementsByClassName('homeItemTarget');

function spawnItem() {
    const newHomeItem = document.createElement('div');
    newHomeItem.textContent = 'A new item has spawned!';
    newHomeItem.style.backgroundColor = '#f0f0f0';
    newHomeItem.style.padding = '5px';
    newHomeItem.style.margin = '5px 0';
    newHomeItem.style.border = '1px solid #ccc';

    // 4. Append the new element to the target container
    container.appendChild(newItem);

    target.appendChild(newHomeItem);
}


