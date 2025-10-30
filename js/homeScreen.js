index = 0;
const elements = document.getElementsByClassName('img');
const projectImage = document.getElementsByClassName('projectsImage');

const intervalId = setInterval(showImage, 5000);

elements[0].style.opacity = 1;
function showImage() {
    currentIndex = index;
    elements[currentIndex].classList.add('fadeOut');
    elements[currentIndex].style.zIndex = 9;

    setTimeout(() => {
        elements[currentIndex].classList.remove('fadeOut');
        elements[currentIndex].style.zIndex = 1;
        elements[currentIndex].style.opacity = 0;
    }, 1000);

    index++;
    if (index >= elements.length)
        index = 0;
    
    elements[index].style.opacity = 1;
}
