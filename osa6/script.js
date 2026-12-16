const nappi = document.querySelector("#nappi");
const laskuri = document.querySelector("#laskuri");
let klikkaukset = 0;

nappi.addEventListener("click", () => {
  klikkaukset++;
  laskuri.textContent = `Klikkauksia: ${klikkaukset}`;
});

// Tehtävä 1: Laskuri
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

// Tehtävä 2: Merkkilaskuri
const syote = document.querySelector("#syote");
const merkit = document.querySelector("#merkit");
syote.addEventListener("input", function () {
    let merkki = syote.value.length;
    merkit.textContent = `${merkki} / 50 merkkiä`;
    if (merkki > 50) {
        syote.classList.add("yli50");
    }
    else {
        syote.classList.remove("yli50");
    }
})

// Tehtävä 3: Teemanvaihto
const teema = document.querySelector("#teema");
teema.addEventListener("click", () => {
    document.body.classList.toggle("tumma");
    if (document.body.classList.contains("tumma")) {
        teema.textContent = "Aseta vaalea teema";
    }
    else {
        teema.textContent = "Aseta tumma teema";
    }
    }
)

// Tehtävä 4: Valittu hedelmä
const lista = document.getElementById("lista");

lista.addEventListener("click", function(e) {
    if (e.target.tagName == "LI") {
        lista.querySelectorAll("li").forEach(li => {
            li.classList.remove("valittu");
        });
        e.target.classList.add("valittu");
        let p = document.getElementById("tulos");
        if (!p) {
            p = document.createElement("tulos");
            p.id = "tulos";
            lista.after(p);
        }
        p.textContent = e.target.textContent;
    }
})


