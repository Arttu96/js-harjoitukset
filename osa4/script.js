// Tehtävä 1: Nimilista
const tuotteet = [
    { nimi: "Jäätelö", hinta: 2.2, kategoria: "herkut" },
    { nimi: "Sipsipussi", hinta: 4.2, kategoria: "herkut" },
    { nimi: "Tuoremehu", hinta: 1.9, kategoria: "juomat" },
    { nimi: "Limu", hinta: 3.1, kategoria: "juomat" },
];
const nimet = tuotteet.map((t) => t.nimi);
console.log(nimet.join(", "));

// Tehtävä 2: Hintasuodatin
function edullisemmat(raja) {
    const halvat = tuotteet.filter((t) => t.hinta < raja);
    return halvat;
}
console.table(edullisemmat(3)); // Listaa raja-arvon alittavat tuotteet taulukkoon

// Tehtävä 3: Keskihinta
const summa = tuotteet.reduce((yht, t) => yht + t.hinta, 0); // Tuotteiden summa
console.log(summa.toFixed(2));
const keskihinta = summa / tuotteet.length; // Laskee tuotteiden keskihinnan
console.log(keskihinta.toFixed(2));

// Tehtävä 4: Järjestys
const hinnanMukaan = tuotteet.toSorted((a, b) => b.hinta - a.hinta); // Listaa tuotteet järjestyksessä hinnan mukaan kalleimmasta halvimpaan
console.log(hinnanMukaan);
// Tarkistetaan, että taulukko on yhä alkuperäisessä järjestyksessä
console.log(tuotteet);

// Tehtävä 5: Kategoriat
const ryhmat = Object.groupBy(tuotteet, (t) => t.kategoria);
console.log(`juomat: ${ryhmat.juomat.length} tuotetta`);
console.log(`herkut: ${ryhmat.herkut.length} tuotetta`);

// Tehtävä 6: Hinnankorotus
// Kopioidaan ja muutetaan taulukon hintoja 10 % korkeammaksi
const kaikki = [...tuotteet];
const korotetutHinnat = kaikki.map((t) => ({ ...t, hinta: t.hinta * 1.1}));
console.table(korotetutHinnat);
// Tarkistetaan, että alkuperäinen taulukko on ennallaan
console.table(tuotteet);