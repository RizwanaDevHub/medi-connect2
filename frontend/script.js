// ============================================
// MEDICONNECT - Healthcare Platform JS
// ============================================

// ============================================
// LOADER
// ============================================
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) { loader.classList.add('hidden'); }
    initAnimations();
  }, 800);
});

// ============================================
// DARK MODE TOGGLE
// ============================================
function initTheme() {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeIcon(next);
}

function updateThemeIcon(theme) {
  const icons = document.querySelectorAll('.theme-icon');
  icons.forEach(icon => {
    icon.className = 'theme-icon ' + (theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon');
  });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));
}

// ============================================
// PAGE NAVIGATION (SPA)
// ============================================
function showPage(pageId) {
  document.querySelectorAll('.page-section').forEach(p => p.classList.remove('active'));
  const page = document.getElementById(pageId);
  if (page) {
    page.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(initAnimations, 100);
  }

  document.querySelectorAll('.nav-link[data-page]').forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-page') === pageId);
  });

  history.pushState({ page: pageId }, '', `#${pageId}`);
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();

  const hash = location.hash.replace('#', '') || 'home';
  showPage(hash);

  document.querySelectorAll('[data-page]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showPage(el.getAttribute('data-page'));
      const navbarCollapse = document.querySelector('.navbar-collapse');
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        navbarCollapse.classList.remove('show');
      }
    });
  });

  window.addEventListener('popstate', (e) => {
    if (e.state && e.state.page) showPage(e.state.page);
  });

  initCounters();
  initRatingStars();
  initChatUI();
  initDoctorFilters();
  initForms();
  initUploadArea();
  initDashboardTabs();
  initAvailabilityToggle();
});

// ============================================
// COUNTER ANIMATION
// ============================================
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = 'true';
        const target = parseInt(entry.target.dataset.target);
        const duration = 1500;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          entry.target.textContent = Math.floor(current).toLocaleString() + (entry.target.dataset.suffix || '');
        }, 16);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ============================================
// STAR RATING
// ============================================
function initRatingStars() {
  const stars = document.querySelectorAll('.star-rating-interactive label');
  stars.forEach((star, idx) => {
    star.addEventListener('click', () => {
      const ratingInput = document.getElementById('ratingValue');
      if (ratingInput) ratingInput.value = idx + 1;
      stars.forEach((s, i) => {
        s.style.color = i <= idx ? '#f59e0b' : 'var(--gray-200)';
      });
    });
    star.addEventListener('mouseenter', () => {
      stars.forEach((s, i) => {
        s.style.color = i <= idx ? '#f59e0b' : 'var(--gray-200)';
      });
    });
  });
  const ratingWrap = document.querySelector('.star-rating-interactive');
  if (ratingWrap) {
    ratingWrap.addEventListener('mouseleave', () => {
      const val = parseInt(document.getElementById('ratingValue')?.value || 0);
      stars.forEach((s, i) => {
        s.style.color = i < val ? '#f59e0b' : 'var(--gray-200)';
      });
    });
  }
}

// ============================================
// CHAT UI
// ============================================
function initChatUI() {
  const sendBtn = document.getElementById('sendBtn');
  const chatInput = document.getElementById('chatInput');
  const chatMessages = document.getElementById('chatMessages');

  if (!sendBtn || !chatInput || !chatMessages) return;

  const botReplies = [
    "I understand your concern. Let me review your symptoms.",
    "Thank you for sharing this information. Could you describe the pain on a scale of 1-10?",
    "I'd recommend we schedule a follow-up consultation.",
    "Based on your symptoms, I'll prescribe some medication.",
    "Please ensure you take the medication with meals.",
  ];
  let replyIdx = 0;

  function sendMessage() {
    const msg = chatInput.value.trim();
    if (!msg) return;

    const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const msgEl = document.createElement('div');
    msgEl.className = 'message sent';
    msgEl.innerHTML = `
      <div class="message-avatar"><i class="fas fa-user"></i></div>
      <div>
        <div class="message-bubble">${escapeHtml(msg)}</div>
        <div class="message-time">${time}</div>
      </div>
    `;
    chatMessages.appendChild(msgEl);
    chatInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
      const reply = botReplies[replyIdx % botReplies.length];
      replyIdx++;
      const replyEl = document.createElement('div');
      replyEl.className = 'message';
      replyEl.innerHTML = `
        <div class="message-avatar" style="background:linear-gradient(135deg,#10b981,#059669)"><i class="fas fa-user-md"></i></div>
        <div>
          <div class="message-bubble">${reply}</div>
          <div class="message-time">${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</div>
        </div>
      `;
      chatMessages.appendChild(replyEl);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1200);
  }

  sendBtn.addEventListener('click', sendMessage);
  chatInput.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ============================================
