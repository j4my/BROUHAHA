let data;
let taille = ["grand"];
let opacite = ["un"];
let police = ["bartle", "sixcaps", "squada"];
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

    let c = map(i, 0, smsListe.length, 20, 100);
    p.style("color", "hsl(" + c + ",50%, " + c + "%)");
    p.addClass(random(taille));
    p.addClass(random(police));
    p.addClass(random(opacite));
    let delay = i * 0.2;
    p.style("animation-delay", delay + "s");
  }
}
