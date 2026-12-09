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