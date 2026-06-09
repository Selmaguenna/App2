document.addEventListener('DOMContentLoaded', () => {

  /* ===== Preloader ===== */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
      setTimeout(() => { preloader.style.display = 'none'; }, 600);
    }, 2000);
  });

  /* ===== Navbar Scroll Effect ===== */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  /* ===== Hamburger Menu ===== */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close nav on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });

  /* ===== Back to Top ===== */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ===== Sparkle Canvas ===== */
  const canvas = document.getElementById('sparkleCanvas');
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const sparkles = [];
  const SPARKLE_COUNT = 80;
  const shapes = ['+', '·', '✦', '✧', '⋆', '✿'];

  class Sparkle {
    constructor() {
      this.reset(true);
    }

    reset(initial) {
      this.x = Math.random() * canvas.width;
      this.y = initial
        ? Math.random() * canvas.height
        : canvas.height + Math.random() * 100;
      this.size = Math.random() * 8 + 2;
      this.speed = Math.random() * 0.5 + 0.15;
      this.opacity = Math.random() * 0.7 + 0.3;
      this.opacityDir = Math.random() > 0.5 ? 1 : -1;
      this.opacitySpeed = Math.random() * 0.008 + 0.003;
      this.wobble = Math.random() * Math.PI * 2;
      this.wobbleSpeed = Math.random() * 0.02 + 0.005;
      this.shape = shapes[Math.floor(Math.random() * shapes.length)];
      this.hue = Math.random() < 0.5
        ? Math.random() * 30 + 330
        : Math.random() * 30 + 260;
    }

    update() {
      this.y -= this.speed;
      this.wobble += this.wobbleSpeed;
      this.x += Math.sin(this.wobble) * 0.3;
      this.opacity += this.opacityDir * this.opacitySpeed;
      if (this.opacity >= 0.9) this.opacityDir = -1;
      if (this.opacity <= 0.15) this.opacityDir = 1;
      if (this.y < -20) {
        this.reset(false);
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = `hsla(${this.hue}, 70%, 75%, ${this.opacity})`;
      ctx.font = `${this.size}px sans-serif`;
      ctx.translate(this.x, this.y);
      ctx.rotate(this.wobble * 0.5);
      ctx.fillText(this.shape, 0, 0);
      ctx.restore();
    }
  }

  for (let i = 0; i < SPARKLE_COUNT; i++) {
    sparkles.push(new Sparkle());
  }

  function animateSparkles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    sparkles.forEach(s => {
      s.update();
      s.draw();
    });
    requestAnimationFrame(animateSparkles);
  }
  animateSparkles();

  /* ===== Floating Hearts Generator ===== */
  const heartsContainer = document.getElementById('floatingHearts');
  const heartEmojis = ['💕', '💖', '💗', '💝', '💘', '🩷', '🌸', '🎀', '✨', '💫', '🌟'];

  function createFloatingHeart() {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.bottom = '-30px';
    heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
    const duration = Math.random() * 6 + 6;
    heart.style.animationDuration = duration + 's';
    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, duration * 1000);
  }

  setInterval(createFloatingHeart, 800);
  for (let i = 0; i < 8; i++) {
    setTimeout(createFloatingHeart, i * 300);
  }

  /* ===== Click Sparkle Effect ===== */
  document.addEventListener('click', (e) => {
    const sparkleEl = document.createElement('span');
    sparkleEl.textContent = '✨';
    sparkleEl.style.cssText = `
      position: fixed;
      left: ${e.clientX}px;
      top: ${e.clientY}px;
      pointer-events: none;
      z-index: 9999;
      font-size: 1.5rem;
      animation: clickSparkle 0.8s ease-out forwards;
    `;
    document.body.appendChild(sparkleEl);
    setTimeout(() => sparkleEl.remove(), 800);
  });

  // Add keyframes for click sparkle
  const clickStyle = document.createElement('style');
  clickStyle.textContent = `
    @keyframes clickSparkle {
      0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
      100% { transform: translate(-50%, -200%) scale(0) rotate(180deg); opacity: 0; }
    }
  `;
  document.head.appendChild(clickStyle);

  /* ===== Mascot Click Interaction ===== */
  document.querySelectorAll('.mascot').forEach(mascot => {
    mascot.addEventListener('click', () => {
      const burst = ['💕', '💖', '💗', '✨', '⭐', '🌸'];
      for (let i = 0; i < 6; i++) {
        const particle = document.createElement('span');
        particle.textContent = burst[i];
        particle.style.cssText = `
          position: absolute;
          left: 50%;
          top: 50%;
          pointer-events: none;
          z-index: 100;
          font-size: 1.2rem;
          animation: mascotBurst 0.8s ease-out forwards;
          --angle: ${i * 60}deg;
        `;
        mascot.appendChild(particle);
        setTimeout(() => particle.remove(), 800);
      }
    });
  });

  const mascotBurstStyle = document.createElement('style');
  mascotBurstStyle.textContent = `
    @keyframes mascotBurst {
      0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
      100% { transform: translate(calc(-50% + cos(var(--angle)) * 50px), calc(-50% + sin(var(--angle)) * 50px)) scale(0); opacity: 0; }
    }
  `;
  document.head.appendChild(mascotBurstStyle);

  /* ===== Contact Form Submit ===== */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '💖 Sent with Love! ✨';
      btn.style.background = 'linear-gradient(135deg, #ff85b3, #ff6b9d)';
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        contactForm.reset();
      }, 2500);
    });
  }

  /* ===== Diary Love Button ===== */
  document.querySelectorAll('.entry-footer .btn-tiny').forEach(btn => {
    btn.addEventListener('click', function() {
      const heartsSpan = this.nextElementSibling;
      if (heartsSpan) {
        const match = heartsSpan.textContent.match(/(\d+)/);
        if (match) {
          const count = parseInt(match[0]) + 1;
          heartsSpan.textContent = heartsSpan.textContent.replace(/\d+/, count);
        }
      }
      this.textContent = '💖 Loved!';
      this.style.background = 'linear-gradient(135deg, #ff6b9d, #e8356b)';
      setTimeout(() => {
        this.textContent = '♥ Love';
        this.style.background = '';
      }, 1500);
    });
  });

  /* ===== Smooth reveal on scroll ===== */
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  };

  const observer = new IntersectionObserver(revealCallback, observerOptions);

  document.querySelectorAll(
    '.about-card, .collection-item, .diary-entry, .gallery-item'
  ).forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
    observer.observe(el);
  });

});
