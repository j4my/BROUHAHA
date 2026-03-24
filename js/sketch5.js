let data;
let taille = ["grand", "moyen", "petit", "tresgrand", "trespetit"];
let opacite = ["un","huit","six","quatre","deux"];
let police = ["nudles"]; //'faster','muellerhoff','honk','jersey','ellipse','nudles'
// let contourTaille = ["cgrand", "cmoyen", "cpetit"];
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

    //   for (let i = 0; i < smsListe.length; i++) {
    //     let smsData = smsListe[i];
    let texte = smsData.cont;

    if (typeof texte == "object") {
      texte = texte.__text;
    }
    let p = createP(texte);

    p.addClass(random(taille));
    if (i == 0) {
      p.addClass("barcode")
    }else {
      let c = map(i, 0, smsListe.length, -100, 100);
      p.style("color", "hsl(120," + c + "%, 30%)");
      p.addClass(random(police));
    }
    p.addClass(random(opacite));
    let delay = random(15);
    p.style("animation-delay", delay + "s");
  }
}
