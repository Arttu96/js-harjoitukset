// Tehtävä 1: Nimilista
const tuotteet = [
    { nimi: "Jäätelö", hinta: 2.2, kategoria: "herkut" },
    { nimi: "Sipsipussi", hinta: 4.2, kategoria: "herkut" },
    { nimi: "Tuoremehu", hinta: 1.9, kategoria: "juomat" },
    { nimi: "Limu", hinta: 3.1, kategoria: "juomat" },
];
const nimet = tuotteet.map((t) => t.nimi);
console.log(nimet.join(", "));