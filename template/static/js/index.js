/* ============================================================
   Page interactions
   - Initializes the results carousel (bulma-carousel)
   - Initializes any sliders (bulma-slider)
   No jQuery required.
============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  // Results carousel. Adjust options to taste.
  if (window.bulmaCarousel && document.getElementById('results-carousel')) {
    bulmaCarousel.attach('#results-carousel', {
      slidesToScroll: 1,
      slidesToShow: 1,
      loop: true,
      infinite: true,
      autoplay: true,
      autoplaySpeed: 4000,
      pauseOnHover: true,
    });
  }

  // Sliders (optional). Any element with class "slider" is initialized.
  if (window.bulmaSlider) {
    bulmaSlider.attach();
  }
});