// DOCTOR SEARCH & FILTER
// ============================================
function initDoctorFilters() {
  const searchInput = document.getElementById('doctorSearch');
  const specFilter = document.getElementById('specFilter');
  const availFilter = document.getElementById('availFilter');

  function filterDoctors() {
    const search = (searchInput?.value || '').toLowerCase();
    const spec = (specFilter?.value || '').toLowerCase();
    const avail = (availFilter?.value || '');

    document.querySelectorAll('.doctor-card-wrap').forEach(card => {
      const name = (card.dataset.name || '').toLowerCase();
      const cardSpec = (card.dataset.spec || '').toLowerCase();
      const cardAvail = card.dataset.avail || '';

      const matchSearch = !search || name.includes(search) || cardSpec.includes(search);
      const matchSpec = !spec || cardSpec === spec;
      const matchAvail = !avail || cardAvail === avail;

      card.style.display = matchSearch && matchSpec && matchAvail ? '' : 'none';
    });
  }

  searchInput?.addEventListener('input', filterDoctors);
  specFilter?.addEventListener('change', filterDoctors);
  availFilter?.addEventListener('change', filterDoctors);
}

// ============================================
// FORM VALIDATION
// ============================================
function initForms() {
  // Registration form
  const regForm = document.getElementById('registerForm');
if (regForm) {
  regForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateRegForm()) return;

    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPass').value;
    const role = document.getElementById('userRole').value;

    const res = await fetch('http://localhost:3000/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, role })
    });

    const data = await res.text();
    showToast('success', 'Registered', data);
    setTimeout(() => showPage('login'), 1500);
  });
}

  // Login form
  const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPass').value;

    const res = await fetch('http://localhost:3000/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (data.length > 0) {
      showToast('success', 'Login Success', 'Welcome back!');
      setTimeout(() => showPage('patient-dashboard'), 1500);
    } else {
      showToast('error', 'Login Failed', 'Invalid Email or Password');
    }
  });
}

  // Appointment form
  const apptForm = document.getElementById('appointmentForm');
if (apptForm) {
  apptForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateApptForm()) return;

    const patient_name = document.getElementById('patientName').value;
    const doctor_name = document.getElementById('docName').value;
    const date = document.getElementById('apptDate').value;
    const time = document.getElementById('apptTime').value;

    const res = await fetch('http://localhost:3000/appointment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ patient_name, doctor_name, date, time })
    });

    const data = await res.text();
    showToast('success', 'Appointment', data);
  });
}

  // Feedback form
  async function submitFeedback() {
  const patient_name = document.getElementById('feedName').value;
  const doctor_name = document.getElementById('feedDoctor').value;
  const rating = document.getElementById('ratingValue').value;
  const comment = document.getElementById('feedComment').value;

  const res = await fetch('http://localhost:3000/feedback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ patient_name, doctor_name, rating, comment })
  });

  const data = await res.text();
  showToast('success', 'Feedback', data);
}

  // Prescription form
  const prescForm = document.getElementById('prescriptionForm');
  if (prescForm) {
    prescForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('success', 'Prescription Sent', 'Prescription has been sent to the patient.');
      prescForm.reset();
    });
  }
}

function validateRegForm() {
  const name = document.getElementById('regName')?.value.trim();
  const email = document.getElementById('regEmail')?.value.trim();
  const pass = document.getElementById('regPass')?.value;
  const confirm = document.getElementById('regConfirm')?.value;

  if (!name || !email || !pass || !confirm) {
    showToast('error', 'Validation Error', 'Please fill in all required fields.'); return false;
  }
  if (!/\S+@\S+\.\S+/.test(email)) {
    showToast('error', 'Invalid Email', 'Please enter a valid email address.'); return false;
  }
  if (pass.length < 6) {
    showToast('error', 'Weak Password', 'Password must be at least 6 characters.'); return false;
  }
  if (pass !== confirm) {
    showToast('error', 'Password Mismatch', 'Passwords do not match.'); return false;
  }
  return true;
}

function validateApptForm() {
  const name = document.getElementById('patientName')?.value.trim();
  const date = document.getElementById('apptDate')?.value;
  const time = document.getElementById('apptTime')?.value;
  if (!name || !date || !time) {
    showToast('error', 'Incomplete Form', 'Please fill in all required fields.'); return false;
  }
  return true;
}

