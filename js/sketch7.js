let data;
let taille = ["grand", "moyen", "petit", "tresgrand", "trespetit"];
let opacite = ["un"];
let police = ["jersey", "ellipse","barcode","jersey", "ellipse","jersey", "ellipse","jersey", "ellipse"]; //'faster','muellerhoff','honk','jersey','ellipse','nudles'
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

    //   for (let i = 0; i < smsListe.length; i++) {
    //     let smsData = smsListe[i];
    let texte = smsData.cont;

    if (typeof texte == "object") {
      texte = texte.__text;
    }
    let p = createP(texte);
    // let couleur = random(0,360)
    // let c = map(i, 0, smsListe.length, 20, 80);
    // p.style("color", "hsl(" + random(0,360) + ",50%, " + c + "%)");
    p.addClass(random(taille));
    p.addClass(random(police));
    p.addClass(random(opacite));
    let delay = random(15);
    p.style("animation-delay", delay + "s");
  }
}
