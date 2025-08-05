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