// ============================================
// FEEDBACK SUBMISSION
// ============================================
function submitFeedback() {
  const name = document.getElementById('feedName')?.value || 'Anonymous';
  const rating = document.getElementById('ratingValue')?.value || 5;
  const comment = document.getElementById('feedComment')?.value || '';
  const doctor = document.getElementById('feedDoctor')?.value || 'Dr. Sarah Johnson';

  const stars = '★'.repeat(parseInt(rating)) + '☆'.repeat(5 - parseInt(rating));
  const newReview = document.createElement('div');
  newReview.className = 'review-card animate-in visible';
  newReview.innerHTML = `
    <div class="d-flex justify-content-between align-items-start mb-2">
      <div class="d-flex align-items-center gap-2">
        <div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--secondary));display:flex;align-items:center;justify-content:center;color:white;font-size:0.85rem;font-weight:600;">${name[0]}</div>
        <div>
          <strong style="font-size:0.88rem;color:var(--gray-800);">${name}</strong>
          <div style="font-size:0.75rem;color:var(--gray-400);">${doctor}</div>
        </div>
      </div>
      <div style="color:#f59e0b;font-size:1rem;">${stars}</div>
    </div>
    <p style="font-size:0.85rem;color:var(--gray-500);margin:0;">${comment}</p>
    <div style="font-size:0.72rem;color:var(--gray-400);margin-top:0.5rem;">${new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})}</div>
  `;

  const reviewsContainer = document.getElementById('reviewsContainer');
  if (reviewsContainer) {
    reviewsContainer.insertBefore(newReview, reviewsContainer.firstChild);
  }

  document.getElementById('feedbackForm').reset();
  document.querySelectorAll('.star-rating-interactive label').forEach(s => s.style.color = 'var(--gray-200)');
  document.getElementById('ratingValue').value = '0';
  showToast('success', 'Feedback Submitted!', 'Thank you for your review.');
}

// ============================================
// UPLOAD AREA
// ============================================
function initUploadArea() {
  const uploadArea = document.getElementById('uploadArea');
  const fileInput = document.getElementById('fileInput');

  if (!uploadArea || !fileInput) return;

  uploadArea.addEventListener('click', () => fileInput.click());
  uploadArea.addEventListener('dragover', e => { e.preventDefault(); uploadArea.classList.add('dragover'); });
  uploadArea.addEventListener('dragleave', () => uploadArea.classList.remove('dragover'));
  uploadArea.addEventListener('drop', e => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
  });
  fileInput.addEventListener('change', () => handleFiles(fileInput.files));
}

function handleFiles(files) {
  const list = document.getElementById('fileList');
  if (!list) return;
  Array.from(files).forEach(file => {
    const item = document.createElement('div');
    item.className = 'd-flex align-items-center gap-2 p-2 mb-2 rounded';
    item.style.background = 'var(--gray-50)';
    item.innerHTML = `<i class="fas fa-file-medical" style="color:var(--primary)"></i><span style="font-size:0.85rem;flex:1">${file.name}</span><span style="font-size:0.75rem;color:var(--gray-400)">${(file.size/1024).toFixed(1)}KB</span>`;
    list.appendChild(item);
  });
  showToast('success', 'File Uploaded', `${files.length} file(s) uploaded successfully.`);
}

// ============================================
// DASHBOARD TABS
// ============================================
function initDashboardTabs() {
  const tabs = document.querySelectorAll('.sidebar-link[data-tab]');
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      const target = tab.getAttribute('data-tab');
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.dashboard-tab').forEach(t => t.classList.remove('active'));
      const targetEl = document.getElementById(target);
      if (targetEl) targetEl.classList.add('active');
    });
  });
}

// ============================================
// AVAILABILITY TOGGLE
// ============================================
function initAvailabilityToggle() {
  const toggle = document.getElementById('availToggle');
  const statusText = document.getElementById('availStatus');
  if (!toggle || !statusText) return;
  toggle.addEventListener('change', () => {
    statusText.textContent = toggle.checked ? 'Available' : 'Offline';
    statusText.style.color = toggle.checked ? 'var(--secondary)' : 'var(--danger)';
    showToast(toggle.checked ? 'success' : 'warning',
      toggle.checked ? 'You are now Available' : 'You are now Offline',
      toggle.checked ? 'Patients can book your appointments.' : 'No new appointments will be booked.');
  });
}

// ============================================
// VIDEO CALL
// ============================================
function startVideoCall() {
  const placeholder = document.getElementById('videoPlaceholder');
  const callStatus = document.getElementById('callStatus');
  if (placeholder) {
    placeholder.innerHTML = '<div style="text-align:center;color:rgba(255,255,255,0.8)"><div style="font-size:3rem;margin-bottom:1rem;">📹</div><div style="font-size:1.1rem;font-weight:600;">Connecting...</div><div style="font-size:0.85rem;opacity:0.6;margin-top:0.5rem">Please wait while we connect you</div></div>';
    setTimeout(() => {
      placeholder.innerHTML = '<div style="text-align:center;color:rgba(255,255,255,0.8)"><div style="font-size:4rem;margin-bottom:0.5rem;">👨‍⚕️</div><div style="font-size:0.9rem;font-weight:600;">Dr. Sarah Johnson</div><div style="font-size:0.75rem;opacity:0.6;">Connected • 00:00</div></div>';
      if (callStatus) { callStatus.textContent = 'Connected'; callStatus.style.color = 'var(--secondary)'; }
      startCallTimer();
    }, 2000);
  }
  showToast('success', 'Video Call Started', 'You are now connected with the doctor.');
}

