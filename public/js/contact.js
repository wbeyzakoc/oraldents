// Tab değiştirme fonksiyonu
function showTab(tabName) {
    // Tüm tab içeriklerini gizle
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
    });

    // Tüm tab butonlarından active class'ını kaldır
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(button => {
        button.classList.remove('active');
    });

    // Seçilen tab'ı göster
    document.getElementById(tabName).classList.add('active');

    // Seçilen butona active class'ını ekle
    event.target.classList.add('active');

    // Başarı mesajını gizle
    document.getElementById('successMessage').style.display = 'none';
}

// Dosya yükleme önizleme fonksiyonu
document.getElementById('dentalPhoto').addEventListener('change', function (e) {
    const file = e.target.files[0];
    const preview = document.getElementById('filePreview');
    const previewImage = document.getElementById('previewImage');
    const uploadArea = document.querySelector('.file-upload-area');

    if (file) {
        // Dosya boyutu kontrolü (5MB)
        if (file.size > 5 * 1024 * 1024) {
            alert('Dosya boyutu 5MB\'dan büyük olamaz.');
            this.value = '';
            return;
        }

        // Dosya tipi kontrolü
        if (!file.type.startsWith('image/')) {
            alert('Lütfen sadece resim dosyası seçin.');
            this.value = '';
            return;
        }

        const reader = new FileReader();
        reader.onload = function (e) {
            previewImage.src = e.target.result;
            preview.style.display = 'block';
            uploadArea.style.display = 'none';
        };
        reader.readAsDataURL(file);
    }
});

// Dosya kaldırma fonksiyonu
function removeFile() {
    document.getElementById('dentalPhoto').value = '';
    document.getElementById('filePreview').style.display = 'none';
    document.querySelector('.file-upload-area').style.display = 'block';
}

// Randevu formu gönderme
document.getElementById('appointmentForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = new FormData(this);
    const data = Object.fromEntries(formData);

    // Form validasyonu
    if (!data.name || !data.email || !data.phone || !data.date || !data.branch) {
        alert('Lütfen tüm zorunlu alanları doldurun.');
        return;
    }

    // E-posta validasyonu
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('Lütfen geçerli bir e-posta adresi girin.');
        return;
    }

    // Telefon validasyonu
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    if (!phoneRegex.test(data.phone)) {
        alert('Lütfen geçerli bir telefon numarası girin.');
        return;
    }

    // Tarih kontrolü (bugünden önceki tarih olamaz)
    const selectedDate = new Date(data.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        alert('Geçmiş bir tarih seçemezsiniz.');
        return;
    }

    // Başarı mesajı göster
    showSuccessMessage('Randevunuz başarıyla alındı! En kısa sürede size dönüş yapacağız.');

    // Formu temizle
    this.reset();
});

// Fiyat formu gönderme
document.getElementById('pricingForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = new FormData(this);
    const data = Object.fromEntries(formData);

    // Form validasyonu
    if (!data.firstName || !data.lastName || !data.email || !data.phone || !data.branch || !data.dentalPhoto) {
        alert('Lütfen tüm zorunlu alanları doldurun ve fotoğraf yükleyin.');
        return;
    }

    // E-posta validasyonu
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('Lütfen geçerli bir e-posta adresi girin.');
        return;
    }

    // Telefon validasyonu
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    if (!phoneRegex.test(data.phone)) {
        alert('Lütfen geçerli bir telefon numarası girin.');
        return;
    }

    // Başarı mesajı göster
    showSuccessMessage('Fiyat talebiniz alındı! Fotoğrafınız incelendikten sonra size detaylı fiyat bilgisi gönderilecek.');

    // Formu temizle
    this.reset();
    removeFile();
});

// Başarı mesajı gösterme fonksiyonu
function showSuccessMessage(message) {
    const successMessage = document.getElementById('successMessage');
    const successText = document.getElementById('successText');

    successText.textContent = message;
    successMessage.style.display = 'block';

    // Sayfayı yukarı kaydır
    successMessage.scrollIntoView({ behavior: 'smooth' });

    // 5 saniye sonra mesajı gizle
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 5000);
}

// Sayfa yüklendiğinde bugünün tarihini minimum tarih olarak ayarla
document.addEventListener('DOMContentLoaded', function () {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('appointmentDate').setAttribute('min', today);
});

// Telefon numarası formatlaması
document.getElementById('appointmentPhone').addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 0) {
        if (value.length <= 3) {
            value = value;
        } else if (value.length <= 6) {
            value = value.slice(0, 3) + ' ' + value.slice(3);
        } else if (value.length <= 8) {
            value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6);
        } else {
            value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6, 8) + ' ' + value.slice(8, 10);
        }
    }
    e.target.value = value;
});

document.getElementById('pricingPhone').addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 0) {
        if (value.length <= 3) {
            value = value;
        } else if (value.length <= 6) {
            value = value.slice(0, 3) + ' ' + value.slice(3);
        } else if (value.length <= 8) {
            value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6);
        } else {
            value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6, 8) + ' ' + value.slice(8, 10);
        }
    }
    e.target.value = value;
});

// Form animasyonları
const formGroups = document.querySelectorAll('.form-group');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
});

formGroups.forEach((group) => {
    group.style.opacity = '0';
    group.style.transform = 'translateY(20px)';
    group.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(group);
});