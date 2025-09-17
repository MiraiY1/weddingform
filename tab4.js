// Toggle handling
const storyToggle = document.getElementById("storyToggle");
const storyEditorBox = document.getElementById("storyEditorBox");
storyToggle.addEventListener("change", () => {
    storyEditorBox.style.display = storyToggle.checked ? "block" : "none";
});

const giftToggle = document.getElementById("giftToggle");
const giftBox = document.getElementById("giftBox");
giftToggle.addEventListener("change", () => {
    giftBox.style.display = giftToggle.checked ? "block" : "none";
});

// Tambah rekening
document.getElementById("addRekeningBtn").addEventListener("click", () => {
    const rekeningList = document.getElementById("rekeningList");

    const wrapper = document.createElement("div");
    wrapper.classList.add("rekening-item");

    wrapper.innerHTML = `
        <input type="text" class="bankInput" placeholder="Nama Bank">
        <input type="text" class="rekeningInput" placeholder="Nomor Rekening">
        <input type="text" class="atasNamaInput" placeholder="Atas Nama">
    `;
    rekeningList.appendChild(wrapper);
});

// Love Story editor commands
function execCmd(command) {
    document.execCommand(command, false, null);
}

// Finish button
document.getElementById("finishBtn").addEventListener("click", () => {
    const backsoundUrl = document.getElementById("backsoundUrl").value;
    const rsvpOn = document.getElementById("rsvpToggle").checked;
    const wishOn = document.getElementById("wishToggle").checked;
    const storyOn = document.getElementById("storyToggle").checked;
    const giftOn = document.getElementById("giftToggle").checked;

    let storyContent = "";
    if(storyOn) storyContent = document.getElementById("storyEditor").innerHTML;

    let rekeningData = [];
    if(giftOn){
        document.querySelectorAll(".rekening-item").forEach(item => {
            const bank = item.querySelector(".bankInput").value;
            const noRek = item.querySelector(".rekeningInput").value;
            const atasNama = item.querySelector(".atasNamaInput").value;
            if(bank && noRek && atasNama) rekeningData.push({bank, noRek, atasNama});
        });
    }

    const tab4Data = {
        backsoundUrl,
        rsvp: rsvpOn,
        wish: wishOn,
        story: {active: storyOn, content: storyContent},
        gift: {active: giftOn, rekening: rekeningData}
    };

    localStorage.setItem("tab4Data", JSON.stringify(tab4Data));
    alert("Data pengaturan undangan tersimpan!");
    window.location.href = "undangan.html";
});
