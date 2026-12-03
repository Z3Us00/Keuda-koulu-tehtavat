import { tallennaTuotteet, lataaTuotteet, tuotteet} from "./storage.js";
import { naytaTuotteet} from "./ui.js";

// DOM + laskenta + localStorage: käsittele lomakkeen lähetys
function lisaaTuote(tapahtuma) {
  tapahtuma.preventDefault();

  const lomake = tapahtuma.currentTarget;

  const nimi = lomake.elements.namedItem("nimi").value.trim();
  const hinta = Number(lomake.elements.namedItem("hinta").value);
  const maara = Number(lomake.elements.namedItem("maara").value);

  if (
    !nimi ||
    !Number.isFinite(hinta) ||
    hinta < 0 ||
    !Number.isInteger(maara) ||
    maara < 1
  ) {
    alert(
      "Anna tuotteen nimi, kelvollinen hinta " +
        "ja positiivinen kokonaislukumäärä.",
    );
    return;
  }

  tuotteet.push({ nimi, hinta, maara });

  tallennaTuotteet();
  naytaTuotteet();
  lomake.reset();
}

// DOM: käynnistä sovellus vasta, kun HTML on ladattu
function kaynnista() {
  lataaTuotteet();
  naytaTuotteet();

  document.querySelector("#tuotelomake").addEventListener("submit", lisaaTuote);
}

document.addEventListener("DOMContentLoaded", kaynnista);