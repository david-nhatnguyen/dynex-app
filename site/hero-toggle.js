(() => {
  // <stdin>
  document.addEventListener("DOMContentLoaded", () => {
    const prototypeView = document.getElementById("prototype-view");
    const productionView = document.getElementById("production-view");
    const prototypePanel = document.getElementById("prototype-panel");
    const productionPanel = document.getElementById("production-panel");
    const imgHero = document.getElementById("hero-img");
    if (!prototypeView || !productionView || !prototypePanel || !productionPanel || !imgHero) return;
    const currentSrc = imgHero.src;
    prototypeView.addEventListener("click", () => {
      prototypePanel.classList.remove("hidden");
      productionPanel.classList.add("hidden");
      prototypeView.classList.add("selected");
      productionView.classList.remove("selected");
      imgHero.src = currentSrc;
    });
    productionView.addEventListener("click", () => {
      productionPanel.classList.remove("hidden");
      prototypePanel.classList.add("hidden");
      productionView.classList.add("selected");
      prototypeView.classList.remove("selected");
      imgHero.src = "/cdn/images.ctfassets.net/q2hzfkp3j57e/r3XIhElPXySoT34SHv32R/5942cb7e17b96ea4c306041b92cf9c36/hero_production_orders.webp";
    });
  });
})();
