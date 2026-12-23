const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if(menuToggle && mainNav){
    menuToggle.addEventListener("click", function() {
        const isOpen = mainNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded",isOpen);
    });

}
const form = document.querySelector(".contact-form");

if (form) {
    const status = document.querySelector(".form-status");

    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        status.textContent = "Sending...";

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" }
            });

            if (response.ok) {
                status.textContent = "Thanks! We'll be in touch soon.";
                form.reset();
            } else {
                const data = await response.json();
                console.log("Formspree said:", data);
                status.textContent = "Something went wrong. Please call us at (404) 913-4061.";
            }
        } catch (error) {
            console.log("Error:", error);
            status.textContent = "Couldn't connect. Please call us at (404) 913-4061.";
        }
    });
}

const slides = document.querySelectorAll(".slide");

if (slides.length > 1) {
    let current = 0;

    setInterval(function () {
        const next = (current + 1) % slides.length;

        slides.forEach(function (slide) {
            slide.classList.remove("previous");
        });

        slides[current].classList.remove("active");
        slides[current].classList.add("previous");
        slides[next].classList.add("active");

        current = next;
    }, 7000);
}
