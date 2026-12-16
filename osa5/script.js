const otsikko = document.querySelector("#otsikko");
const ohje = document.querySelector(".ohje");
const ensimmainen = document.querySelector("#lista li");
const kohteet = document.querySelectorAll("#lista li");

// Tehtävä 1: Otsikko ja ohje
otsikko.textContent = "Päivän ostokset"; // Vaihtaa otsikon
ohje.classList.add("piilotettu"); // Piilottaa ohjetekstin

// Tehtävä 2: Hinnat näkyviin
let summa=0;
for (const li of kohteet) {
  const hinta = Number(li.dataset.hinta);
  summa=summa+hinta;
  li.textContent += ` (${hinta.toFixed(2)} €)`;
}
const p = document.createElement("p");
p.textContent = `Kaikkien tuotteiden yhteishinta: ${summa.toFixed(2)} €`;
document.body.appendChild(p);

// Tehtävä 3: Kallein tuote
const jarjestetyt = Array.from(kohteet).toSorted((a, b) => Number(b.dataset.hinta) - Number(a.dataset.hinta));
jarjestetyt[0].classList.add("korostettu");

// Tehtävä 4: Joka toinen rivi
kohteet.forEach((li, index) => {
  if (index % 2 == 1) {
    li.classList.add("taustavari");
  }
} )
// CSS-valitsimen käyttö on kätevämpää, koska sillä voi muuttaa taustavärit suoraan ilman erillistä koodia

// Tehtävä 5: Konsolitutkimus
// document.querySelector(".eiOle"), palauttaa arvon null
const eiOle = document.querySelector(".eiOle");
//eiOle.textContent = "Ei ole"; // Aiheuttaa virheilmoituksen, sillä null-arvoiselle elementille ei voi asettaa textContent-ominaisuutta
console.log(eiOle?.textContent); // Palauttaa "undefined"
if (eiOle) {
  eiOle.textContent = "Ei ole"; // Auttaa suorittamaan koodin ilman virheilmoituksia
}