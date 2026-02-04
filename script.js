// ============================================
// IRMAS ABSENSI - MODERN JAVASCRIPT
// ============================================

// Configuration
const CONFIG = {
  WHATSAPP_NUMBER: "+6289657751448",
  DIVISI_LIST: [
    { id: "keagamaan", name: "Keagamaan & Kemasjidan", icon: "🕌" },
    { id: "humas", name: "Humas", icon: "📢" },
    { id: "sekretariat", name: "Kesekretariatan", icon: "📋" },
    { id: "pubdekdok", name: "Pubdekdok", icon: "📸" },
    { id: "phbi", name: "PHBI", icon: "📅" },
    { id: "psdm", name: "PSDM", icon: "👥" },
    { id: "bph", name: "Badan Pengawa Harian (BPH)", icon: "👑" },
  ],
  GUIDE_CONTENT: {
    title: "📚 Panduan Penggunaan",
    steps: [
      {
        title: "Isi Form Lengkap",
        description:
          "Masukkan nama lengkap, pilih divisi, dan tulis nama kegiatan yang dihadiri",
      },
      {
        title: "Periksa Data Preview",
        description: "Pastikan semua data sudah benar dengan melihat preview",
      },
      {
        title: "Kirim ke WhatsApp",
        description:
          "Klik tombol kirim untuk mengirim data langsung ke WhatsApp Sekretaris",
      },
      {
        title: "Konfirmasi",
        description: "Tunggu notifikasi berhasil dan data akan terkirim",
      },
    ],
    important: [
      "Data langsung ke WhatsApp: +6289657751448",
      "Tidak ada database - data langsung terkirim",
      "Pastikan koneksi internet stabil",
      "Data yang dikirim tidak dapat diubah",
    ],
  },
  INFO_CONTENT: {
    title: "🏢 Tentang IRMAS",
    description:
      "Ikatan Remaja Masjid Jami Nurul Falah Desa Ujungjaya adalah organisasi remaja muslim yang berfokus pada pengembangan spiritual, sosial, dan intelektual.",
    visi: "Menjadi wadah pengembangan remaja muslim yang berkualitas dan bermanfaat bagi masyarakat.",
    misi: [
      "Meningkatkan kualitas ibadah dan pemahaman agama",
      "Mengembangkan potensi dan kreativitas remaja",
      "Melaksanakan kegiatan sosial kemasyarakatan",
      "Membangun jaringan dan kerjasama dengan berbagai pihak",
    ],
  },
};

// State Management
const AppState = {
  user: null,
  currentDivisi: CONFIG.DIVISI_LIST[0].name,
  activeModal: null,
  isSubmitting: false,
};

