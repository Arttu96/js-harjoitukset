// Tehtävä 1: Esittely
let etunimi,ika,kaupunki;
etunimi="Arttu";
ika=29;
kaupunki="Järvenpää";
console.log("Olen "+etunimi+", "+ika+ " vuotta, "+kaupunki+"stä.");

//Tehtävä 2: Ostoskori. Kokeile eri luvuilla.
let tuote1=10.00;
let tuote2=5.00;
let tuote3=1.20;
console.log("Yhteensä: "+(tuote1+tuote2+tuote3).toFixed(2)+" €");

//Tehtävä 3: let vai const?
let laskuri=1;
console.log(laskuri);
laskuri = laskuri +1;
console.log(laskuri);
laskuri = laskuri +1;
console.log(laskuri);
laskuri = laskuri +1;
console.log(laskuri);
//const laskuri=1, Laskurin kasvattaminen ei onnistu, sillä const tyypin muuttujaa ei voi muuttaa sen luomisen jälkeen.

// Tehtävä 4: Tyyppien tutkiminen
// Keksi ja kokeile. Nämä ovat esimerkkejä ohjeesta:
console.log(typeof "Hei");     // string
console.log(typeof 42);        // number
console.log(typeof true);      // boolean
console.log(typeof undefined); // undefined
console.log(typeof null);      // null
console.log("5" * 2);          // Tulostaa laskutoimituksen, konsoli tulkitsee "5" numeroksi
console.log("5" + 2);          // Tulostaa merkkijonon, konsoli tulkitsee "5" merkkijonoksi
console.log(Number("abc"));    // Tulostaa NaN eli "not a number"