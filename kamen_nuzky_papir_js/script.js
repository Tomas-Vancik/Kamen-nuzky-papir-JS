let zacatekID = document.getElementById("zacatek")
let vyberID = document.getElementById("vyber")
let hraID = document.getElementById("hra")
let vybranyPredmetID = document.getElementById("vybrany-predmet")
let PredmetAiID = document.getElementById("ai-predmet")
let vyhodnotitID = document.getElementById("vyhodnotit")
let vyhodnoceniID = document.getElementById("vyhodnoceni")
let vyhodnoceniNadpisID = document.getElementById("vyhodnoceni-nadpis")
let vyhodnoceniIkonkaID = document.getElementById("vyhodnoceni-ikonka")
let vyhodnoceniHlaskaID = document.getElementById("vyhodnoceni-hlasky")
let skoreID = document.getElementById("skore-celek")
let skoreHracID = document.getElementById("skore")
let skoreAiID = document.getElementById("skore-ai")
let pokracovatID = document.getElementById("pokracovat")
let znovuID = document.getElementById("znovu")
let jmenoID = document.getElementById("jmeno")
let jmenoInID = document.getElementById("jmenoIn")
let jmenoPotvrditID = document.getElementById("jmeno-potvrdit")
let ukazSkoreID = document.getElementById("ukaz-skore")
let skoreTabID = document.getElementById("skore-tab")
let skoreTabulkaID = document.getElementById("skore-tabulka")
let tabulkaZpetID = document.getElementById("tabulka-zpet")

document.getElementById("hrat").addEventListener("click", Start)


let predmety = [document.getElementById("kamen"), document.getElementById("nuzky"), document.getElementById("papir")]
let znaky = ["🌑", "✂️", "📄"]
let vybranyPredmet
let PredmetAi
let vyhra
let skoreHrac = 0
let skoreAi = 0
let jmenoHrace
let celkoveSkoreJmeno = []
let celkoveSkore = []
let tabulkaVygen = false

if (localStorage.getItem("Skore") != null && localStorage.getItem("SkoreJmeno") != null) {
    celkoveSkore = JSON.parse(localStorage.getItem("Skore"))
    celkoveSkoreJmeno = JSON.parse(localStorage.getItem("SkoreJmeno"))
    console.log("LocalStorage nacten")
}

ukazSkoreID.addEventListener("click", UkazSkore)

function UkazSkore() {
    zacatekID.style.display = "none"
    skoreTabID.style.display = "flex"

    if (tabulkaVygen == false) {
        for(let i = 0; i < celkoveSkore.length; i++) {
           let sloupec = document.createElement("tr")
           for (let j = 0; j < 2; j++) {
            let bunka = document.createElement("td")
            if (j == 0) {
                bunka.textContent = celkoveSkoreJmeno[i]
            }
            else if (j == 1) {
                bunka.textContent = celkoveSkore[i]
            }
            skoreTabulkaID.append(sloupec)
            sloupec.append(bunka)
           }
        }
        tabulkaVygen = true
    }
}

tabulkaZpetID.addEventListener("click", ZpetDoNabidky)

function ZpetDoNabidky() {
    skoreTabID.style.display = "none"
    zacatekID.style.display = "table"
}

jmenoPotvrditID.addEventListener("click", UlozJmeno)

function UlozJmeno() {
    jmenoHrace = jmenoInID.value
    jmenoID.style.display = "none"
    vyberID.style.display = "table"
    skoreID.style.display = "block"
    console.log(jmenoHrace)
}

for(let i = 0;i < predmety.length;i++) {
    predmety[i].onclick = function() {
        vybranyPredmet = znaky[predmety.indexOf(predmety[i])]
        vybranyPredmetID.textContent = vybranyPredmet
        vyberID.style.display = "none"
        hraID.style.display = "table"
        Hra()
    }
}

function Start() {
    zacatekID.style.display = "none"
    jmenoID.style.display = "table"
    
}

function Hra() {
    /*for(i=0; i < 1000; i++) {
        PredmetAiID.textContent = "🌑"
        PredmetAiID.textContent = "✂️"
    }*/
    let nahoda = Math.floor(Math.random() * 3)
    PredmetAiID.textContent = znaky[nahoda]
    PredmetAi = znaky[nahoda]

    if ((vybranyPredmet == "🌑" && PredmetAi == "✂️") || (vybranyPredmet == "✂️" && PredmetAi == "📄") || (vybranyPredmet == "📄" && PredmetAi == "🌑")) {
        vyhra = true
    }
    else if ((vybranyPredmet == "🌑" && PredmetAi == "📄") || (vybranyPredmet == "✂️" && PredmetAi == "🌑") || (vybranyPredmet == "📄" && PredmetAi == "✂️")) {
        vyhra = false
    }
    else {
        vyhra = "remiza"
    }
    setTimeout(() => {
        vyhodnotitID.style.display = "block"
    }, 1000);
}

vyhodnotitID.addEventListener("click", Vyhodnot)

function Vyhodnot() {
    hraID.style.display = "none"
    vyhodnotitID.style.display = "none"
    if (vyhra == true) {
        vyhodnoceniNadpisID.textContent = "Vyhrál si!"
        vyhodnoceniIkonkaID.setAttribute("class", "fa-solid fa-square-check")
        vyhodnoceniHlaskaID.textContent = "Gratulujeme!"
        skoreHrac++
        skoreHracID.textContent = skoreHrac
    }
    else if (!vyhra) {
        vyhodnoceniNadpisID.textContent = "Prohrál si!"
        vyhodnoceniIkonkaID.setAttribute("class", "fa-solid fa-square-xmark")
        vyhodnoceniHlaskaID.textContent = "Přístě to vyjde!"
        skoreAi++
        skoreAiID.textContent = skoreAi
    }
    else {
        vyhodnoceniNadpisID.textContent = "Remíza"
        vyhodnoceniIkonkaID.setAttribute("class", "fa-solid fa-square-minus")
        vyhodnoceniHlaskaID.textContent = "Zkus to znovu!"
        skoreHrac++
        skoreAi++
        skoreHracID.textContent = skoreHrac
        skoreAiID.textContent = skoreAi
    }
    vyhodnoceniID.style.display = "table"
}

pokracovatID.addEventListener("click", Pokracovat)
znovuID.addEventListener("click", HratZnovu)

function Pokracovat() {
    vyhodnoceniID.style.display = "none"
    vyberID.style.display = "table"
}

function HratZnovu() {
    if (localStorage.getItem("Skore") != null && localStorage.getItem("SkoreJmeno") != null) {
        celkoveSkore = JSON.parse(localStorage.getItem("Skore"))
        celkoveSkoreJmeno = JSON.parse(localStorage.getItem("SkoreJmeno"))
    }

    celkoveSkoreJmeno.push(jmenoHrace)
    celkoveSkore.push(skoreHrac + ":" + skoreAi)
    localStorage.setItem("Skore", JSON.stringify(celkoveSkore))
    localStorage.setItem("SkoreJmeno", JSON.stringify(celkoveSkoreJmeno))
    location.reload()
}