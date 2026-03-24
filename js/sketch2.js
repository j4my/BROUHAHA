let data;
let taille = ["grand", "moyen", "petit", "tresgrand", "trespetit"];
let opacite = ["un", "huit", "six", "quatre", "deux"];
let police = ["jersey", "ellipse"]; //'faster','muellerhoff','honk','jersey','ellipse','nudles'
let contourTaille = ["cgrand", "cmoyen", "cpetit"];
function preload() {
  data = loadJSON("data.json");
}

function setup() {
  let smsListe = data.corpus.sms;
  smsListe = shuffle(smsListe); //la fonction suffle mélange une liste
  console.log("nbr sms : " + smsListe.length); // affiche le nombre de sms
  let texte = random(smsListe).cont;

  for (let i = 0; i < smsListe.length; i++) {
    let smsData = smsListe[i];
    let texte = smsData.cont;

    if (typeof texte == "object") {
      texte = texte.__text;
    }
    let p = createP(texte);

    let c = map(i, 0, smsListe.length, 170, 360);
    p.style("color", "hsl(" + c + ",100%, 82%)");
    p.addClass(random(taille));
    p.addClass(random(police));
    p.addClass(random(opacite));
    let delay = random(10);
    if (p.hasClass("jersey")) {
      p.style("animation-delay", delay + "s");
    }
  }
}
