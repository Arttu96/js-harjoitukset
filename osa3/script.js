// Tehtävä 1: Lämpötilamuunnin
const celsiusFahrenheitiksi = (c) => c * 9 / 5 + 32;
// Muunnetaan celsiusasteet fahrenheiteiksi
console.log(-20+"C = "+celsiusFahrenheitiksi(-20)+"F");
console.log(0+"C = "+celsiusFahrenheitiksi(0)+"F");
console.log(25+"C = "+celsiusFahrenheitiksi(25)+"F");

// Tehtävä 2: Arvosana
// Määritellään funktio
function arvosana(pisteet) {
    if (pisteet < 0 || pisteet > 100) {
        return "Virheellinen pistemäärä";
    } else if (pisteet < 50) {
        return "Arvosana: 0";
    } else if (pisteet < 60) {
        return "Arvosana: 1";
    } else if (pisteet < 70) {
        return "Arvosana: 2";
    } else if (pisteet < 80) {
        return "Arvosana: 3";
    } else if (pisteet < 90) {
        return "Arvosana: 4";
    } else if (pisteet <= 100) {
        return "Arvosana: 5";
    }
}
// Kokeillaan funktiota eri arvoilla
console.log(arvosana(87));
console.log(arvosana(102));
console.log(arvosana(43));
console.log(arvosana(57));
console.log(arvosana(65));
console.log(arvosana(76));
console.log(arvosana(100));
console.log(arvosana(-2));

// Tehtävä 3: Tervehdys oletusarvolla
const tervehdi = (nimi, kieli = "fi") => {
   if (kieli == "en") {
    return `Hello, ${nimi}!`;
   } else if (kieli == "sv") {
    return `Hej, ${nimi}!`;
   } else {
       return `Hei, ${nimi}!`;
   }
}
console.log(tervehdi("Arttu"));
console.log(tervehdi("Arttu", "en"));
console.log(tervehdi("Arttu", "sv"));

// Tehtävä 4: FizzBuzz
for (let i = 1; i <= 30; i++) {
    console.log(i);
    if (i % 3 == 0 && i % 5 != 0) {
        console.log("Fizz");
    } else if (i % 5 == 0 && i % 3 != 0) {
        console.log("Buzz");
    } else if (i % 3 == 0 && i % 5 == 0) {
        console.log("FizzBuzz");
    }
}

// Tehtävä 5: Puuttuvat tiedot
const asetukset = { teema: null, fonttikoko: 0 };
asetukset.teema = "vaalea";
console.log(`Teema: ${asetukset.teema ?? "vaalea"}`);
console.log(`Fonttikoko: ${asetukset.fonttikoko ?? 1}`); // ??-operaattori antaa varmuusarvon vain, jos sen arvo on null tai undefined
console.log(`Teema: ${asetukset.teema || "vaalea"}`);
console.log(`Fonttikoko: ${asetukset.fonttikoko || 1}`); // ||-operaattori korvaa myös arvot 0, "" ja false