document.getElementById('nextBtn').addEventListener('click', function() {
    // Ambil semua input
    const namaPasangan = document.getElementById('nama_pasangan').value;

    const namaPria = document.getElementById('nama_pria').value;
    const panggilanPria = document.getElementById('panggilan_pria').value;
    const lahirPria = document.getElementById('lahir_pria').value;
    const ortuPria = document.getElementById('ortu_pria').value;

    const namaWanita = document.getElementById('nama_wanita').value;
    const panggilanWanita = document.getElementById('panggilan_wanita').value;
    const lahirWanita = document.getElementById('lahir_wanita').value;
    const ortuWanita = document.getElementById('ortu_wanita').value;

    // Validasi
    if(!namaPasangan || !namaPria || !panggilanPria || !lahirPria || !ortuPria ||
       !namaWanita || !panggilanWanita || !lahirWanita || !ortuWanita){
        alert("Harap isi semua field sebelum melanjutkan.");
        return;
    }

    // Simpan data tab 1 ke localStorage
    const tab1Data = {
        namaPasangan,
        mempelaiPria: {namaPria, panggilanPria, lahirPria, ortuPria},
        mempelaiWanita: {namaWanita, panggilanWanita, lahirWanita, ortuWanita}
    };
    localStorage.setItem('tab1Data', JSON.stringify(tab1Data));

    // Arahkan ke tab 2
    window.location.href = "tab2.html"; // nanti buat file tab2.html
});