// Initialize Main App
function renderMainApp() {
  const username = localStorage.getItem("irmas_user") || "Anggota IRMAS";
  const currentDate = new Date();

  document.getElementById("app").innerHTML = `
        <div class="app-main">
            <!-- Header -->
            <header class="app-header">
                <div class="header-left">
                    <button class="hamburger-btn" onclick="toggleMenu()">
                        <i class="fas fa-bars"></i>
                    </button>
                    <div class="logo-title">
                        <h1>IRMAS Absensi</h1>
                        <p>Sistem Digital</p>
                    </div>
                </div>
                <div class="header-right">
                    <div class="user-profile" onclick="toggleUserMenu()">
                        <div class="user-avatar">
                            <i class="fas fa-user"></i>
                        </div>
                        <div>
                            <div class="user-name">${username}</div>
                            <div class="user-status">Online</div>
                        </div>
                    </div>
                </div>
            </header>
            
            <!-- Main Content -->
            <main class="app-content">
                <!-- Dashboard Stats -->
                <div class="dashboard-grid">
                    <div class="dashboard-card">
                        <div class="card-header">
                            <div class="card-icon">
                                <i class="fas fa-calendar-day"></i>
                            </div>
                            <div class="card-title">
                                <h3>Tanggal Hari Ini</h3>
                                <p>${currentDate.toLocaleDateString("id-ID", { weekday: "long" })}</p>
                            </div>
                        </div>
                        <div class="card-content">
                            ${currentDate.toLocaleDateString("id-ID", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                        </div>
                    </div>
                    
                    <div class="dashboard-card">
                        <div class="card-header">
                            <div class="card-icon">
                                <i class="fas fa-clock"></i>
                            </div>
                            <div class="card-title">
                                <h3>Waktu Saat Ini</h3>
                                <p>Waktu Lokal</p>
                            </div>
                        </div>
                        <div class="card-content" id="currentTime">
                            ${currentDate.toLocaleTimeString("id-ID")}
                        </div>
                    </div>
                    
                    <div class="dashboard-card">
                        <div class="card-header">
                            <div class="card-icon">
                                <i class="fas fa-whatsapp"></i>
                            </div>
                            <div class="card-title">
                                <h3>WhatsApp</h3>
                                <p>Sekretaris IRMAS</p>
                            </div>
                        </div>
                        <div class="card-content small">
                            +62 896-5775-1448
                        </div>
                    </div>
                </div>
                
                <!-- Attendance Form -->
                <div class="attendance-form-container">
                    <div class="form-header">
                        <h2>
                            <i class="fas fa-clipboard-check"></i>
                            Form Absensi Kehadiran
                        </h2>
                        <p>Isi data kehadiran Anda untuk kegiatan IRMAS hari ini</p>
                    </div>
                    
                    <form id="attendanceForm">
                        <div class="form-grid">
                            <div class="form-field">
                                <label for="fullName">
                                    <i class="fas fa-user"></i>
                                    Nama Lengkap
                                </label>
                                <input type="text" 
                                       id="fullName" 
                                       placeholder="Masukkan nama lengkap Anda"
                                       required
                                       autocomplete="name">
                            </div>
                            
                            <div class="form-field">
                                <label for="activity">
                                    <i class="fas fa-tasks"></i>
                                    Nama Kegiatan
                                </label>
                                <input type="text" 
                                       id="activity" 
                                       placeholder="Contoh: Rapat, Pengajian, Bakti Sosial"
                                       required>
                            </div>
                        </div>
                        
                        <!-- Divisi Selection -->
                        <div class="divisi-selection">
                            <label style="display: block; margin-bottom: 1rem; font-weight: 500; color: #444;">
                                <i class="fas fa-users"></i>
                                Pilih Divisi Anda
                            </label>
                            <div class="divisi-grid" id="divisiGrid">
                                ${CONFIG.DIVISI_LIST.map(
                                  (divisi) => `
                                    <div class="divisi-option ${divisi.name === AppState.currentDivisi ? "selected" : ""}"
                                         data-divisi="${divisi.name}"
                                         onclick="selectDivisi('${divisi.name}')">
                                        <span class="divisi-icon">${divisi.icon}</span>
                                        <span>${divisi.name}</span>
                                    </div>
                                `,
                                ).join("")}
                            </div>
                        </div>
                        
                        <!-- Catatan -->
                        <div class="form-field">
                            <label for="notes">
                                <i class="fas fa-sticky-note"></i>
                                Catatan (Opsional)
                            </label>
                            <textarea id="notes" 
                                      placeholder="Tambahkan catatan jika diperlukan..."
                                      rows="3"></textarea>
                        </div>
                        
                        <!-- Submit Button -->
                        <div class="form-actions">
                            <button type="submit" class="submit-btn">
                                <i class="fab fa-whatsapp"></i>
                                Kirim Absensi ke WhatsApp
                            </button>
                        </div>
                    </form>
                    
                    <!-- Preview -->
                    <div class="preview-section">
                        <div class="preview-header">
                            <i class="fas fa-eye"></i>
                            <h3>Preview Data</h3>
                        </div>
                        <div class="preview-grid">
                            <div class="preview-item">
                                <div class="preview-label">Nama Lengkap</div>
                                <div class="preview-value" id="previewName">-</div>
                            </div>
                            <div class="preview-item">
                                <div class="preview-label">Divisi</div>
                                <div class="preview-value" id="previewDivisi">${AppState.currentDivisi}</div>
                            </div>
                            <div class="preview-item">
                                <div class="preview-label">Kegiatan</div>
                                <div class="preview-value" id="previewActivity">-</div>
                            </div>
                            <div class="preview-item">
                                <div class="preview-label">Tanggal</div>
                                <div class="preview-value">${currentDate.toLocaleDateString(
                                  "id-ID",
                                  {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric",
                                  },
                                )}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
        
        <!-- Hamburger Menu -->
        <div class="hamburger-menu" id="hamburgerMenu">
            <div class="menu-header">
                <button class="menu-close" onclick="toggleMenu()">
                    <i class="fas fa-times"></i>
                </button>
                <h2>IRMAS Menu</h2>
                <p>Navigasi & Informasi</p>
            </div>
            
            <div class="menu-content">
                <div class="menu-section">
                    <h3>Navigasi</h3>
                    <div class="menu-items">
                        <button class="menu-item active" onclick="showForm()">
                            <i class="fas fa-clipboard-check"></i>
                            <span>Form Absensi</span>
                        </button>
                        <button class="menu-item" onclick="showGuide()">
                            <i class="fas fa-book"></i>
                            <span>Panduan Penggunaan</span>
                        </button>
                        <button class="menu-item" onclick="showInfo()">
                            <i class="fas fa-info-circle"></i>
                            <span>Tentang IRMAS</span>
                        </button>
                    </div>
                </div>
                
                <div class="menu-section">
                    <h3>Divisi IRMAS</h3>
                    <div class="menu-items">
                        ${CONFIG.DIVISI_LIST.slice(0, 4)
                          .map(
                            (divisi) => `
                            <div class="menu-item">
                                <i class="fas fa-folder"></i>
                                <span>${divisi.name}</span>
                            </div>
                        `,
                          )
                          .join("")}
                    </div>
                </div>
                
                <div class="menu-section">
                    <h3>Sistem</h3>
                    <div class="menu-items">
                        <button class="menu-item" onclick="refreshData()">
                            <i class="fas fa-sync-alt"></i>
                            <span>Refresh Data</span>
                        </button>
                        <button class="menu-item" onclick="showSettings()">
                            <i class="fas fa-cog"></i>
                            <span>Pengaturan</span>
                        </button>
                    </div>
                </div>
            </div>
            
            <div class="menu-footer">
                <p>Dikembangkan oleh <strong>Agung Ubaiddillah</strong></p>
                <p>© 2024 IRMAS Nurul Falah</p>
            </div>
        </div>
        
        <!-- Menu Overlay -->
        <div class="menu-overlay" id="menuOverlay" onclick="toggleMenu()"></div>
        
        <!-- Modal Content -->
        <div class="modal-content" id="guideModal">
            <div class="modal-header">
                <i class="fas fa-book"></i>
                <h2>${CONFIG.GUIDE_CONTENT.title}</h2>
            </div>
            <div class="modal-body">
                ${CONFIG.GUIDE_CONTENT.steps
                  .map(
                    (step, index) => `
                    <div style="margin-bottom: 1.5rem;">
                        <h3 style="color: #4361ee;">${index + 1}. ${step.title}</h3>
                        <p>${step.description}</p>
                    </div>
                `,
                  )
                  .join("")}
                
                <div style="background: #f8f9fa; padding: 1.5rem; border-radius: 12px; margin-top: 2rem;">
                    <h3 style="color: #ef476f; margin-bottom: 1rem;">
                        <i class="fas fa-exclamation-triangle"></i> Penting!
                    </h3>
                    <ul style="color: #666;">
                        ${CONFIG.GUIDE_CONTENT.important
                          .map(
                            (item) => `
                            <li>${item}</li>
                        `,
                          )
                          .join("")}
                    </ul>
                </div>
            </div>
        </div>
        
        <div class="modal-content" id="infoModal">
            <div class="modal-header">
                <i class="fas fa-info-circle"></i>
                <h2>${CONFIG.INFO_CONTENT.title}</h2>
            </div>
            <div class="modal-body">
                <p>${CONFIG.INFO_CONTENT.description}</p>
                
                <h3>Visi</h3>
                <p>${CONFIG.INFO_CONTENT.visi}</p>
                
                <h3>Misi</h3>
                <ul>
                    ${CONFIG.INFO_CONTENT.misi
                      .map(
                        (item) => `
                        <li>${item}</li>
                    `,
                      )
                      .join("")}
                </ul>
                
                <h3>Struktur Divisi</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 1rem; margin-top: 1rem;">
                    ${CONFIG.DIVISI_LIST.map(
                      (divisi) => `
                        <div style="text-align: center; padding: 1rem; background: #f8f9fa; border-radius: 12px;">
                            <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">${divisi.icon}</div>
                            <div style="font-size: 0.9rem; font-weight: 500;">${divisi.name}</div>
                        </div>
                    `,
                    ).join("")}
                </div>
            </div>
        </div>
    `;

  setupApp();
}

