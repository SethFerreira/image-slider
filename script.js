const nextButton = document.querySelector('.btn-next');
const prevButton = document.querySelector('.btn-prev');
const sliderImage = document.querySelector('.slider-image img');
const imageNumber = document.querySelector('.image-number');
const figcaption = document.querySelector('.slider-image figcaption');

const images = [
    {
        src: './img/1.jpg',
        alt: 'Photo of a woman sitting on a boat spreading her arms',
        number: '1',
        caption: 'Photo by Te lensFix'
    },
    {
        src: './img/2.jpg',
        alt: 'View of tourist resort',
        number: '2',
        caption: 'Photo by Thorsten technoman'
    },
    {
        src: './img/3.jpg',
        alt: 'Coconut palm trees beside calm lake silhouette',
        number: '3',
        caption: 'Photo by Recal Media'
    },
    {
        src: './img/4.jpg',
        alt: 'Man and woman walks on dock',
        number: '4',
        caption: 'Photo by Asad Photo Maldives'
    },
    {
        src: './img/5.jpg',
        alt: 'Rear view of man sitting on rock by sea',
        number: '5',
        caption: 'Photo by Riccardo'
    },
    {
        src: './img/6.jpg',
        alt: 'Orange powerboat between medium rise buildings',
        number: '6',
        caption: 'Photo by Pixabay'
    }
]
const currentImage = index => {
    const image = images[index];
    sliderImage.src = image.src;
    sliderImage.alt = image.alt;
    imageNumber.textContent = image.number;
    figcaption.textContent = image.caption;
}

let currentIndex = 0;

nextButton.addEventListener('click', () => {
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    currentImage(currentIndex);
});

prevButton.addEventListener('click', () => {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    currentImage(currentIndex);
});