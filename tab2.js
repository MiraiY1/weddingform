document.getElementById('nextBtn').addEventListener('click', function() {
    // Ambil semua input Detail Acara 1
    const namaAcara1 = document.getElementById('nama_acara1').value;
    const tanggalAcara1 = document.getElementById('tanggal_acara1').value;
    const jamAcara1 = document.getElementById('jam_acara1').value;
    const venue1 = document.getElementById('venue1').value;
    const alamat1 = document.getElementById('alamat1').value;
    const gmap1 = document.getElementById('gmap1').value;

    // Ambil semua input Detail Acara 2
    const namaAcara2 = document.getElementById('nama_acara2').value;
    const tanggalAcara2 = document.getElementById('tanggal_acara2').value;
    const jamAcara2 = document.getElementById('jam_acara2').value;
    const venue2 = document.getElementById('venue2').value;
    const alamat2 = document.getElementById('alamat2').value;
    const gmap2 = document.getElementById('gmap2').value;

    // Validasi minimal acara 1 wajib diisi
    if(!namaAcara1 || !tanggalAcara1 || !jamAcara1 || !venue1 || !alamat1){
        alert("Harap isi semua field Acara 1 sebelum melanjutkan.");
        return;
    }

    // Simpan data tab2 ke localStorage
    const tab2Data = {
        acara1: {namaAcara1, tanggalAcara1, jamAcara1, venue1, alamat1, gmap1},
        acara2: {namaAcara2, tanggalAcara2, jamAcara2, venue2, alamat2, gmap2}
    };
    localStorage.setItem('tab2Data', JSON.stringify(tab2Data));

    // Arahkan ke tab3.html (misal data tambahan atau undangan)
    window.location.href = "tab3.html";
});
