// === THEME (must run first) ===

(function initTheme() {
  const htmlElement = document.documentElement;
  const themeToggleButtons = document.querySelectorAll(".theme-toggle");

  // Read theme from localStorage or use system preference
  function getTheme() {
    const saved = localStorage.getItem("aanya-theme");
    if (saved) return saved;

    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefersDark ? "dark" : "light";
  }

  // Set initial theme
  const theme = getTheme();
  htmlElement.setAttribute("data-theme", theme);
  updateThemeButtons(theme);

  // Handle theme toggle
  function toggleTheme() {
    const current = htmlElement.getAttribute("data-theme");
    const newTheme = current === "light" ? "dark" : "light";
    htmlElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("aanya-theme", newTheme);
    updateThemeButtons(newTheme);
  }

  function updateThemeButtons(currentTheme) {
    themeToggleButtons.forEach((btn) => {
      btn.textContent = currentTheme === "light" ? "🌙" : "☀️";
      btn.setAttribute(
        "aria-label",
        currentTheme === "light" ? "Switch to dark mode" : "Switch to light mode"
      );
    });
  }

  themeToggleButtons.forEach((btn) => {
    btn.addEventListener("click", toggleTheme);
  });
})();

(function initScrollProgress() {
  const bar = document.createElement("div");
  bar.className = "scroll-progress-bar";
  document.body.appendChild(bar);

  let ticking = false;

  function updateProgress() {
    const scrollTop = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    bar.style.width = progress + "%";
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }, { passive: true });
})();

// === REVEAL ON SCROLL ===

(function initReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((el) => observer.observe(el));
})();

// === NAV SHRINK ON SCROLL ===

(function initNavShrink() {
  const nav = document.querySelector(".nav");

  function updateNav() {
    if (window.scrollY > 8) {
      nav.classList.add("is-scrolled");
    } else {
      nav.classList.remove("is-scrolled");
    }
  }

  window.addEventListener("scroll", updateNav, { passive: true });
})();

// === ABOUT STATS COUNTERS ===

(function initStatsCounters() {
  const statsSection = document.querySelector(".about__stats");
  if (!statsSection) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounters();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  function animateCounters() {
    const numbers = document.querySelectorAll(".about__stat-number");
    const duration = 1400;
    const start = Date.now();

    numbers.forEach((el) => {
      const target = parseInt(el.getAttribute("data-target"), 10);
      const update = () => {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(progress * target);
        el.textContent = current;

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = target;
        }
      };
      update();
    });
  }

  observer.observe(statsSection);
})();

// === PAGE-LOAD SPLASH ===

