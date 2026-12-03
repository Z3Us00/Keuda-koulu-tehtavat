import { tuotteet } from "./storage.js";
// Laskenta: yksittäisen tuotteen rivisumma
export function laskeRivisumma(tuote) {
  return tuote.hinta * tuote.maara;
}
// Laskenta: kaikkien tuotteiden kokonaissumma
export function laskeYhteensa() {
  return tuotteet.reduce((summa, tuote) => summa + laskeRivisumma(tuote), 0);
}
export function muotoileEurot(summa) {
  return summa.toLocaleString("fi-FI", {
    style: "currency",
    currency: "EUR",
  });
}