// Setup App
function setupApp() {
  // Setup form
  setupForm();

  // Setup clock
  startClock();

  // Setup event listeners
  setupEventListeners();
}

// Setup Form
function setupForm() {
  const form = document.getElementById("attendanceForm");
  if (!form) return;

  // Add input listeners
  const inputs = form.querySelectorAll("input, textarea");
  inputs.forEach((input) => {
    input.addEventListener("input", updatePreview);
    input.addEventListener("change", updatePreview);
  });

  // Form submission
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    submitAttendance();
  });

  // Initial preview
  updatePreview();
}

// Select Divisi
window.selectDivisi = function (divisiName) {
  // Update UI
  document.querySelectorAll(".divisi-option").forEach((option) => {
    option.classList.remove("selected");
    if (option.getAttribute("data-divisi") === divisiName) {
      option.classList.add("selected");
    }
  });

  // Update state
  AppState.currentDivisi = divisiName;

  // Update preview
  updatePreview();
};

// Update Preview
function updatePreview() {
  const name = document.getElementById("fullName")?.value || "-";
  const activity = document.getElementById("activity")?.value || "-";

  // Update preview elements
  const previewName = document.getElementById("previewName");
  const previewDivisi = document.getElementById("previewDivisi");
  const previewActivity = document.getElementById("previewActivity");

  if (previewName) previewName.textContent = name;
  if (previewDivisi) previewDivisi.textContent = AppState.currentDivisi;
  if (previewActivity) previewActivity.textContent = activity;
}

