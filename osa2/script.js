// Tehtävä 1: Esittely
let etunimi,ika,kaupunki;
etunimi="Aino";
ika=21;
kaupunki="Oulu";
// Tähän tulostus: Olen Aino, 21 vuotta, Oulusta. Esim.
console.log("Olen "+etunimi+", "+ika+ " vuotta, "+kaupunki+"sta.");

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

// Tehtävä 4: Tyyppien tutkiminen
// Keksi ja kokeile. Nämä ovat esimerkkejä ohjeesta:
console.log(typeof "Hei");     // string
console.log(typeof 42);        // number
console.log(typeof true);      // boolean
console.log(typeof undefined); //undefined
console.log(typeof null);      //null
console.log("5" * 2);
console.log("5" + 2);
console.log(Number("abc"));