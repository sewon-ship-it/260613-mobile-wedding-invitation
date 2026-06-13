// Mobile Wedding Invitation App Scripts

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all functions
  initScrollAnimations();
  initPetalAnimation();
  generateCalendar();
  initCountdown();
  initMusicPlayer();
  initGalleryLightbox();
  initAccordions();
  initClipboardCopy();
  initGuestbook();
  initRSVP();
});

/* 1. Scroll-triggered Fade-In Animations */
function initScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-in');
  
  const observerOptions = {
    root: null, // viewport
    threshold: 0.1, // trigger when 10% visible
    rootMargin: '0px 0px -50px 0px' // offset trigger point
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, observerOptions);

  fadeElements.forEach(el => observer.observe(el));
}

/* 2. Floating Cherry Blossom Canvas Animation */
function initPetalAnimation() {
  const canvas = document.getElementById('petal-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationId;

  // Handle resizing
  function resizeCanvas() {
    const parent = canvas.parentElement;
    canvas.width = parent.clientWidth;
    canvas.height = parent.clientHeight;
  }
  
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Petal class definition
  class Petal {
    constructor() {
      this.reset();
      // Start at random heights instead of all at the top initially
      this.y = Math.random() * canvas.height;
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = -20;
      this.size = Math.random() * 8 + 6; // 6px to 14px
      this.speed = Math.random() * 0.8 + 0.5; // slow graceful fall
      this.sway = Math.random() * 0.8 + 0.4;
      this.swaySpeed = Math.random() * 0.02 + 0.01;
      this.angle = Math.random() * 360;
      this.spin = Math.random() * 1.6 - 0.8;
      this.opacity = Math.random() * 0.4 + 0.4; // 0.4 to 0.8 opacity
      
      // Beautiful cherry blossom pastel pinks/peaches
      const r = Math.floor(Math.random() * 15 + 240); // 240 - 255
      const g = Math.floor(Math.random() * 25 + 195); // 195 - 220
      const b = Math.floor(Math.random() * 20 + 195); // 195 - 215
      this.color = `rgba(${r}, ${g}, ${b}, ${this.opacity})`;
    }

    update() {
      this.y += this.speed;
      this.x += Math.sin(this.y * this.swaySpeed) * this.sway;
      this.angle += this.spin;

      // Reset when falling off screen
      if (this.y > canvas.height + 20 || this.x < -20 || this.x > canvas.width + 20) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.angle * Math.PI) / 180);
      ctx.fillStyle = this.color;
      
      // Draw smooth flower petal path
      ctx.beginPath();
      ctx.ellipse(0, 0, this.size, this.size / 2, 0, 0, 2 * Math.PI);
      ctx.fill();
      ctx.restore();
    }
  }

  // Generate petals
  const petals = Array.from({ length: 30 }, () => new Petal());

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    petals.forEach(petal => {
      petal.update();
      petal.draw();
    });
    animationId = requestAnimationFrame(animate);
  }

  animate();
}

/* 3. Generate Calendar dynamically */
function generateCalendar() {
  const container = document.getElementById('wedding-calendar');
  if (!container) return;

  const year = 2026;
  const month = 9; // October (0-indexed, so 9)
  const weddingDay = 10; // 10th of Oct 2026

  // First day of month index (0: Sunday, 1: Monday, ... 4: Thursday, etc.)
  const firstDay = new Date(year, month, 1).getDay();
  // Total days in October (31)
  const totalDays = new Date(year, month + 1, 0).getDate();

  // 1. Fill empty days leading up to first of month
  for (let i = 0; i < firstDay; i++) {
    const emptyDay = document.createElement('div');
    emptyDay.classList.add('calendar-day', 'empty');
    container.appendChild(emptyDay);
  }

  // 2. Fill days of month
  for (let day = 1; day <= totalDays; day++) {
    const dayEl = document.createElement('div');
    dayEl.classList.add('calendar-day');
    dayEl.innerText = day;

    const dayOfWeek = (firstDay + day - 1) % 7;

    // Add weekend classes
    if (dayOfWeek === 0) {
      dayEl.classList.add('sunday');
    }

    // Highlight wedding day
    if (day === weddingDay) {
      dayEl.classList.add('wedding-day');
    }

    container.appendChild(dayEl);
  }
}

