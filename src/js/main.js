const modalOpeners = document.querySelectorAll('.modal-btn');
const modalBoxes = document.querySelectorAll('.popup-window');
const modalExits = document.querySelectorAll('.close-btn');

modalOpeners.forEach(opener => {
    opener.addEventListener('click', () => {
        const targetBox = document.getElementById(opener.dataset.target);
        if (targetBox) targetBox.style.display = 'flex';
    });
});

modalExits.forEach(exitBtn => {
    exitBtn.addEventListener('click', () => {
        const parentBox = exitBtn.closest('.popup-window');
        if (parentBox) parentBox.style.display = 'none';
    });
});

window.addEventListener('click', e => {
    modalBoxes.forEach(box => {
        if (e.target === box) box.style.display = 'none';
    });
});

let activeSlide = 0;
const carouselItems = document.querySelectorAll('.carousel-slide');
const totalItems = carouselItems.length;

function switchSlide(pos) {
    carouselItems.forEach(item => item.classList.remove('active-slide'));
    carouselItems[pos].classList.add('active-slide');
    const track = document.querySelector('.carousel-wrapper');
    track.style.transform = `translateX(-${pos * carouselItems[0].clientWidth}px)`;
}

switchSlide(activeSlide);

document.querySelector('.next').addEventListener('click', () => {
    activeSlide = (activeSlide + 1) % totalItems;
    switchSlide(activeSlide);
});

document.querySelector('.prev').addEventListener('click', () => {
    activeSlide = (activeSlide > 0) ? activeSlide - 1 : totalItems - 1;
    switchSlide(activeSlide);
});

document.querySelectorAll('.navbar-element').forEach(item => {
    item.addEventListener('click', ev => {
        ev.preventDefault();
        const dest = item.getAttribute('href');
        const targetBlock = document.querySelector(dest);
        if (targetBlock) {
            targetBlock.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

window.addEventListener('scroll', () => {
    const navBar = document.getElementById('navbar');
    const navItems = document.querySelectorAll('.navbar-element');
    const sections = document.querySelectorAll('section');
    let currentVisible = '';

    navBar.classList.toggle('shrink', window.scrollY > 50);

    sections.forEach(sec => {
        const offsetTop = sec.offsetTop - navBar.offsetHeight;
        const offsetEnd = offsetTop + sec.offsetHeight;
        if (window.scrollY >= offsetTop && window.scrollY < offsetEnd) {
            currentVisible = sec.id;
        }
    });

    navItems.forEach(item => {
        const isActive = item.getAttribute('href').includes(currentVisible);
        item.classList.toggle('active', isActive);
    });
});
