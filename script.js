// Toggle Menu Mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Fitur Penyimpanan & Unduh File CV
const cvUploadInput = document.getElementById('cvUploadInput');
const downloadCvBtn = document.getElementById('downloadCvBtn');
const cvStatus = document.getElementById('cvStatus');

window.addEventListener('DOMContentLoaded', () => {
  const savedCvData = localStorage.getItem('nenden_cv_file');
  const savedCvName = localStorage.getItem('nenden_cv_name');

  if (savedCvData && savedCvName) {
    downloadCvBtn.href = savedCvData;
    downloadCvBtn.setAttribute('download', savedCvName);
    cvStatus.innerHTML = `<i class="fas fa-check-circle" style="color:#16a34a;"></i> File CV tersimpan di browser: <strong>${savedCvName}</strong>`;
  }
});

cvUploadInput.addEventListener('change', function () {
  const file = this.files[0];
  if (!file) return;

  if (file.size > 4 * 1024 * 1024) {
    alert('Ukuran file terlalu besar. Maksimal 4 MB untuk penyimpanan browser.');
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const base64Data = e.target.result;
    localStorage.setItem('nenden_cv_file', base64Data);
    localStorage.setItem('nenden_cv_name', file.name);

    downloadCvBtn.href = base64Data;
    downloadCvBtn.setAttribute('download', file.name);
    cvStatus.innerHTML = `<i class="fas fa-check-circle" style="color:#16a34a;"></i> Berhasil disimpan: <strong>${file.name}</strong>`;
  };
  reader.readAsDataURL(file);
});