/* 4. Countdown Timer logic */
function initCountdown() {
  // Wedding date: Oct 10, 2026 13:00:00 KST
  const targetDate = new Date('2026-10-10T13:00:00').getTime();

  const daysVal = document.getElementById('dday-days');
  const hoursVal = document.getElementById('dday-hours');
  const minVal = document.getElementById('dday-minutes');
  const secVal = document.getElementById('dday-seconds');
  const ddayMsg = document.getElementById('dday-message');

  if (!daysVal) return;

  function updateClock() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
      daysVal.innerText = '00';
      hoursVal.innerText = '00';
      minVal.innerText = '00';
      secVal.innerText = '00';
      ddayMsg.innerHTML = '민수 & 지현의 <span>결혼식 당일</span>입니다. 축하해 주셔서 감사합니다!';
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    daysVal.innerText = String(d).padStart(2, '0');
    hoursVal.innerText = String(h).padStart(2, '0');
    minVal.innerText = String(m).padStart(2, '0');
    secVal.innerText = String(s).padStart(2, '0');

    ddayMsg.innerHTML = `민수 & 지현의 예식이 <span>${d}일</span> 남았습니다.`;
  }

  updateClock();
  setInterval(updateClock, 1000);
}

/* 5. Music Player Toggle */
function initMusicPlayer() {
  const music = document.getElementById('bg-music');
  const btn = document.getElementById('btn-music');
  if (!music || !btn) return;

  btn.addEventListener('click', () => {
    if (music.paused) {
      // Chrome/Safari prevent auto-play without user interaction, this handles it
      music.play().then(() => {
        btn.classList.add('playing');
      }).catch(err => {
        console.log("Audio play blocked by browser autoplay policies:", err);
      });
    } else {
      music.pause();
      btn.classList.remove('playing');
    }
  });
}

/* 6. Gallery Lightbox Slider */
function initGalleryLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-image');
  const modalCaption = document.getElementById('lightbox-caption');
  const items = document.querySelectorAll('.gallery-item');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!modal) return;

  let currentIndex = 0;
  
  const images = Array.from(items).map(item => {
    const img = item.querySelector('img');
    return {
      src: img.src,
      alt: img.alt
    };
  });

  function showImage(index) {
    if (index < 0) index = images.length - 1;
    if (index >= images.length) index = 0;
    
    currentIndex = index;
    modalImg.src = images[currentIndex].src;
    modalCaption.innerText = images[currentIndex].alt;
  }

  items.forEach((item, index) => {
    item.addEventListener('click', () => {
      modal.style.display = 'flex';
      showImage(index);
      document.body.style.overflow = 'hidden'; // stop page scroll
    });
  });

  function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target === modal.querySelector('.lightbox-content')) {
      closeModal();
    }
  });

  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    showImage(currentIndex - 1);
  });

  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    showImage(currentIndex + 1);
  });

  // Swipe or keyboard navigations
  document.addEventListener('keydown', (e) => {
    if (modal.style.display === 'flex') {
      if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
      if (e.key === 'ArrowRight') showImage(currentIndex + 1);
      if (e.key === 'Escape') closeModal();
    }
  });
}

/* 7. Account Info Accordions */
function initAccordions() {
  const headers = document.querySelectorAll('.accordion-header');

  headers.forEach(header => {
    header.addEventListener('click', () => {
      const wrapper = header.parentElement;
      const isActive = wrapper.classList.contains('active');

      // Collapse all accordions first (optional, but clean)
      document.querySelectorAll('.accordion-wrapper').forEach(acc => {
        acc.classList.remove('active');
      });

      if (!isActive) {
        wrapper.classList.add('active');
      }
    });
  });
}

/* 8. Copy to Clipboard & Toast */
function initClipboardCopy() {
  const copyButtons = document.querySelectorAll('.btn-copy');
  const toast = document.getElementById('toast-message');

  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const accountNum = btn.getAttribute('data-account');
      
      // Clipboard Web API
      navigator.clipboard.writeText(accountNum).then(() => {
        // Show Toast
        toast.classList.add('show');
        
        setTimeout(() => {
          toast.classList.remove('show');
        }, 2000);
      }).catch(err => {
        console.error('Clipboard copy failed: ', err);
      });
    });
  });
}

