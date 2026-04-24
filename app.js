// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const stickyCta = document.getElementById('stickyCta');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Navbar shadow
  navbar.classList.toggle('scrolled', scrollY > 20);

  // Sticky CTA — show after hero
  const heroHeight = document.querySelector('.hero').offsetHeight;
  stickyCta.classList.toggle('visible', scrollY > heroHeight * 0.6);
}, { passive: true });

// ===== INTERSECTION OBSERVER (entrance animations) =====
const animatedEls = document.querySelectorAll('.animate-fade-up, .animate-slide-up');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

animatedEls.forEach(el => observer.observe(el));

// ===== NOTIFY FORM =====
const notifyBtn = document.querySelector('.notify-btn');
const notifyInput = document.querySelector('.notify-input');

if (notifyBtn && notifyInput) {
  notifyBtn.addEventListener('click', () => {
    const email = notifyInput.value.trim();
    if (!email || !email.includes('@')) {
      notifyInput.style.borderColor = '#ef9a9a';
      notifyInput.placeholder = 'Please enter a valid email';
      return;
    }
    notifyBtn.textContent = '✅ Notified!';
    notifyBtn.style.background = 'linear-gradient(135deg, #388e3c, #66bb6a)';
    notifyInput.value = '';
    notifyInput.placeholder = 'You\'re on the list!';
    notifyInput.disabled = true;
    notifyBtn.disabled = true;
  });
}

// ===== APK DOWNLOAD BUTTON =====
const apkBtn = document.getElementById('apkBtn');
if (apkBtn) {
  apkBtn.addEventListener('click', (e) => {
    e.preventDefault();
    apkBtn.textContent = '⏳ Preparing download...';
    setTimeout(() => {
      apkBtn.textContent = '✅ Download Started!';
      apkBtn.style.background = 'linear-gradient(135deg, #1b5e20, #388e3c)';
      // Replace the URL below with your actual APK link
      const APK_URL = 'https://your-download-link-here.apk';
      const a = document.createElement('a');
      a.href = APK_URL;
      a.download = 'PureMilk.apk';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }, 1200);
  });
}

// ===== SMOOTH SCROLL for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== MILK CARD HOVER PULSE =====
document.querySelectorAll('.milk-card').forEach((card, i) => {
  card.style.animationDelay = `${i * 0.15}s`;
  card.classList.add('pulse-ready');
});
