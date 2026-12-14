// galetes.js - avis de galetes molt simple
// si ja s'ha acceptat abans, amaguem l'avis
if (localStorage.getItem("galetesAcceptades") == "si") {
  document.getElementById("galetes").style.display = "none";
}

function acceptarGaletes() {
  localStorage.setItem("galetesAcceptades", "si");
  document.getElementById("galetes").style.display = "none";
}
