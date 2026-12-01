index.js
const { fifaData } = require('./fifa.js');

function finallerdekiGolSayilari(data) {
  let sonuc = {};

  let finaller = data.filter((mac) => {
    return mac["Stage"] === "Final";
  });

  finaller.forEach((mac) => {
    let takimAdi = mac["Home Team Name"];
    let golSayisi = mac["Home Team Goals"];

    let deplasmanTakimi = mac["Away Team Name"];
    let deplasmanGolleri = mac["Away Team Goals"];

    if (!sonuc[takimAdi]) {
      sonuc[takimAdi] = 0;
    }

    sonuc[takimAdi] += golSayisi;

    if (!sonuc[deplasmanTakimi]) {
      sonuc[deplasmanTakimi] = 0;
    }

    sonuc[deplasmanTakimi] += deplasmanGolleri;
  });

  return sonuc;
}
