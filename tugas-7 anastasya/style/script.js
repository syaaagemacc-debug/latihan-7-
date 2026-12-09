
// ==================================
// 1. FUNGSI GANTI WARNA TEMA
// ==================================

const btnTema = document.getElementById("btnToggleTema");

btnTema.addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        btnTema.textContent = "🌙 Tema Gelap";
    } else {
        btnTema.textContent = "☀️ Tema Terang";
    }

});


// ==================================
// 2. FUNGSI MODAL KONTAK
// ==================================

const btnKontak = document.getElementById("btnKontak");
const modalKontak = document.getElementById("modalKontak");
const btnTutupModal = document.getElementById("btnTutupModal");

btnKontak.addEventListener("click", function () {
    modalKontak.hidden = false;
});

btnTutupModal.addEventListener("click", function () {
    modalKontak.hidden = true;
});


// ==================================
// 3. FUNGSI DETAIL KEAHLIAN
// ==================================

const skillButtons = document.querySelectorAll(".skill-badge");

const modalSkill = document.getElementById("modalSkill");
const modalSkillTitle = document.getElementById("modalSkillTitle");
const modalSkillInfo = document.getElementById("modalSkillInfo");

const btnTutupModalSkill =
    document.getElementById("btnTutupModalSkill");

skillButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const judul = button.getAttribute("data-title");
        const informasi = button.getAttribute("data-info");

        modalSkillTitle.textContent = judul;
        modalSkillInfo.textContent = informasi;

        modalSkill.hidden = false;

    });

});

btnTutupModalSkill.addEventListener("click", function () {
    modalSkill.hidden = true;
});


// ==================================
// 4. MENUTUP MODAL KETIKA KLIK LUAR
// ==================================

modalKontak.addEventListener("click", function (event) {
    if (event.target === modalKontak) {
        modalKontak.hidden = true;
    }
});

modalSkill.addEventListener("click", function (event) {
    if (event.target === modalSkill) {
        modalSkill.hidden = true;
    }
});

console.log("Semua JavaScript berhasil dijalankan!");
