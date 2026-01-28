// // SLIDER LOGIC
// const slider = document.getElementById('slider');
// const prevBtn = document.getElementById('prevBtn');
// const nextBtn = document.getElementById('nextBtn');

// let index = 0;
// const slides = slider.children.length;

// function showSlide(i) {
//     if (i < 0) index = slides - 1;
//     else if (i >= slides) index = 0;
//     else index = i;

//     slider.style.transform = `translateX(-${index * 1100}px)`;
// }

// prevBtn.addEventListener('click', () => showSlide(index - 1));
// nextBtn.addEventListener('click', () => showSlide(index + 1));

// // Auto-slide every 5s
// setInterval(() => {
//     showSlide(index + 1);
// }, 5000);

// // Initial display
// showSlide(0);

// const slider = document.getElementById("slider");
// const prevBtn = document.getElementById("prevBtn");
// const nextBtn = document.getElementById("nextBtn");

// let index = 0;

// function updateSlider() {
//     const width = window.innerWidth;
//     slider.style.transform = `translateX(-${index * width}px)`;
// }

// function showSlide(i) {
//     const totalSlides = slider.children.length;
//     index = (i + totalSlides) % totalSlides;
//     updateSlider();
// }

// // Event Listeners
// prevBtn.addEventListener("click", () => showSlide(index - 1));
// nextBtn.addEventListener("click", () => showSlide(index + 1));
// window.addEventListener("resize", updateSlider); // handle screen resize
// window.addEventListener("load", updateSlider); // initial layout


const slider = document.getElementById("slider");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let index = 0;

function updateSlider() {
    const width = window.innerWidth;
    slider.style.transform = `translateX(-${index * width}px)`;
}

function showSlide(i) {
    const totalSlides = slider.children.length;
    index = (i + totalSlides) % totalSlides;
    updateSlider();
}

// Event Listeners
prevBtn.addEventListener("click", () => showSlide(index - 1));
nextBtn.addEventListener("click", () => showSlide(index + 1));
window.addEventListener("resize", updateSlider);
window.addEventListener("load", updateSlider);

// Optional auto-slide
setInterval(() => {
    showSlide(index + 1);
}, 5000);
