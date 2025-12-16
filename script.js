 // Animasi JUDUL
    gsap.from(".judul", {
        y: -150,
        opacity: 0,
        duration: 2,
        ease: "bounce.out"
    });

    // Animasi MAKER (muncul setelah judul)
    gsap.from(".maker", {
        y: 40,           // naik dari bawah
        opacity: 0,
        duration: 1,
        delay: 0.9,      // muncul setelah judul animasi
        ease: "power3.out"
    });

    gsap.from(".btn", {
        y: 40,           // naik dari bawah
        opacity: 0,
        duration: 2,
        delay: 1.5,      // muncul setelah judul animasi
        ease: "power3.out"
    });



const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});





    // Animasi untuk Opening to Header
    document.addEventListener("DOMContentLoaded", () => {

        const tl = gsap.timeline({ defaults: { ease: "power4.inOut" } });

        document.getElementById("btnStart").addEventListener("click", function(e) {
            e.preventDefault();

            tl.to(".opening", {
                duration: 2,
                y: "-100%",
            })
            .add(() => {
                document.getElementById("opening").classList.add("hide");

                document.querySelector("#container").scrollIntoView({
                    behavior: "smooth"
                });
            });

        });

    });



    // Animasi untuk Scroll diven horizontal yang di Header


const track = document.querySelector(".marquee-track");
const marquee = document.querySelector(".marquee");

window.addEventListener("scroll", () => {
  const rect = marquee.getBoundingClientRect();

  // saat marquee mulai masuk viewport
  const progress = Math.max(0, window.innerHeight - rect.top);

  track.style.transform = `translateX(${-progress * 0.5}px)`;
});








