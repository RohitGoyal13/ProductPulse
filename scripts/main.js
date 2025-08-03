const playBtn = document.getElementById('play-button');
  const video = document.getElementById('feature-video');
  const cover = document.getElementById('video-cover');

  playBtn.addEventListener('click', function () {
    cover.style.display = 'none';
    video.style.display = 'block';
    video.play();
  });