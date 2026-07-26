// ===============================
// Website Desa Rejoagung
// main.js
// ===============================

// Navbar Active
const currentPage = window.location.pathname.split("/").pop();

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    const href = link.getAttribute("href");

    if (href === currentPage) {
        link.classList.add("active");
    }

});


// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// Back To Top Button
const btnTop = document.createElement("button");

btnTop.innerHTML = "↑";

btnTop.id = "btnTop";

btnTop.style.position = "fixed";
btnTop.style.bottom = "20px";
btnTop.style.right = "20px";
btnTop.style.display = "none";
btnTop.style.width = "45px";
btnTop.style.height = "45px";
btnTop.style.border = "none";
btnTop.style.borderRadius = "50%";
btnTop.style.background = "#198754";
btnTop.style.color = "#fff";
btnTop.style.fontSize = "20px";
btnTop.style.cursor = "pointer";
btnTop.style.zIndex = "999";

document.body.appendChild(btnTop);

window.addEventListener("scroll", () => {

    if (window.scrollY > 250) {

        btnTop.style.display = "block";

    } else {

        btnTop.style.display = "none";

    }

});

btnTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// Tahun Otomatis Footer
const year = new Date().getFullYear();

const footerYear = document.getElementById("year");

if (footerYear) {

    footerYear.textContent = year;

}


// Animasi Fade In
const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll(".card, section").forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});