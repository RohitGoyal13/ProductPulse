const playBtn = document.getElementById('play-button');
  const video = document.getElementById('feature-video');
  const cover = document.getElementById('video-cover');

  playBtn.addEventListener('click', function () {
    cover.style.display = 'none';
    video.style.display = 'block';
    video.play();
  });


  document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contact-form');
  const modal = document.getElementById('success-modal');
  const closeModalBtn = document.getElementById('close-modal');

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // prevent page reload

    // Check for validity
    if (form.checkValidity()) {
      modal.style.display = 'flex';     
      document.body.classList.add('no-scroll'); 
      form.reset(); 
    } else {
      form.reportValidity(); 
    }
  });

  closeModalBtn.addEventListener('click', function () {
    modal.style.display = 'none';             
    document.body.classList.remove('no-scroll');  
  });
});


const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.dot img');
let currentIndex = 0;
const slideInterval = 5000; // 5 seconds

const activeDotSrc = "assets/JoshTech/Page-2/master button.png";
const inactiveDotSrc = "assets/JoshTech/Page-2/master-button.png"; 

function showSlide(index) {
  
  slides.forEach((slide) => slide.classList.remove('active'));
  
  slides[index].classList.add('active');

  
  dots.forEach((dot, i) => {
    dot.src = (i === index) ? activeDotSrc : inactiveDotSrc;
  });

  currentIndex = index;
}

function nextSlide() {
  let nextIndex = (currentIndex + 1) % slides.length;
  showSlide(nextIndex);
}

let autoSlide = setInterval(nextSlide, slideInterval);

document.querySelectorAll('.dot').forEach((dot, index) => {
  dot.addEventListener('click', () => {
    clearInterval(autoSlide);
    showSlide(index);
    autoSlide = setInterval(nextSlide, slideInterval); // restart auto
  });
});

showSlide(0);

