// =====================================
// SETTINGS
// =====================================

// كلمة المرور
const PASSWORD = "9/11/2010";

// تاريخ بداية الحكاية
const startDate = new Date(2026, 10, 12, 0, 0, 0);

// عناصر الموقع
const loginScreen = document.getElementById("loginScreen");

const loginForm = document.getElementById("loginForm");

const passwordInput = document.getElementById("passwordInput");

const loginError = document.getElementById("loginError");

const website = document.getElementById("website");

const loader = document.getElementById("loader");

const music = document.getElementById("backgroundMusic");

// =====================================
// FLOATING PARTICLES
// =====================================

const floatingElements = document.getElementById("floatingElements");

function createParticles() {
  const particleCount = 90;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("span");

    particle.className = "particle";

    const size = Math.random() * 5 + 2;

    const position = Math.random() * 100;

    const duration = Math.random() * 20 + 12;

    const delay = Math.random() * 20;

    particle.style.width = `${size}px`;

    particle.style.height = `${size}px`;

    particle.style.left = `${position}%`;

    particle.style.animationDuration = `${duration}s`;

    particle.style.animationDelay = `-${delay}s`;

    particle.style.opacity = Math.random() * 0.35 + 0.1;

    floatingElements.appendChild(particle);
  }
}

createParticles();

// =====================================
// PASSWORD VISIBILITY
// =====================================

const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {
  const icon = togglePassword.querySelector("i");

  if (passwordInput.type === "password") {
    passwordInput.type = "text";

    icon.className = "fa-solid fa-eye-slash";
  } else {
    passwordInput.type = "password";

    icon.className = "fa-solid fa-eye";
  }
});

// =====================================
// LOGIN
// =====================================

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const enteredPassword = passwordInput.value;

  if (enteredPassword === PASSWORD) {
    loginError.classList.remove("show");

    // إخفاء تسجيل الدخول
    loginScreen.classList.add("hide");

    // إظهار شاشة التحميل
    loader.classList.add("show");

    // إظهار الموقع
    website.classList.add("active");

    // تشغيل الموسيقى بعد تفاعل المستخدم
    music
      .play()
      .then(() => {
        updateMusicIcon(true);
      })
      .catch(() => {
        updateMusicIcon(false);
      });

    // إخفاء شاشة التحميل
    setTimeout(() => {
      loader.classList.remove("show");

      loader.classList.add("hide");

      loginScreen.style.display = "none";

      // تشغيل أنيميشن الظهور
      revealElements();
    }, 1000);
  } else {
    loginError.classList.add("show");

    passwordInput.value = "";

    passwordInput.focus();
  }
});

// =====================================
// DARK / LIGHT MODE
// =====================================

const themeBtn = document.getElementById("themeBtn");

const themeIcon = themeBtn.querySelector("i");

const root = document.documentElement;

// استعادة الوضع المحفوظ
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  root.classList.add("light-mode");

  updateThemeIcon();
}

function updateThemeIcon() {
  if (root.classList.contains("light-mode")) {
    themeIcon.className = "fa-solid fa-moon";
  } else {
    themeIcon.className = "fa-solid fa-sun";
  }
}

themeBtn.addEventListener("click", () => {
  root.classList.toggle("light-mode");

  if (root.classList.contains("light-mode")) {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }

  updateThemeIcon();
});

// =====================================
// MUSIC CONTROL
// =====================================

const musicBtn = document.getElementById("musicBtn");

const musicIcon = musicBtn.querySelector("i");

function updateMusicIcon(isPlaying) {
  if (isPlaying) {
    musicIcon.className = "fa-solid fa-volume-high";
  } else {
    musicIcon.className = "fa-solid fa-volume-xmark";
  }
}

musicBtn.addEventListener("click", () => {
  if (music.paused) {
    music
      .play()
      .then(() => {
        updateMusicIcon(true);
      })
      .catch(() => {
        updateMusicIcon(false);
      });
  } else {
    music.pause();

    updateMusicIcon(false);
  }
});

// =====================================
// REVEAL ANIMATION
// =====================================

function revealElements() {
  const elements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");

          observer.unobserve(entry.target);
        }
      });
    },

    {
      threshold: 0.12,
    },
  );

  elements.forEach((element) => {
    observer.observe(element);
  });
}

// =====================================
// COUNTER
// =====================================

function updateCounter() {
  const now = new Date();

  const difference = now - startDate;

  if (difference < 0) return;

  const totalSeconds = Math.floor(difference / 1000);

  const days = Math.floor(totalSeconds / 86400);

  const hours = Math.floor((totalSeconds % 86400) / 3600);

  const minutes = Math.floor((totalSeconds % 3600) / 60);

  const seconds = totalSeconds % 60;

  document.getElementById("days").textContent = days;

  document.getElementById("hours").textContent = String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent = String(minutes).padStart(
    2,
    "0",
  );

  document.getElementById("seconds").textContent = String(seconds).padStart(
    2,
    "0",
  );
}

updateCounter();

setInterval(updateCounter, 1000);

// =====================================
// MESSAGE TYPING
// =====================================

const showMessage = document.getElementById("showMessage");

const typingText = document.getElementById("typingText");

const message = `
عايز أقولك إن وجودك في حياتي حاجة جميلة جدًا.

يمكن مش بعرف أعبّر عن كل اللي جوايا بالكلام،
لكن أتمنى دايمًا تعرفي إنك شخص غالي ومميز.

أتمنى أشوفك دايمًا مبسوطة،
وتحققي كل حاجة نفسك فيها،
وتفضلي محتفظة بروحك الجميلة.

شكرًا على كل لحظة حلوة،
وكل تفصيلة خلت الحكاية أجمل.

ربنا يسعد قلبك دايمًا يا توتا. ♡
`;

let typingStarted = false;

showMessage.addEventListener("click", () => {
  if (typingStarted) return;

  typingStarted = true;

  showMessage.style.display = "none";

  let index = 0;

  function typeWriter() {
    if (index < message.length) {
      typingText.textContent += message[index];

      index++;

      setTimeout(typeWriter, 45);
    }
  }

  typeWriter();
});

// =====================================
// SURPRISE
// =====================================

const surpriseBtn = document.getElementById("surpriseBtn");

const surpriseText = document.getElementById("surpriseText");

surpriseBtn.addEventListener("click", () => {
  surpriseText.classList.toggle("hidden");

  if (surpriseText.classList.contains("hidden")) {
    surpriseBtn.innerHTML = `
      اكتشفي المفاجأة
      <i class="fa-solid fa-wand-magic-sparkles"></i>
    `;
  } else {
    surpriseBtn.innerHTML = `
      <i class="fa-solid fa-heart"></i>
      مفاجأتك الجميلة
    `;
  }
});

// =====================================
// BACK TO TOP
// =====================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,

    behavior: "smooth",
  });
});