// Submit Attendance
async function submitAttendance() {
  if (AppState.isSubmitting) return;
  AppState.isSubmitting = true;

  // Get form values
  const name = document.getElementById("fullName").value.trim();
  const activity = document.getElementById("activity").value.trim();
  const notes = document.getElementById("notes").value.trim();

  // Validation
  if (!name || !activity) {
    showToast("Harap lengkapi nama dan kegiatan!", "error");
    AppState.isSubmitting = false;
    return;
  }

  // Get current date and time
  const now = new Date();
  const dateStr = now.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const timeStr = now.toLocaleTimeString("id-ID");

  // Show loading
  const submitBtn = document.querySelector(".submit-btn");
  const originalHTML = submitBtn.innerHTML;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
  submitBtn.disabled = true;

  try {
    // Format WhatsApp message
    let message = `*ABSENSI IRMAS NURUL FALAH*%0A%0A`;
    message += `*Nama Lengkap:*%0A${name}%0A%0A`;
    message += `*Divisi:*%0A${AppState.currentDivisi}%0A%0A`;
    message += `*Kegiatan:*%0A${activity}%0A%0A`;
    message += `*Tanggal:*%0A${dateStr}%0A%0A`;
    message += `*Waktu Absen:*%0A${timeStr}%0A%0A`;

    if (notes) {
      message += `*Catatan:*%0A${notes}%0A%0A`;
    }

    message += `_Data absensi dikirim via Sistem Absensi IRMAS_%0A`;
    message += `_Dikembangkan oleh Agung Ubaiddillah_`;

    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    // Show success message
    showToast("Membuka WhatsApp...", "success");

    // Open WhatsApp after delay
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");

      // Reset form
      setTimeout(() => {
        document.getElementById("attendanceForm").reset();
        updatePreview();
        submitBtn.innerHTML = originalHTML;
        submitBtn.disabled = false;
        AppState.isSubmitting = false;

        showToast("Absensi berhasil dikirim!", "success");
      }, 1000);
    }, 500);
  } catch (error) {
    console.error("Error:", error);
    showToast("Terjadi kesalahan, coba lagi", "error");
    submitBtn.innerHTML = originalHTML;
    submitBtn.disabled = false;
    AppState.isSubmitting = false;
  }
}

