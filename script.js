// Fırından Sofraya
// Web sitesi JavaScript dosyası


// Sayfa tamamen yüklendiğinde çalışır
document.addEventListener("DOMContentLoaded", function () {

    console.log("Fırından Sofraya sitesi hazır!");

});


// "Tarifleri Keşfet" butonunu bul
const tarifleriKesfet = document.querySelector(".hero button");


// Butona tıklandığında tarifler bölümüne git
tarifleriKesfet.addEventListener("click", function () {

    const tariflerBolumu = document.querySelector(".tarifler");

    tariflerBolumu.scrollIntoView({
        behavior: "smooth"
    });

});