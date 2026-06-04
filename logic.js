const video = document.querySelector(".auto-video");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      video.play();
    } else {
      video.pause();
    }
  });
}, { threshold: 0.6 });

observer.observe(video);


const questions = document.querySelectorAll(".faq-question");

questions.forEach(q => {
  q.addEventListener("click", () => {
    const item = q.parentElement;

    item.classList.toggle("active");

    const icon = q.querySelector(".icon");
    icon.textContent = item.classList.contains("active") ? "−" : "+";
  });
});

document.getElementById("whatsappForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const message = document.getElementById("message").value;

  const finalMessage =
`New Appointment Request

Name: ${name}
Phone: ${phone}
Message: ${message}`;

  const whatsappNumber = "8805073386"; // apna number dal

  const url = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(finalMessage);

  window.open(url, "_blank");
});
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});