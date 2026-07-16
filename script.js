hamburger.addEventListener("click", () => {

    hamburger.classList.toggle("active");
    navbar.classList.toggle("active");

    document.body.classList.toggle("menu-open");

});
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        hamburger.classList.remove("active");
    });
});
const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    reveals.forEach(section => {

        const windowHeight = window.innerHeight;

        const top = section.getBoundingClientRect().top;

        if(top < windowHeight - 120){

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();
const form = document.querySelector(".reservation-form");

if (form) {

    form.addEventListener("submit", function(e){

        e.preventDefault();

        alert("🎉 Thank you! Your reservation request has been received.");

        form.reset();

    });

}
/* ===========================
   GALLERY LIGHTBOX
=========================== */

const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeLightbox = document.querySelector(".close-lightbox");

if (galleryImages.length && lightbox && lightboxImg && closeLightbox) {

    galleryImages.forEach(image => {

        image.addEventListener("click", () => {

            lightbox.classList.add("active");

            lightboxImg.src = image.src;

            lightboxImg.alt = image.alt;

        });

    });

    closeLightbox.addEventListener("click", () => {

        lightbox.classList.remove("active");

    });

    lightbox.addEventListener("click", (e) => {

        if (e.target === lightbox) {

            lightbox.classList.remove("active");

        }

    });

    
}
document.addEventListener("keydown", function(e){

    if(e.key === "Escape"){

        lightbox.classList.remove("active");

    }

});

/* ===========================
   SCROLL TO TOP
=========================== */

const scrollBtn = document.getElementById("scrollTopBtn");

if(scrollBtn){

    window.addEventListener("scroll", () => {

        if(window.scrollY > 300){

            scrollBtn.style.display = "block";

        }else{

            scrollBtn.style.display = "none";

        }

    });

    scrollBtn.addEventListener("click", () => {

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}