(function initSplash() {
  const splash = document.createElement("div");
  splash.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: #000000;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    animation: splashFade 900ms ease-in-out forwards;
  `;

  const splashText = document.createElement("div");
  splashText.style.cssText = `
    font-size: 48px;
    font-weight: 700;
    font-family: "Fraunces", serif;
    background: linear-gradient(135deg, #6d5efc 0%, #b06dfc 50%, #22d3ee 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    color: transparent;
    letter-spacing: -0.02em;
  `;
  splashText.textContent = "Aanya Sharma";
  splash.appendChild(splashText);

  const style = document.createElement("style");
  style.textContent = `
    @keyframes splashFade {
      0% { opacity: 0; }
      20% { opacity: 1; }
      80% { opacity: 1; }
      100% { opacity: 0; pointer-events: none; }
    }
  `;
  document.head.appendChild(style);
  document.body.appendChild(splash);

  setTimeout(() => splash.remove(), 900);
})();

// === SCROLL INDICATOR (Hero) ===

(function initScrollIndicator() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const indicator = document.createElement("div");
  indicator.className = "scroll-indicator";
  hero.appendChild(indicator);
})();

// === PROJECT CARDS STAGGER ===

(function initProjectStagger() {
  const projectCards = document.querySelectorAll(".projects__card.reveal");
  projectCards.forEach((card, index) => {
    card.style.setProperty("--reveal-index", index);
  });
})();

// === FOCUS VISIBLE FALLBACK ===

(function initFocusVisible() {
  // For browsers that don't support :focus-visible
  document.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      document.body.classList.add("using-keyboard");
    }
  });

  document.addEventListener("mousedown", () => {
    document.body.classList.remove("using-keyboard");
  });
})();

// === CONTACT FORM HANDLER (Part 1) ===

console.log("Portfolio loaded ✅");

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  const contactSuccess = document.getElementById("contact-success");

  // Handle select field float-label
  const selectField = document.getElementById("subject");
  if (selectField) {
    const selectParent = selectField.closest(".contact__field");
    const selectLabel = selectParent.querySelector(".contact__field-label");

    function updateSelectLabel() {
      if (selectField.value || document.activeElement === selectField) {
        selectLabel.style.transform = "translateY(-26px) scale(0.82)";
        selectLabel.style.transformOrigin = "left top";
        selectLabel.style.background = "var(--bg)";
        selectLabel.style.opacity = "1";
        selectLabel.style.color = "var(--primary)";
      } else {
        selectLabel.style.transform = "translateY(0) scale(1)";
        selectLabel.style.transformOrigin = "left top";
        selectLabel.style.background = "transparent";
        selectLabel.style.opacity = "0";
        selectLabel.style.color = "var(--text-muted)";
      }
    }

    selectField.addEventListener("change", updateSelectLabel);
    selectField.addEventListener("focus", updateSelectLabel);
    selectField.addEventListener("blur", updateSelectLabel);

    // Initial check on load
    updateSelectLabel();
  }

  // Listen for the form submission event
  contactForm.addEventListener("submit", async (event) => {
    // Prevent the default browser reload on form submit
    event.preventDefault();

    // Check if the form inputs satisfy basic HTML validation requirements
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    // Hide any previous error message before starting a new request
    const contactError = document.getElementById("contact-error");
    if (contactError) {
      contactError.hidden = true;
    }

    // Get the values entered by the user in the contact form
    const full_name = document.getElementById("full-name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    try {
      // Insert the contact submission into the "form" table on Supabase
      const response = await supabaseClient
        .from('form')
        .insert([{ full_name, email, subject, message }]);

      // Print the full database response to the console for debugging
      console.log("Supabase response:", response);

      // If Supabase returns an error, show the error message and keep the form open
      if (response.error) {
        if (contactError) {
          contactError.textContent = "Something went wrong. Please try again.";
          contactError.hidden = false;
        }
      } else {
        // If the insert was successful, hide the form and show the green success alert
        contactForm.style.display = "none";
        contactSuccess.hidden = false;

        // Clear out the form inputs so the next time it's opened it is clean
        contactForm.reset();

        // Trigger a change event on the select field so its label resets cleanly
        const selectField = document.getElementById("subject");
        if (selectField) {
          selectField.dispatchEvent(new Event("change"));
        }
      }
    } catch (err) {
      // Catch any unexpected network issues and alert the user
      console.error("Database submission error:", err);
      if (contactError) {
        contactError.textContent = "Something went wrong. Please try again.";
        contactError.hidden = false;
      }
    }
  });
}

// === HAMBURGER MENU TOGGLE (Part 1) ===

const navToggle = document.querySelector(".nav__toggle");
const navMenu = document.getElementById("nav-menu");
const navIcon = document.querySelector(".nav__toggle-icon");

if (navToggle && navMenu && navIcon) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("nav__links--open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navIcon.textContent = isOpen ? "✕" : "☰";
  });

  navMenu.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("nav__links--open");
      navToggle.setAttribute("aria-expanded", "false");
      navIcon.textContent = "☰";
    });
  });
}

// === ADMIN DASHBOARD LOGIC ===

const adminGrid = document.getElementById("admin-grid");

if (adminGrid) {
  const adminCounter = document.getElementById("admin-counter");
  const unreadToggle = document.getElementById("unread-only-toggle");
  let allMessages = [];

  function timeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return "Just now";
    
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes} minute${diffInMinutes === 1 ? '' : 's'} ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours === 1 ? '' : 's'} ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 30) return `${diffInDays} day${diffInDays === 1 ? '' : 's'} ago`;
    
    const diffInMonths = Math.floor(diffInDays / 30);
    if (diffInMonths < 12) return `${diffInMonths} month${diffInMonths === 1 ? '' : 's'} ago`;
    
    const diffInYears = Math.floor(diffInMonths / 12);
    return `${diffInYears} year${diffInYears === 1 ? '' : 's'} ago`;
  }

  function renderMessages() {
    adminGrid.innerHTML = "";
    
    const showUnreadOnly = unreadToggle.checked;
    const filteredMessages = allMessages.filter(msg => {
      if (showUnreadOnly) return !msg.is_read;
      return true;
    });

    adminCounter.textContent = `📬 ${filteredMessages.length} message${filteredMessages.length !== 1 ? 's' : ''}`;

    if (filteredMessages.length === 0) {
      adminGrid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1 / -1; text-align: center; padding: 2rem; background: var(--surface); border-radius: var(--radius-lg); border: 1px dashed var(--border);">No messages found.</p>`;
      return;
    }

    filteredMessages.forEach(msg => {
      const card = document.createElement("div");
      
      const cardBorder = msg.is_read ? "1px solid var(--border)" : "2px solid var(--primary)";
      const cardOpacity = msg.is_read ? "0.6" : "1";
      
      card.style.cssText = `
        background: var(--surface);
        border: ${cardBorder};
        border-radius: var(--radius-lg);
        padding: 24px;
        display: flex;
        flex-direction: column;
        gap: 16px;
        opacity: ${cardOpacity};
        box-shadow: var(--shadow-sm);
        transition: opacity var(--dur) var(--ease), border var(--dur) var(--ease), box-shadow var(--dur) var(--ease);
      `;
      
      if (!msg.is_read) {
        card.addEventListener('mouseenter', () => card.style.boxShadow = 'var(--shadow-md)');
        card.addEventListener('mouseleave', () => card.style.boxShadow = 'var(--shadow-sm)');
      }

      card.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem;">
          <div>
            <div style="font-weight: 600; color: var(--text); font-size: 1.1rem; line-height: 1.2;">${msg.full_name}</div>
            <a href="mailto:${msg.email}" style="color: var(--primary); font-size: 0.9rem; text-decoration: none;">${msg.email}</a>
          </div>
          <div style="font-size: 0.85rem; color: var(--text-muted); white-space: nowrap; background: var(--surface-2); padding: 4px 8px; border-radius: var(--radius-pill);">
            ${timeAgo(msg.created_at)}
          </div>
        </div>
        
        <div style="margin-top: 8px;">
          <div style="font-weight: 600; color: var(--text); margin-bottom: 0.5rem; font-size: 1.05rem;">${msg.subject}</div>
          <div style="color: var(--text-muted); line-height: 1.6; white-space: pre-wrap; font-size: 0.95rem;">${msg.message}</div>
        </div>
        
        <div style="margin-top: auto; padding-top: 16px; border-top: 1px solid var(--border); display: flex; justify-content: flex-end;">
          <button class="mark-read-btn" data-id="${msg.id}" style="
            background: ${msg.is_read ? 'var(--surface-2)' : 'var(--primary)'};
            color: ${msg.is_read ? 'var(--text-muted)' : 'white'};
            border: none;
            padding: 8px 16px;
            border-radius: var(--radius-pill);
            font-size: 0.9rem;
            font-weight: 500;
            cursor: ${msg.is_read ? 'default' : 'pointer'};
            transition: opacity var(--dur) var(--ease), transform var(--dur-fast) var(--ease), box-shadow var(--dur) var(--ease);
            ${!msg.is_read ? 'box-shadow: var(--shadow-sm);' : ''}
          " ${msg.is_read ? 'disabled' : ''}>
            ${msg.is_read ? 'Read' : 'Mark as Read'}
          </button>
        </div>
      `;
      
      adminGrid.appendChild(card);
    });

    // Attach event listeners to the new buttons
    document.querySelectorAll('.mark-read-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const id = e.target.getAttribute('data-id');
        const msg = allMessages.find(m => m.id == id);
        
        if (msg && !msg.is_read) {
          e.target.textContent = 'Updating...';
          e.target.style.opacity = '0.7';
          e.target.disabled = true;
          
          try {
            const { error } = await supabaseClient
              .from('form')
              .update({ is_read: true })
              .eq('id', id);
              
            if (!error) {
              msg.is_read = true;
              renderMessages();
            } else {
              console.error("Error marking as read", error);
              e.target.textContent = 'Mark as Read';
              e.target.style.opacity = '1';
              e.target.disabled = false;
            }
          } catch (err) {
            console.error("Network error marking as read", err);
            e.target.textContent = 'Mark as Read';
            e.target.style.opacity = '1';
            e.target.disabled = false;
          }
        }
      });
    });
  }

  async function fetchMessages() {
    try {
      const { data, error } = await supabaseClient
        .from('form')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error("Error fetching messages:", error);
        adminGrid.innerHTML = `<p style="color: var(--danger); grid-column: 1 / -1; text-align: center; padding: 2rem; background: var(--surface); border-radius: var(--radius-lg); border: 1px dashed var(--border);">Failed to load messages. Please check the console.</p>`;
        adminCounter.textContent = `📬 0 messages`;
        return;
      }

      allMessages = data || [];
      renderMessages();
    } catch (err) {
      console.error("Network error fetching messages:", err);
      adminGrid.innerHTML = `<p style="color: var(--danger); grid-column: 1 / -1; text-align: center; padding: 2rem; background: var(--surface); border-radius: var(--radius-lg); border: 1px dashed var(--border);">Network error loading messages.</p>`;
      adminCounter.textContent = `📬 0 messages`;
    }
  }

  unreadToggle.addEventListener("change", renderMessages);
  
  // Initial fetch
  fetchMessages();
}