function endCall() {
  const placeholder = document.getElementById('videoPlaceholder');
  if (placeholder) {
    placeholder.innerHTML = '<i class="fas fa-video-slash" style="font-size:3rem;color:rgba(255,255,255,0.15);margin-bottom:0.5rem;display:block"></i><div style="color:rgba(255,255,255,0.4);font-size:0.85rem">Call Ended</div>';
  }
  const callStatus = document.getElementById('callStatus');
  if (callStatus) { callStatus.textContent = 'Idle'; callStatus.style.color = 'var(--gray-400)'; }
  if (callTimer) clearInterval(callTimer);
  showToast('info', 'Call Ended', 'Your teleconsultation session has ended.');
}

let callTimer;
let callSeconds = 0;
function startCallTimer() {
  callSeconds = 0;
  callTimer = setInterval(() => {
    callSeconds++;
    const m = String(Math.floor(callSeconds/60)).padStart(2,'0');
    const s = String(callSeconds%60).padStart(2,'0');
    const timerEl = document.getElementById('callTimer');
    if (timerEl) timerEl.textContent = `${m}:${s}`;
  }, 1000);
}

let muted = false;
function toggleMute() {
  muted = !muted;
  const btn = document.getElementById('muteBtn');
  if (btn) {
    btn.innerHTML = muted ? '<i class="fas fa-microphone-slash"></i>' : '<i class="fas fa-microphone"></i>';
    btn.style.background = muted ? 'var(--warning)' : 'rgba(255,255,255,0.2)';
  }
  showToast('info', muted ? 'Muted' : 'Unmuted', muted ? 'Your microphone is muted.' : 'Your microphone is active.');
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(type, title, message) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.style.cssText = 'position:fixed;top:80px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:0.5rem;max-width:320px;';
    document.body.appendChild(container);
  }

  const colors = {
    success: { bg: '#d1fae5', border: '#10b981', icon: 'fa-check-circle', iconColor: '#10b981' },
    error: { bg: '#fee2e2', border: '#ef4444', icon: 'fa-exclamation-circle', iconColor: '#ef4444' },
    warning: { bg: '#fef3c7', border: '#f59e0b', icon: 'fa-exclamation-triangle', iconColor: '#f59e0b' },
    info: { bg: '#e0f2fe', border: '#0ea5e9', icon: 'fa-info-circle', iconColor: '#0ea5e9' },
  };
  const c = colors[type] || colors.info;

  const toast = document.createElement('div');
  toast.style.cssText = `background:${c.bg};border:1px solid ${c.border};border-left:4px solid ${c.border};border-radius:10px;padding:1rem 1.25rem;box-shadow:0 4px 20px rgba(0,0,0,0.1);display:flex;align-items:flex-start;gap:0.75rem;animation:fadeInRight 0.3s ease;`;
  toast.innerHTML = `
    <i class="fas ${c.icon}" style="color:${c.iconColor};font-size:1.1rem;margin-top:0.1rem;flex-shrink:0"></i>
    <div style="flex:1">
      <strong style="font-size:0.88rem;color:#1e293b;display:block;margin-bottom:0.2rem">${title}</strong>
      <span style="font-size:0.8rem;color:#64748b">${message}</span>
    </div>
    <button onclick="this.parentElement.remove()" style="background:none;border:none;cursor:pointer;color:#94a3b8;font-size:0.85rem;padding:0;line-height:1;margin-top:0.1rem">✕</button>
  `;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(20px)'; toast.style.transition = 'all 0.3s ease'; setTimeout(() => toast.remove(), 300); }, 4000);
}

// ============================================
// DOCTOR BOOKING TRIGGER
// ============================================
function bookDoctor(name, spec) {
  showPage('appointments');
  setTimeout(() => {
    const docInput = document.getElementById('docName');
    if (docInput) docInput.value = name + ' – ' + spec;
  }, 100);
}

function startChat(doctorName) {
  showPage('teleconsultation');
  setTimeout(() => {
    const header = document.getElementById('chatDoctorName');
    if (header) header.textContent = doctorName;
  }, 100);
}

// ============================================
// DOWNLOAD PRESCRIPTION
// ============================================
function downloadPrescription() {
  showToast('success', 'Download Started', 'Your prescription PDF is being downloaded.');
}

// ============================================
// SET MIN DATE FOR APPOINTMENTS
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  const dateInput = document.getElementById('apptDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }
});
