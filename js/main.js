// Navbar responsive toggle
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navMenu.classList.remove("open"));
});

// Carrusel
const slides = document.querySelectorAll(".carousel-slide");
const dotsContainer = document.getElementById("carouselDots");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
let currentSlide = 0;

slides.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.addEventListener("click", () => goToSlide(index));
  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll("button");

function goToSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
nextBtn.addEventListener("click", () => goToSlide(currentSlide + 1));

goToSlide(0);
setInterval(() => goToSlide(currentSlide + 1), 5000);

// Formulario de contacto
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    showFeedback("Completa todos los campos.", "error");
    return;
  }

  if (!emailRegex.test(email)) {
    showFeedback("Ingresa un correo válido.", "error");
    return;
  }

  showFeedback(`Gracias ${name}, tu mensaje fue enviado.`, "success");
  contactForm.reset();
});

function showFeedback(text, type) {
  formFeedback.textContent = text;
  formFeedback.className = `form-feedback ${type}`;
}

// Chatbot
const chatbotToggle = document.getElementById("chatbotToggle");
const chatbotClose = document.getElementById("chatbotClose");
const chatbotWindow = document.getElementById("chatbotWindow");
const chatbotForm = document.getElementById("chatbotForm");
const chatbotInput = document.getElementById("chatbotInput");
const chatbotMessages = document.getElementById("chatbotMessages");

const chatbotResponses = [
  { keywords: ["hola", "buenas"], reply: "¡Hola! Soy el asistente de TechUAH. ¿En qué puedo ayudarte?" },
  { keywords: ["horario", "hora"], reply: "Atendemos de lunes a viernes de 8:00am a 8:00pm." },
  { keywords: ["ubicacion", "ubicación", "direccion", "dirección", "donde"], reply: "Estamos en la Universidad Alejandro Humboldt, Caracas. Revisa el mapa más abajo." },
  { keywords: ["servicio", "servicios", "producto", "productos"], reply: "Ofrecemos venta de equipos, soporte técnico, cursos de programación, desarrollo a medida y asesoría IT." },
  { keywords: ["contacto", "correo", "telefono", "teléfono"], reply: "Puedes escribirnos desde la sección de Contacto de esta página." },
  { keywords: ["gracias"], reply: "¡Con gusto! Cualquier otra duda, aquí estoy." },
];

chatbotToggle.addEventListener("click", () => {
  chatbotWindow.classList.toggle("open");
  if (chatbotMessages.children.length === 0) {
    addMessage("¡Hola! ¿En qué puedo ayudarte hoy?", "bot");
  }
});

chatbotClose.addEventListener("click", () => {
  chatbotWindow.classList.remove("open");
});

chatbotForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = chatbotInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  chatbotInput.value = "";

  const reply = getChatbotReply(text);
  setTimeout(() => addMessage(reply, "bot"), 400);
});

function getChatbotReply(text) {
  const lowerText = text.toLowerCase();
  const match = chatbotResponses.find((item) =>
    item.keywords.some((keyword) => lowerText.includes(keyword))
  );
  return match ? match.reply : "No tengo una respuesta para eso, pero puedes escribirnos por la sección de Contacto.";
}

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.className = `msg ${sender}`;
  msg.textContent = text;
  chatbotMessages.appendChild(msg);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}
