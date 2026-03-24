const slider = document.querySelector('#mySlider');

if (slider) {
  new bootstrap.Carousel(slider, {
    interval: 3000,
    pause: false
  });
}