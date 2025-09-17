const fotoInput = document.getElementById("fotoPasangan");
const previewImage = document.getElementById("previewImage");

// Tampilkan preview saat user pilih foto
fotoInput.addEventListener("change", function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            previewImage.setAttribute("src", e.target.result);
            previewImage.style.display = "block";
        }
        reader.readAsDataURL(file);
    }
});

// Simpan ke localStorage saat klik Next
document.getElementById("nextBtn").addEventListener("click", function() {
    if (!fotoInput.files[0]) {
        alert("Harap upload 1 foto pasangan sebelum melanjutkan.");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        localStorage.setItem("fotoPasangan", e.target.result); // simpan base64
        window.location.href = "tab4.html"; // lanjut ke tab 4 (misal ringkasan)
    }
    reader.readAsDataURL(fotoInput.files[0]);
});
