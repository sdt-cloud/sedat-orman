/**
 * =========================================
 * sedatorman.me - Core Interactive Engine
 * Author: Sedat Orman
 * =========================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Init Modules
  initHeaderScroll();
  initMobileNav();
  initTypewriter();
  initScrollAnimations();
  initTerminal();
  initContactForm();
  updateLocalTime();
  setInterval(updateLocalTime, 1000);
});

/**
 * 1. Sticky Navigation & Scroll Highlighting
 */
function initHeaderScroll() {
  const header = document.querySelector('.header');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // 1.1 Sticky Header background toggle
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // 1.2 Active section indicator
    let currentId = '';
    const scrollPos = window.scrollY + 120; // offset for nav

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;

      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });
}

/**
 * 2. Responsive Mobile Menu
 */
function initMobileNav() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const links = document.querySelectorAll('.nav-link');

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('mobile-open');
    const isOpen = navMenu.classList.contains('mobile-open');
    toggleBtn.innerHTML = isOpen ? '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"/></svg>' : '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
  });

  // Close when link is clicked
  links.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('mobile-open');
      toggleBtn.innerHTML = '<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
    });
  });
}

/**
 * 3. Typewriter Effect
 */
function initTypewriter() {
  const element = document.querySelector('.typewriter');
  if (!element) return;

  const roles = [
    'Full Stack Web Developer.',
    'Python AI Specialist.',
    'Cloud Systems Automator.',
    'Software Engineer.'
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let delay = 120;

  function type() {
    const currentRole = roles[roleIdx];
    
    if (isDeleting) {
      element.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      delay = 60;
    } else {
      element.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      delay = 100;
    }

    if (!isDeleting && charIdx === currentRole.length) {
      isDeleting = true;
      delay = 2000; // Pause at end of word
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 500; // Pause before typing next word
    }

    setTimeout(type, delay);
  }

  type();
}

/**
 * 4. Intersection Observer for Scroll Animations & Skills Load
 */
function initScrollAnimations() {
  // 4.1 Simple fade-in animation
  const animatedElements = document.querySelectorAll('.fade-in-section');
  
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => observer.observe(el));

  // 4.2 Skills Progress Bar trigger
  const skillsSection = document.getElementById('skills');
  const progressBars = document.querySelectorAll('.skill-progress');

  if (skillsSection && progressBars.length > 0) {
    const skillsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          progressBars.forEach(bar => {
            const val = bar.getAttribute('data-percent');
            bar.style.width = `${val}%`;
          });
          skillsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    skillsObserver.observe(skillsSection);
  }
}

/**
 * 5. Interactive Dev Terminal
 */
