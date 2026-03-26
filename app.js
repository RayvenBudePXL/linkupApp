/* =========================================
   LinkUp — Application JavaScript
   ========================================= */

document.addEventListener('DOMContentLoaded', function () {

  // =========================================
  // THEME TOGGLE
  // =========================================
  const savedTheme = localStorage.getItem('linkup-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const themeToggles = document.querySelectorAll('.theme-toggle');
  themeToggles.forEach(btn => {
    updateThemeIcon(btn, savedTheme);
    btn.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('linkup-theme', next);
      themeToggles.forEach(b => updateThemeIcon(b, next));
      showToast(next === 'light' ? 'Light mode on' : 'Dark mode on', 'info');
    });
  });

  function updateThemeIcon(btn, theme) {
    btn.innerHTML = theme === 'dark'
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    btn.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  }

  // =========================================
  // RENDER EVENT CARDS
  // =========================================
  window.renderEventCards = function (events, containerId, compact) {
    const container = document.getElementById(containerId);
    if (!container || !events) return;
    container.innerHTML = '';

    if (events.length === 0) {
      container.innerHTML = '<p style="color:var(--text-muted);padding:20px;font-size:14px;">No events found.</p>';
      return;
    }

    events.forEach(event => {
      const color = CAT_COLORS[event.category] || '#D94F28';
      const priceText = event.price === 0 ? 'Free' : '€' + event.price;
      const isFree = event.price === 0;
      const friendsText = event.friends && event.friends.length > 0
        ? `<div class="friends-going">★ ${event.friends.slice(0, 2).join(', ')} ${event.friends.length > 2 ? '+' + (event.friends.length - 2) + ' more ' : ''}going</div>`
        : '';
      const boostedHTML = event.boosted
        ? `<div class="boosted-badge"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> Boosted</div>`
        : '';
      const formattedDate = formatDate(event.date);

      const card = document.createElement('div');
      card.className = 'event-card animate-on-scroll';
      card.innerHTML = `
        <div class="event-card-img">
          <img src="${event.image}" alt="${event.title}" loading="lazy">
          <div class="event-card-cat" style="background:${color}">${event.category}</div>
          <div class="event-card-price ${isFree ? 'free' : ''}">${priceText}</div>
          ${boostedHTML}
        </div>
        <div class="event-card-body">
          <h3 class="event-card-title">${event.title}</h3>
          <div class="event-card-meta">
            <div class="event-card-meta-row">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              <span>${formattedDate} · ${event.time}</span>
            </div>
            <div class="event-card-meta-row">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>${event.location}</span>
            </div>
          </div>
          ${friendsText}
          <div class="event-card-footer">
            <div class="event-card-organiser">
              <img src="${event.organiser.avatar}" alt="${event.organiser.name}" class="organiser-avatar">
              <span class="organiser-name">${event.organiser.name}</span>
            </div>
            <div class="event-card-attendees">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              <span>${event.attendees.toLocaleString()}</span>
            </div>
          </div>
          <div style="margin-top:10px;">
            <button class="btn-going btn-pill btn-sm going-btn" data-id="${event.id}" onclick="handleGoing(this, ${event.id})">Going</button>
          </div>
        </div>
      `;

      card.querySelector('.event-card-img').addEventListener('click', () => {
        window.location.href = 'event.html';
      });
      card.style.cursor = 'pointer';

      container.appendChild(card);
    });

    // trigger scroll animations for newly rendered cards
    observeAnimations();
  };

  // =========================================
  // RENDER USER CARDS
  // =========================================
  window.renderUserCards = function (users, containerId) {
    const container = document.getElementById(containerId);
    if (!container || !users) return;
    container.innerHTML = '';

    users.forEach(user => {
      const card = document.createElement('div');
      card.className = 'user-suggest-item';
      card.innerHTML = `
        <img src="${user.avatar}" alt="${user.name}" class="user-suggest-avatar">
        <div class="user-suggest-info">
          <div class="user-suggest-name">${user.name}</div>
          <div class="user-suggest-handle">${user.handle} · ${user.followers} followers</div>
        </div>
        <button class="btn btn-secondary btn-sm btn-pill" onclick="this.textContent=this.textContent==='Follow'?'Following':'Follow';showToast('Following ${user.name}','success')">Follow</button>
      `;
      container.appendChild(card);
    });
  };

  // =========================================
  // GOING / INTERESTED BUTTON TOGGLE
  // =========================================
  window.handleGoing = function (btn, eventId) {
    const isActive = btn.classList.contains('active');
    if (isActive) {
      btn.classList.remove('active');
      btn.textContent = 'Going';
      showToast('Removed from your events', 'info');
    } else {
      btn.classList.add('active');
      btn.textContent = '✓ Going';
      showToast('Added to your events!', 'success');
    }
  };

  window.handleInterested = function (btn, eventId) {
    const isActive = btn.classList.contains('active');
    if (isActive) {
      btn.classList.remove('active');
      btn.textContent = 'Interested';
      showToast('Removed from interested', 'info');
    } else {
      btn.classList.add('active');
      btn.textContent = '★ Interested';
      showToast('Marked as interested!', 'success');
    }
  };

  // =========================================
  // SKELETON LOADERS → CONTENT REVEAL
  // =========================================
  const skeletonContainers = document.querySelectorAll('.skeleton-container');
  skeletonContainers.forEach(container => {
    const target = document.getElementById(container.dataset.target);
    if (!target) return;
    target.style.display = 'none';
    container.style.display = 'grid';

    setTimeout(() => {
      container.style.opacity = '0';
      container.style.transition = 'opacity 0.3s ease';
      setTimeout(() => {
        container.style.display = 'none';
        target.style.display = '';
        target.style.opacity = '0';
        target.style.transition = 'opacity 0.4s ease';
        setTimeout(() => { target.style.opacity = '1'; }, 50);
        observeAnimations();
      }, 300);
    }, 800);
  });

  // =========================================
  // TOAST NOTIFICATION SYSTEM
  // =========================================
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  window.showToast = function (message, type = 'info', duration = 3500) {
    const icons = {
      success: '✓',
      error: '✕',
      info: 'i',
      warning: '!'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <div class="toast-icon">${icons[type] || 'i'}</div>
      <span class="toast-text">${message}</span>
      <button class="toast-close" onclick="removeToast(this.parentElement)">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => removeToast(toast), duration);
  };

  window.removeToast = function (toast) {
    if (!toast) return;
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 260);
  };

  // =========================================
  // AI CHAT WIDGET
  // =========================================
  const aiBtn = document.querySelector('.ai-chat-btn');
  const aiDrawer = document.querySelector('.ai-chat-drawer');
  const aiInput = document.querySelector('.ai-chat-input');
  const aiSendBtn = document.querySelector('.ai-send-btn');
  const aiMessages = document.querySelector('.ai-messages');

  if (aiBtn && aiDrawer) {
    aiBtn.addEventListener('click', function () {
      aiDrawer.classList.toggle('open');
      if (aiDrawer.classList.contains('open') && aiInput) {
        setTimeout(() => aiInput.focus(), 300);
      }
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!aiDrawer.contains(e.target) && !aiBtn.contains(e.target)) {
        aiDrawer.classList.remove('open');
      }
    });
  }

  if (aiSendBtn && aiInput) {
    aiSendBtn.addEventListener('click', sendAiMessage);
    aiInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendAiMessage();
      }
    });
  }

  // Suggestion chips
  document.querySelectorAll('.ai-suggestion-chip').forEach(chip => {
    chip.addEventListener('click', function () {
      if (aiInput) {
        aiInput.value = this.textContent;
        sendAiMessage();
      }
    });
  });

  function sendAiMessage() {
    const text = aiInput.value.trim();
    if (!text) return;

    appendAiMessage(text, 'user');
    aiInput.value = '';

    // Typing indicator
    const typingId = appendTypingIndicator();

    setTimeout(() => {
      removeTypingIndicator(typingId);
      const response = getAiResponse(text);
      appendAiMessage(response, 'bot');
    }, 900 + Math.random() * 600);
  }

  function appendAiMessage(text, role) {
    if (!aiMessages) return;
    const msg = document.createElement('div');
    msg.className = `ai-msg ${role}`;
    msg.innerHTML = `<div class="ai-msg-bubble">${text}</div>`;
    aiMessages.appendChild(msg);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  function appendTypingIndicator() {
    if (!aiMessages) return null;
    const id = 'typing-' + Date.now();
    const msg = document.createElement('div');
    msg.id = id;
    msg.className = 'ai-msg bot';
    msg.innerHTML = `<div class="ai-msg-bubble" style="display:flex;gap:4px;align-items:center">
      <span style="width:6px;height:6px;border-radius:50%;background:var(--text-muted);animation:bounce 0.6s infinite;"></span>
      <span style="width:6px;height:6px;border-radius:50%;background:var(--text-muted);animation:bounce 0.6s 0.15s infinite;"></span>
      <span style="width:6px;height:6px;border-radius:50%;background:var(--text-muted);animation:bounce 0.6s 0.3s infinite;"></span>
    </div>`;
    aiMessages.appendChild(msg);
    aiMessages.scrollTop = aiMessages.scrollHeight;
    return id;
  }

  function removeTypingIndicator(id) {
    if (!id) return;
    const el = document.getElementById(id);
    if (el) el.remove();
  }

  const aiResponses = {
    music: "There are incredible music events worldwide! Glastonbury Festival Main Stage is on Jun 26 (£300), ADE Closing Night at Paradiso Amsterdam is Oct 18 (€35), and Berlin Techno Night at Berghain is Apr 25 (€20). NYC Rooftop Jazz Night on Jul 4 (€30) is also a must!",
    sports: "Big sports events on the calendar: NBA Finals Watch Party at Madison Square Garden NYC on Jun 10 (€25), and the London Marathon Community Run on Apr 26 — free to spectate! Check the map for all locations.",
    free: "Loads of free events worldwide! Tokyo Ramen & Street Food Night (Apr 15), Harbour Bridge Sunrise Run in Sydney (May 3), Cherry Blossom Picnic in Tokyo (Mar 29), London Marathon spectator (Apr 26), Carnaval de São Paulo (Feb 21), Amsterdam Student Hackathon (Apr 18), and more!",
    food: "Foodies, rejoice! Tokyo Ramen & Street Food Night is Apr 15 (free), Berlin Street Food Market is May 9 (free), Bondi Beach Wellness Festival in Sydney includes healthy food Jun 21 (€20). Great flavours across the globe!",
    student: "Great student events: Amsterdam Student Hackathon on Apr 18 (free) — 24 hours, €5,000 in prizes. Check the map for community events near universities around the world!",
    network: "Networking events worldwide: Global Startup Summit in New York on May 14 (€199) at Javits Center, and London Tech Week AI Summit on Jun 9 (€149) at ExCeL London. Both are must-attend for founders and developers.",
    london: "London events: Glastonbury Festival Jun 26 (£300), London Marathon Apr 26 (free to watch), and London Tech Week AI Summit Jun 9 (€149). Great things happening across the UK!",
    tokyo: "Tokyo events: Tokyo Ramen & Street Food Night Apr 15 (free), and Cherry Blossom Picnic at Ueno Park Mar 29 (free). Japan's event scene is amazing!",
    nyc: "New York events: NBA Finals Watch Party at MSG Jun 10 (€25), Global Startup Summit May 14 (€199), and NYC Rooftop Jazz Night on Jul 4 (€30). The city that never sleeps!",
    hello: "Hey there! 👋 I'm LinkUp AI, your worldwide event assistant. Ask me about music events, sports, free events, food, or networking — in any city on Earth!",
    tonight: "Looking for something tonight? Check the events calendar for events in your city! Use the Map view to find what's happening near you right now.",
    weekend: "This weekend looks great worldwide! Cherry Blossom Picnic in Tokyo (free), London Marathon community run (free to watch), and Berlin Techno Night at Berghain (€20). The world is your venue!",
    map: "You can explore all 18 worldwide events on the interactive map! Click the Map button in the navbar to see heatmaps across London, New York, Tokyo, Sydney, Paris, Amsterdam, Berlin, and São Paulo.",
    default: "Welcome to LinkUp! We have 18 events across London, New York, Tokyo, Sydney, Paris, Amsterdam, Berlin, and São Paulo. Tell me what you're into — music, free events, sports, food, or networking — and I'll find the best picks for you! 🌍"
  };

  function getAiResponse(text) {
    const lower = text.toLowerCase();
    if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) return aiResponses.hello;
    if (lower.includes('london') || lower.includes('uk') || lower.includes('glastonbury') || lower.includes('marathon')) return aiResponses.london;
    if (lower.includes('tokyo') || lower.includes('japan') || lower.includes('ramen') || lower.includes('blossom')) return aiResponses.tokyo;
    if (lower.includes('new york') || lower.includes('nyc') || lower.includes('nba') || lower.includes('jazz')) return aiResponses.nyc;
    if (lower.includes('music') || lower.includes('concert') || lower.includes('dj') || lower.includes('festival') || lower.includes('techno')) return aiResponses.music;
    if (lower.includes('sport') || lower.includes('football') || lower.includes('basketball') || lower.includes('marathon') || lower.includes('run')) return aiResponses.sports;
    if (lower.includes('free') || lower.includes('no cost') || lower.includes('cheap')) return aiResponses.free;
    if (lower.includes('food') || lower.includes('restaurant') || lower.includes('eat') || lower.includes('market') || lower.includes('ramen')) return aiResponses.food;
    if (lower.includes('student') || lower.includes('university') || lower.includes('hack')) return aiResponses.student;
    if (lower.includes('network') || lower.includes('startup') || lower.includes('tech') || lower.includes('business') || lower.includes('summit')) return aiResponses.network;
    if (lower.includes('tonight') || lower.includes('today')) return aiResponses.tonight;
    if (lower.includes('weekend') || lower.includes('saturday') || lower.includes('sunday')) return aiResponses.weekend;
    if (lower.includes('map') || lower.includes('location') || lower.includes('near') || lower.includes('where')) return aiResponses.map;
    return aiResponses.default;
  }

  // =========================================
  // SCROLL ANIMATIONS (IntersectionObserver)
  // =========================================
  window.observeAnimations = function () {
    const elements = document.querySelectorAll('.animate-on-scroll:not(.visible), .fade-in:not(.visible), .slide-up:not(.visible)');
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(el => observer.observe(el));
  };

  observeAnimations();

  // =========================================
  // MOBILE BOTTOM NAV — ACTIVE STATE
  // =========================================
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.mobile-nav-item').forEach(item => {
    const href = item.getAttribute('href');
    if (href && href.includes(currentPage)) {
      item.classList.add('active');
    } else if (currentPage === '' && href === 'index.html') {
      item.classList.add('active');
    }
  });

  // =========================================
  // CATEGORY FILTER PILLS
  // =========================================
  const catPills = document.querySelectorAll('.cat-pill[data-cat]');
  catPills.forEach(pill => {
    pill.addEventListener('click', function () {
      catPills.forEach(p => p.classList.remove('active'));
      this.classList.add('active');

      const cat = this.dataset.cat;
      const targetId = this.dataset.target || 'near-you-grid';
      const filtered = cat === 'All' ? EVENTS : EVENTS.filter(e => e.category === cat);
      renderEventCards(filtered.slice(0, 8), targetId);

      // Scroll to the corresponding section
      const scrollId = this.dataset.scroll;
      if (scrollId) {
        const section = document.getElementById(scrollId);
        if (section) {
          const navbarH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--navbar-h')) || 80;
          const y = section.getBoundingClientRect().top + window.scrollY - navbarH - 16;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    });
  });

  // =========================================
  // HORIZONTAL SCROLL ARROWS
  // =========================================
  document.querySelectorAll('.scroll-row-wrap').forEach(wrap => {
    const row = wrap.querySelector('.scroll-row');
    const leftBtn = wrap.querySelector('.scroll-arrow-left');
    const rightBtn = wrap.querySelector('.scroll-arrow-right');
    if (!row) return;

    if (leftBtn) {
      leftBtn.addEventListener('click', () => {
        row.scrollBy({ left: -320, behavior: 'smooth' });
      });
    }
    if (rightBtn) {
      rightBtn.addEventListener('click', () => {
        row.scrollBy({ left: 320, behavior: 'smooth' });
      });
    }
  });

  // =========================================
  // HERO CAROUSEL (auto-advance)
  // =========================================
  const heroDots = document.querySelectorAll('.hero-dot');
  const heroSlides = document.querySelectorAll('.hero-slide');
  let heroIndex = 0;

  if (heroDots.length > 0 && heroSlides.length > 0) {
    function goToSlide(i) {
      heroSlides.forEach((s, idx) => s.style.opacity = idx === i ? '1' : '0');
      heroDots.forEach((d, idx) => d.classList.toggle('active', idx === i));
      heroIndex = i;
    }

    heroDots.forEach((dot, i) => {
      dot.addEventListener('click', () => goToSlide(i));
    });

    setInterval(() => {
      goToSlide((heroIndex + 1) % heroDots.length);
    }, 4000);
  }

  // =========================================
  // SEARCH BAR FOCUS EFFECT
  // =========================================
  const searchInputs = document.querySelectorAll('.search-input');
  searchInputs.forEach(input => {
    const wrap = input.closest('.search-wrap');
    if (!wrap) return;
    input.addEventListener('focus', () => wrap.classList.add('focused'));
    input.addEventListener('blur', () => wrap.classList.remove('focused'));
    input.addEventListener('input', function () {
      const query = this.value.toLowerCase().trim();
      if (!query) return;
      const resultsTarget = this.dataset.target;
      if (!resultsTarget) return;
      const filtered = EVENTS.filter(e =>
        e.title.toLowerCase().includes(query) ||
        e.category.toLowerCase().includes(query) ||
        e.location.toLowerCase().includes(query) ||
        e.tags.some(t => t.toLowerCase().includes(query))
      );
      renderEventCards(filtered.slice(0, 8), resultsTarget);
    });
  });

  // =========================================
  // PROFILE TABS
  // =========================================
  const profileTabs = document.querySelectorAll('.profile-tab');
  profileTabs.forEach(tab => {
    tab.addEventListener('click', function () {
      profileTabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      const target = this.dataset.tab;
      document.querySelectorAll('.profile-tab-content').forEach(c => c.classList.remove('active'));
      const targetContent = document.getElementById(target);
      if (targetContent) {
        targetContent.classList.add('active');
        observeAnimations();
      }
    });
  });

  // =========================================
  // BOOST TIER SELECTION
  // =========================================
  document.querySelectorAll('.boost-card').forEach(card => {
    card.addEventListener('click', function () {
      document.querySelectorAll('.boost-card').forEach(c => c.style.outline = 'none');
      this.style.outline = '2px solid var(--accent)';
      const tier = this.dataset.tier;
      showToast(`${tier} tier selected!`, 'success');
    });
  });

  // =========================================
  // CREATE FORM LIVE PREVIEW
  // =========================================
  const titleInput = document.getElementById('event-title');
  const previewTitle = document.getElementById('preview-title');
  const descInput = document.getElementById('event-desc');
  const previewDesc = document.getElementById('preview-desc');
  const dateInput = document.getElementById('event-date');
  const timeInput = document.getElementById('event-time');
  const previewDateTime = document.getElementById('preview-datetime');
  const locationInput = document.getElementById('event-location');
  const previewLocation = document.getElementById('preview-location');

  if (titleInput && previewTitle) {
    titleInput.addEventListener('input', function () {
      previewTitle.textContent = this.value || 'Your Event Title';
    });
  }
  if (descInput && previewDesc) {
    descInput.addEventListener('input', function () {
      previewDesc.textContent = this.value || 'Your event description will appear here.';
    });
  }
  if (dateInput && previewDateTime) {
    dateInput.addEventListener('change', function () {
      const t = timeInput ? timeInput.value : '';
      previewDateTime.textContent = (this.value ? formatDate(this.value) : 'Date') + (t ? ' · ' + t : '');
    });
  }
  if (timeInput && previewDateTime) {
    timeInput.addEventListener('change', function () {
      const d = dateInput ? dateInput.value : '';
      previewDateTime.textContent = (d ? formatDate(d) : 'Date') + ' · ' + (this.value || 'Time');
    });
  }
  if (locationInput && previewLocation) {
    locationInput.addEventListener('input', function () {
      previewLocation.textContent = this.value || 'Location';
    });
  }

  // Category selector in create form
  document.querySelectorAll('.cat-selector-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.cat-selector-btn').forEach(b => {
        b.classList.remove('active');
        b.style.background = '';
        b.style.borderColor = '';
        b.style.color = '';
      });
      this.classList.add('active');
      const color = this.dataset.color;
      this.style.background = color;
      this.style.borderColor = color;
      this.style.color = '#fff';
      const previewCat = document.getElementById('preview-cat');
      if (previewCat) {
        previewCat.textContent = this.textContent.trim();
        previewCat.style.background = color;
      }
    });
  });

  // Audience toggle
  document.querySelectorAll('.audience-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.audience-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Publish button
  const publishBtn = document.getElementById('publish-btn');
  if (publishBtn) {
    publishBtn.addEventListener('click', function () {
      showToast('Event published successfully! 🎉', 'success', 5000);
    });
  }

  // =========================================
  // MAP PAGE FILTER DATE BUTTONS
  // =========================================
  document.querySelectorAll('.filter-date-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-date-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Price toggle on map
  document.querySelectorAll('.price-toggle-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.price-toggle-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // =========================================
  // UPLOAD AREA DRAG & DROP FEEDBACK
  // =========================================
  const uploadArea = document.querySelector('.upload-area');
  if (uploadArea) {
    ['dragenter', 'dragover'].forEach(evt => {
      uploadArea.addEventListener(evt, function (e) {
        e.preventDefault();
        this.style.borderColor = 'var(--accent)';
        this.style.background = 'rgba(217,79,40,0.08)';
      });
    });
    ['dragleave', 'drop'].forEach(evt => {
      uploadArea.addEventListener(evt, function (e) {
        e.preventDefault();
        this.style.borderColor = '';
        this.style.background = '';
      });
    });
    uploadArea.addEventListener('click', () => {
      showToast('File picker would open here', 'info');
    });
  }

  // =========================================
  // NAVBAR ACTIVE STATE
  // =========================================
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && href !== '#' && window.location.href.includes(href)) {
      link.style.color = 'var(--accent)';
    }
  });

  // =========================================
  // SHARE BUTTON
  // =========================================
  document.querySelectorAll('.share-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href);
        showToast('Link copied to clipboard!', 'success');
      } else {
        showToast('Share link: ' + window.location.href, 'info');
      }
    });
  });

  // =========================================
  // FEED LIKE BUTTONS
  // =========================================
  document.querySelectorAll('.feed-action-btn.like-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const count = parseInt(this.dataset.count || 0);
      if (this.classList.contains('liked')) {
        this.classList.remove('liked');
        this.dataset.count = count - 1;
        this.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> ${count - 1}`;
      } else {
        this.classList.add('liked');
        this.dataset.count = count + 1;
        this.style.color = '#FF3CAC';
        this.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="#FF3CAC" stroke="#FF3CAC" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> ${count + 1}`;
      }
    });
  });

  // add bounce keyframe if not existing
  if (!document.getElementById('linkup-keyframes')) {
    const style = document.createElement('style');
    style.id = 'linkup-keyframes';
    style.textContent = `
      @keyframes bounce {
        0%, 80%, 100% { transform: translateY(0); }
        40% { transform: translateY(-5px); }
      }
    `;
    document.head.appendChild(style);
  }

});
