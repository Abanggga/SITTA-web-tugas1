// =============================================================
// AUTH
// =============================================================

/**
 * Memeriksa apakah pengguna sudah login.
 * Jika belum, redirect ke halaman login.
 * @returns {Object|null} Data pengguna yang sedang login, atau null.
 */
function requireAuth() {
  const raw = sessionStorage.getItem('sittaUser');
  if (!raw) {
    window.location.href = 'index.html';
    return null;
  }
  return JSON.parse(raw);
}

// =============================================================
// TOAST NOTIFICATION
// =============================================================

/**
 * Menampilkan notifikasi toast sementara di pojok kanan bawah layar.
 * @param {string} msg  - Pesan yang ditampilkan.
 * @param {'success'|'error'|'info'|'warning'} [type='info'] - Tipe notifikasi.
 */
function showToast(msg, type = 'info') {
  const ICON_MAP = {
    success: 'check_circle',
    error:   'error',
    info:    'info',
    warning: 'warning',
  };
  const COLOR_MAP = {
    success: 'border-green-500',
    error:   'border-red-500',
    info:    'border-blue-500',
    warning: 'border-yellow-500',
  };

  // Buat atau temukan container toast
  let container = document.getElementById('toast-ct');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-ct';
    container.className = 'fixed bottom-6 right-6 z-[9999] flex flex-col gap-2';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = [
    'flex items-center gap-3',
    'bg-[#1c1c1e] text-white',
    'px-5 py-3 rounded-xl shadow-lg',
    'text-sm font-medium border-l-4',
    COLOR_MAP[type] ?? 'border-blue-500',
    'max-w-xs',
  ].join(' ');

  toast.innerHTML = `
    <span class="material-symbols-outlined text-[18px]"
          style="font-variation-settings:'FILL' 1">
      ${ICON_MAP[type] ?? 'info'}
    </span>
    ${msg}
  `;

  container.appendChild(toast);
  setTimeout(() => toast.remove(), 6000);
}

// =============================================================
// MODAL HELPERS
// =============================================================

/**
 * Membuka modal dengan ID tertentu (hapus class 'hidden', tambah 'flex').
 * @param {string} id - ID elemen modal.
 */
function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');
  el.classList.add('flex');
}

/**
 * Menutup modal dengan ID tertentu (hapus class 'flex', tambah 'hidden').
 * @param {string} id - ID elemen modal.
 */
function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('flex');
  el.classList.add('hidden');
}

// Tutup semua modal saat pengguna menekan tombol Escape
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  document.querySelectorAll('[id$="-modal"]').forEach((modal) => {
    modal.classList.remove('flex');
    modal.classList.add('hidden');
  });
});

// =============================================================
// LOGOUT
// =============================================================

/** Membuka konfirmasi modal logout. */
function confirmLogout() {
  openModal('logout-modal');
}

/** Menghapus sesi dan mengarahkan pengguna ke halaman login. */
function doLogout() {
  sessionStorage.removeItem('sittaUser');
  window.location.href = 'index.html';
}

// =============================================================
// GREETING
// =============================================================

/**
 * Mengembalikan salam sesuai jam saat ini.
 * @returns {string} Teks salam dalam Bahasa Indonesia.
 */
function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Selamat Pagi';
  if (hour < 17) return 'Selamat Siang';
  return 'Selamat Malam';
}

// =============================================================
// NUMBER FORMATTER
// =============================================================

/**
 * Memformat angka menjadi format lokal Indonesia (titik sebagai pemisah ribuan).
 * @param {number} n - Angka yang akan diformat.
 * @returns {string} String angka yang sudah diformat.
 */
function formatNumber(n) {
  return Number(n).toLocaleString('id-ID');
}

// =============================================================
// DARK MODE
// =============================================================

/**
 * Menginisialisasi dark mode berdasarkan preferensi yang disimpan di localStorage.
 * Dipanggil otomatis saat script dimuat.
 */
function initDarkMode() {
  // Hapus class anti-flash setelah script dimuat
  document.documentElement.classList.remove('dark-pre');

  const isDark = localStorage.getItem('sittaDark') === '1';
  if (isDark) document.body.classList.add('dark');

  // Sinkronkan semua toggle di halaman
  document.querySelectorAll('.dark-mode-input').forEach((input) => {
    input.checked = isDark;
  });
}

/**
 * Mengaktifkan atau menonaktifkan dark mode, dan menyimpan preferensi.
 * @param {boolean} checked - true untuk mengaktifkan dark mode.
 */
function toggleDarkMode(checked) {
  document.body.classList.toggle('dark', checked);
  localStorage.setItem('sittaDark', checked ? '1' : '0');

  // Sinkronkan semua toggle di halaman
  document.querySelectorAll('.dark-mode-input').forEach((input) => {
    input.checked = checked;
  });
}

// Inisialisasi dark mode saat script pertama kali dimuat
initDarkMode();