function initTerminal() {
  const terminalBody = document.querySelector('.terminal-body');
  const outputContainer = document.querySelector('.terminal-output');
  const inputField = document.querySelector('.terminal-input-field');

  if (!terminalBody || !inputField || !outputContainer) return;

  // Auto-focus terminal on click inside terminal body
  terminalBody.addEventListener('click', () => {
    inputField.focus();
  });

  // Keep focus on init
  inputField.focus();

  // Command History
  const history = [];
  let historyIdx = -1;

  // Commands List
  const commands = {
    help: () => {
      return `Available terminal commands:
  -------------------------------------------------------------
  whoami   - Display information about Sedat Orman.
  projects - Detailed overview of currently featured projects.
  skills   - List programming and technology competencies.
  github   - List active public repos under "sdt-cloud".
  contact  - Print primary contact gateways.
  clear    - Clear console display logs.
  help     - Display this command dictionary.`;
    },
    whoami: () => {
      return `[NAME]: Sedat Orman
[ROLE]: Software Architect & AI Integration Specialist
[BIO ]: Dynamic developer dedicated to engineering high-speed automation 
        pipelines and robust web architectures. Specializes in clean Python 
        logic, system optimization, and modern responsive cloud engines.
[LOC ]: Istanbul, Turkey (GMT+3)
[WEB ]: sedatorman.me | nedir.me`;
    },
    projects: () => {
      return `ACTIVE FEATURED PROJECTS:
  -------------------------------------------------------------
  [1] WEALTH HORIZON (Investment Simulator)
      - Cyberpunk-themed compound interest simulator with real-time SVG charts.
      
  [2] AI VIDEO BOT (Automation)
      - Python-driven multi-media synthesizer. Speech, dynamic pacing, SFX.
      
  [3] NEDIR.ME (Web App)
      - High-performance Q&A portal built for speed & responsive discovery.
      
  [4] POMODORO TIMER (Cloud Web)
      - A glassmorphic Pomodoro tracker built to maximize productivity.
      
  [5] HAVA DURUMU APP (Meteorological Web)
      - Dynamic forecast portal showing geological meteorological charts.
      
  [6] CALCULATOR APP (Python App)
      - Retro-styled advanced calculation application with custom solvers.`;
    },
    skills: () => {
      return `TECHNICAL SKILLS & COMPETENCIES:
  -------------------------------------------------------------
  [SOFTWARE & GAME ENGINEERING]
  - C# & Unity Engine           [=================== ] 90%
  - Object-Oriented Design      [====================] 92%
  - Performance Tuning          [=================   ] 85%
  
  [AI & AUTOMATION]
  - Python Pipelines            [====================] 92%
  - Audio & Video Synthesis     [==================  ] 88%
  - Database Eng (Postgres)     [=================   ] 85%
  
  [WEB ENGINEERING]
  - Full-Stack (Node/Express)   [==================  ] 87%
  - SEO & Caching Architectures [=================   ] 85%
  - HTML5 / Vanilla CSS & JS    [====================] 92%`;
    },
    github: () => {
      return `ACTIVE PUBLIC REPOSITORIES (sdt-cloud):
  -------------------------------------------------------------
  📁 <a href="https://github.com/sdt-cloud/ai-video-bot" target="_blank" style="color: var(--accent-ai); text-decoration: underline;">ai-video-bot</a>
     - Description: AI Video Bot — Yapay Zeka ile Otomatik Kısa Video Üretimi
     - Language: Python
     
  📁 <a href="https://github.com/sdt-cloud/pomodoro-timer" target="_blank" style="color: var(--accent-unity); text-decoration: underline;">pomodoro-timer</a>
     - Description: Modern Pomodoro Timer — Odaklan & Üret
     - Language: JavaScript
     
  📁 <a href="https://github.com/sdt-cloud/havadurumu-app" target="_blank" style="color: var(--accent-ai); text-decoration: underline;">havadurumu-app</a>
     - Description: Anlık hava durumu ve 5 günlük tahmin gösteren modern web uygulaması
     - Language: CSS / Web
     
  📁 <a href="https://github.com/sdt-cloud/calculator.app" target="_blank" style="color: var(--accent-web); text-decoration: underline;">calculator.app</a>
     - Description: Modern hesap makinesi uygulaması | Modern Calculator App
     - Language: Python
     
  📁 <a href="https://github.com/sdt-cloud/spectrum-tools" target="_blank" style="color: var(--text-muted); text-decoration: underline;">spectrum-tools</a>
     - Language: CSS`;
    },
    contact: () => {
      return `COMMUNICATION PORTS:
  -------------------------------------------------------------
  Email    : sedatorman3@gmail.com
  GitHub   : github.com/sdt-cloud
  LinkedIn : linkedin.com/in/sedatorman
  Location : Istanbul, Turkey (GMT+3)`;
    },
    clear: () => {
      outputContainer.innerHTML = '';
      return '';
    }
  };

  inputField.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const inputVal = inputField.value.trim();
      const tokens = inputVal.toLowerCase().split(' ');
      const cmd = tokens[0];

      if (inputVal !== '') {
        history.push(inputVal);
        historyIdx = history.length;

        // Print input prompt line
        const promptLine = document.createElement('div');
        promptLine.className = 'terminal-line';
        promptLine.innerHTML = `<span class="terminal-prompt">sedatorman.me ~ $</span> <span class="line-input-cmd">${inputVal}</span>`;
        outputContainer.appendChild(promptLine);

        // Process Command
        if (commands[cmd]) {
          const result = commands[cmd]();
          if (result !== '') {
            const outputLine = document.createElement('div');
            outputLine.className = 'terminal-line line-output-info';
            outputLine.innerHTML = result;
            outputContainer.appendChild(outputLine);
          }
        } else {
          const errorLine = document.createElement('div');
          errorLine.className = 'terminal-line';
          errorLine.style.color = '#ef4444';
          errorLine.innerHTML = `command not found: ${cmd}. Type 'help' for valid inputs.`;
          outputContainer.appendChild(errorLine);
        }

        // Scroll terminal to bottom
        terminalBody.scrollTop = terminalBody.scrollHeight;
      }

      inputField.value = '';
    } else if (e.key === 'ArrowUp') {
      // Command History Navigation Up
      if (history.length > 0 && historyIdx > 0) {
        historyIdx--;
        inputField.value = history[historyIdx];
      }
      e.preventDefault();
    } else if (e.key === 'ArrowDown') {
      // Command History Navigation Down
      if (history.length > 0 && historyIdx < history.length - 1) {
        historyIdx++;
        inputField.value = history[historyIdx];
      } else {
        historyIdx = history.length;
        inputField.value = '';
      }
      e.preventDefault();
    }
  });
}

/**
 * 6. Contact Form Interaction
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Animate Button to processing state
    if (submitBtn) {
      submitBtn.innerHTML = 'Sending Port...';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';
    }

    // Simulate Server Handshake delay
    setTimeout(() => {
      // Display Premium Alert Response
      alert('Message Transmitted! Sedat Orman will establish a connection shortly.');
      
      // Reset Form State
      form.reset();
      if (submitBtn) {
        submitBtn.innerHTML = 'Send Message';
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
      }
    }, 1500);
  });
}

/**
 * 7. Live Local Time Indicator
 */
function updateLocalTime() {
  const timeSpan = document.getElementById('localTime');
  if (!timeSpan) return;

  const options = {
    timeZone: 'Europe/Istanbul',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  };

  const formatter = new Intl.DateTimeFormat('tr-TR', options);
  timeSpan.textContent = formatter.format(new Date());
}