// Toggle Hamburger Menu
window.toggleMenu = function () {
  const menu = document.getElementById("hamburgerMenu");
  const overlay = document.getElementById("menuOverlay");

  if (menu && overlay) {
    menu.classList.toggle("active");
    overlay.classList.toggle("active");
    document.body.style.overflow = menu.classList.contains("active")
      ? "hidden"
      : "";
  }
};

// Show Guide Modal
window.showGuide = function () {
  toggleMenu();
  setTimeout(() => {
    document.getElementById("guideModal").classList.add("active");
  }, 300);
};

// Show Info Modal
window.showInfo = function () {
  toggleMenu();
  setTimeout(() => {
    document.getElementById("infoModal").classList.add("active");
  }, 300);
};

// Show Form
window.showForm = function () {
  toggleMenu();
  // Scroll to form
  setTimeout(() => {
    document.querySelector(".attendance-form-container").scrollIntoView({
      behavior: "smooth",
    });
  }, 300);
};

// Start Clock
function startClock() {
  function updateClock() {
    const timeElement = document.getElementById("currentTime");
    if (timeElement) {
      const now = new Date();
      timeElement.textContent = now.toLocaleTimeString("id-ID");
    }
  }

  updateClock();
  setInterval(updateClock, 1000);
}

// Setup Event Listeners
function setupEventListeners() {
  // Close modal on overlay click
  document.addEventListener("click", function (e) {
    const guideModal = document.getElementById("guideModal");
    const infoModal = document.getElementById("infoModal");

    if (
      guideModal &&
      guideModal.classList.contains("active") &&
      !guideModal.contains(e.target) &&
      !e.target.closest(".menu-item")
    ) {
      guideModal.classList.remove("active");
    }

    if (
      infoModal &&
      infoModal.classList.contains("active") &&
      !infoModal.contains(e.target) &&
      !e.target.closest(".menu-item")
    ) {
      infoModal.classList.remove("active");
    }
  });

  // Escape key to close modals
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-content.active").forEach((modal) => {
        modal.classList.remove("active");
      });
    }
  });
}

// Logout
window.logout = function () {
  if (confirm("Yakin ingin logout?")) {
    localStorage.removeItem("irmas_auth");
    localStorage.removeItem("irmas_user");
    showToast("Berhasil logout", "info");
    setTimeout(() => {
      window.location.reload();
    }, 500);
  }
};

// Refresh Data
window.refreshData = function () {
  showToast("Data diperbarui", "success");
  updatePreview();
};

// Show Settings
window.showSettings = function () {
  toggleMenu();
  showToast("Fitur pengaturan dalam pengembangan", "info");
};

// Toggle User Menu
window.toggleUserMenu = function () {
  // Simple logout confirmation
  if (confirm("Ingin logout dari sistem?")) {
    logout();
  }
};

// Make functions globally available
window.initializeApp = initializeApp;
window.renderMainApp = renderMainApp;
