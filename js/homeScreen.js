index = 0;
const elements = document.getElementsByClassName('img');
const projectImage = document.getElementsByClassName('projectsImage');

const intervalId = setInterval(showImage, 5000);

elements[0].style.display = 'block';
function showImage() {
    elements[index].style.display = 'none';
        index++;

    if (index >= elements.length)
        index = 0;

    elements[index].style.display = 'block';
}