// DOM: piirrä tuotteet sivulle
import { tallennaTuotteet, tuotteet} from "./storage.js";
import { laskeYhteensa, muotoileEurot, laskeRivisumma } from "./math.js";

export function naytaTuotteet() {
  const lista = document.querySelector("#tuotelista");
  const yhteensa = document.querySelector("#yhteensa");

  lista.replaceChildren();

  tuotteet.forEach((tuote, indeksi) => {
    const rivi = document.createElement("li");
    const teksti = document.createElement("span");

    teksti.textContent =
      `${tuote.nimi} – ${tuote.maara} kpl × ` +
      `${muotoileEurot(tuote.hinta)} = ` +
      `${muotoileEurot(laskeRivisumma(tuote))} `;

    const poista = document.createElement("button");
    poista.type = "button";
    poista.textContent = "Poista";

    poista.addEventListener("click", () => {
      tuotteet.splice(indeksi, 1);
      tallennaTuotteet();
      naytaTuotteet();
    });

    rivi.append(teksti, poista);
    lista.appendChild(rivi);
  });

  yhteensa.textContent = muotoileEurot(laskeYhteensa());
}