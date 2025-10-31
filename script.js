
const submitButton = document.getElementById('submitBtn');
const namaInput = document.getElementById('nama');
const pesanInput = document.getElementById('pesan');

submitButton.addEventListener('click', function() {
    
    if (namaInput.value.trim() === '' || pesanInput.value.trim() === '') {
        document.getElementById('kontak').style.backgroundColor = '#ffdddd';
        alert('ERROR: Nama dan Pesan tidak boleh kosong. Mohon lengkapi formulir!');
    }

    const namaPengirim = namaInput.value.trim();
    alert(`Pesan dari ${namaPengirim} berhasil dikirim! `);

    document.getElementById('kontak').style.backgroundColor = 'white';
    document.getElementById('contactForm').reset();
});

document.addEventListener('DOMContentLoaded', function() {
    const footerText = document.querySelector('footer p');
    footerText.textContent = `© 2025 Portofolio Razik `;
});