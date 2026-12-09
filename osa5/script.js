const otsikko = document.querySelector("#otsikko");
const ohje = document.querySelector(".ohje");
const ensimmainen = document.querySelector("#lista li");
const kohteet = document.querySelectorAll("#lista li");

// Tehtävä 1: Otsikko ja ohje
otsikko.textContent = "Päivän ostokset"; // Vaihtaa otsikon
ohje.classList.add("piilotettu"); // Piilottaa ohjetekstin