/* 9. Guestbook Operations (Local Storage Backend) */
function initGuestbook() {
  const form = document.getElementById('guestbook-form');
  const listContainer = document.getElementById('guestbook-list');
  const deleteModal = document.getElementById('delete-modal');
  const deleteConfirmBtn = document.getElementById('btn-delete-confirm');
  const deleteCancelBtn = document.getElementById('btn-delete-cancel');
  const deletePassInput = document.getElementById('delete-password');

  if (!form) return;

  const STORAGE_KEY = 'wedding_guestbook_posts';
  let posts = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  let postIndexToDelete = null;

  // Render posts list
  function renderPosts() {
    if (posts.length === 0) {
      listContainer.innerHTML = '<div class="no-posts">첫 번째 축하 메시지를 남겨주세요.</div>';
      return;
    }

    listContainer.innerHTML = '';
    posts.forEach((post, index) => {
      const dateFormatted = new Date(post.timestamp).toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });

      const postEl = document.createElement('div');
      postEl.classList.add('guestbook-post');
      postEl.innerHTML = `
        <div class="post-header">
          <span class="post-author">${escapeHtml(post.name)}</span>
          <div class="post-meta">
            <span class="post-date">${dateFormatted}</span>
            <button class="btn-delete-post" data-index="${index}">&times; 삭제</button>
          </div>
        </div>
        <div class="post-content">${escapeHtml(post.message)}</div>
      `;
      listContainer.appendChild(postEl);
    });

    // Wire delete listeners
    listContainer.querySelectorAll('.btn-delete-post').forEach(btn => {
      btn.addEventListener('click', (e) => {
        postIndexToDelete = parseInt(e.target.getAttribute('data-index'));
        openDeleteModal();
      });
    });
  }

  // Escape HTML helper to prevent XSS in LocalStorage
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Handle Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('post-name');
    const passInput = document.getElementById('post-password');
    const msgInput = document.getElementById('post-message');

    const newPost = {
      name: nameInput.value.trim(),
      password: passInput.value,
      message: msgInput.value.trim(),
      timestamp: new Date().getTime()
    };

    posts.unshift(newPost); // Prepend to list
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));

    // Clear inputs and re-render
    nameInput.value = '';
    passInput.value = '';
    msgInput.value = '';
    
    renderPosts();
  });

  // Delete modal functions
  function openDeleteModal() {
    deleteModal.style.display = 'flex';
    deletePassInput.value = '';
    deletePassInput.focus();
  }

  function closeDeleteModal() {
    deleteModal.style.display = 'none';
    postIndexToDelete = null;
  }

  deleteCancelBtn.addEventListener('click', closeDeleteModal);

  deleteConfirmBtn.addEventListener('click', () => {
    if (postIndexToDelete === null) return;
    
    const inputPass = deletePassInput.value;
    const targetPost = posts[postIndexToDelete];

    if (inputPass === targetPost.password) {
      posts.splice(postIndexToDelete, 1);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
      closeDeleteModal();
      renderPosts();
    } else {
      alert('비밀번호가 일치하지 않습니다.');
      deletePassInput.value = '';
      deletePassInput.focus();
    }
  });

  // Render initial posts
  renderPosts();
}

/* 10. RSVP Attendee Submission (Local Storage backend) */
function initRSVP() {
  const openBtn = document.getElementById('btn-rsvp-open');
  const closeBtn = document.getElementById('btn-rsvp-close');
  const successCloseBtn = document.getElementById('btn-rsvp-success-close');
  const modal = document.getElementById('rsvp-modal');
  const form = document.getElementById('rsvp-form');
  const formContainer = document.getElementById('rsvp-form-container');
  const successMessage = document.getElementById('rsvp-success-message');

  const attendYesRadio = document.getElementById('attend-yes');
  const attendNoRadio = document.getElementById('attend-no');
  const companionGroup = document.getElementById('rsvp-companion-group');
  const mealGroup = document.getElementById('rsvp-meal-group');

  if (!openBtn || !modal) return;

  const STORAGE_KEY = 'wedding_rsvp_submissions';

  // Toggle meal and companion dropdown visibility based on attendance radio
  function toggleAttendanceFields() {
    if (attendNoRadio.checked) {
      companionGroup.style.display = 'none';
      mealGroup.style.display = 'none';
    } else {
      companionGroup.style.display = 'block';
      mealGroup.style.display = 'block';
    }
  }

  attendYesRadio.addEventListener('change', toggleAttendanceFields);
  attendNoRadio.addEventListener('change', toggleAttendanceFields);

  // Modal open/close controls
  openBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
    formContainer.style.display = 'block';
    successMessage.style.display = 'none';
    form.reset();
    toggleAttendanceFields(); // set initial visibility
    document.body.style.overflow = 'hidden';
  });

  function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  successCloseBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('rsvp-name').value.trim();
    const side = document.querySelector('input[name="rsvp-side"]:checked').value;
    const isAttending = document.querySelector('input[name="rsvp-attend"]:checked').value;
    const companionCount = isAttending === '참석' ? document.getElementById('rsvp-companion').value : '0';
    const mealPreference = isAttending === '참석' ? document.querySelector('input[name="rsvp-meal"]:checked').value : '없음';
    const message = document.getElementById('rsvp-message').value.trim();

    const rsvpRecord = {
      name,
      side,
      isAttending,
      companionCount,
      mealPreference,
      message,
      timestamp: new Date().getTime()
    };

    // Store in localStorage
    let currentRsvps = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    currentRsvps.push(rsvpRecord);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentRsvps));

    // Transition to success state
    formContainer.style.display = 'none';
    successMessage.style.display = 'flex';
    successMessage.style.flexDirection = 'column';
    successMessage.style.alignItems = 'center';
  });
}
