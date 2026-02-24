document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let error = document.getElementById("error");

  if (name === "" || email === "") {
    error.textContent = "Completa todos los campos";
  } else {
    error.textContent = "Formulario enviado con éxito";
    error.style.color = "green";
  }
});

const busqInput = document.querySelector(".busq input");
const msjBusq = document.getElementById("msjBusq");
if (busqInput) {
  const avisar = () => {
    if (!msjBusq) return;
    msjBusq.textContent = "Próximamente en funcionamiento";
    msjBusq.classList.add("ver");
  };

  busqInput.addEventListener("focus", avisar);
  busqInput.addEventListener("click", avisar);
}

const btn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  btn.style.display = window.scrollY > 200 ? "block" : "none";
});

btn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const slides = Array.from(document.querySelectorAll(".port-img"));
const prevArrow = document.querySelector(".port-fle.izq");
const nextArrow = document.querySelector(".port-fle.der");
let currentSlide = 0;
let slideTimer = null;

const setSlide = (index) => {
  slides.forEach((slide, i) => {
    slide.classList.toggle("act", i === index);
  });
  currentSlide = index;
};

const nextSlide = () => {
  if (!slides.length) return;
  const nextIndex = (currentSlide + 1) % slides.length;
  setSlide(nextIndex);
};

const prevSlide = () => {
  if (!slides.length) return;
  const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
  setSlide(prevIndex);
};

const startCarousel = () => {
  if (!slides.length) return;
  if (slideTimer) clearInterval(slideTimer);
  slideTimer = setInterval(nextSlide, 5000);
};

if (slides.length) {
  startCarousel();

  if (nextArrow) {
    nextArrow.addEventListener("click", () => {
      nextSlide();
      startCarousel();
    });
  }

  if (prevArrow) {
    prevArrow.addEventListener("click", () => {
      prevSlide();
      startCarousel();
    });
  }
}
