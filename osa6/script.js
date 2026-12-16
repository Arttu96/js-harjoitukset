const nappi = document.querySelector("#nappi");
const laskuri = document.querySelector("#laskuri");
let klikkaukset = 0;

nappi.addEventListener("click", () => {
  klikkaukset++;
  laskuri.textContent = `Klikkauksia: ${klikkaukset}`;
});

// Tehtävä 1: Laskuri
const nollaa = document.querySelector("#nollaa");
const miinus = document.querySelector("#miinus");
nollaa.addEventListener("click", () => {
    klikkaukset = 0;
    laskuri.textContent = `Klikkauksia: ${klikkaukset}`;
})
miinus.addEventListener("click", () => {
    klikkaukset--;
    if (klikkaukset < 0) {
        klikkaukset = 0;
        laskuri.textContent = `Klikkauksia: ${klikkaukset}`;
    }
    laskuri.textContent = `Klikkauksia: ${klikkaukset}`;
})