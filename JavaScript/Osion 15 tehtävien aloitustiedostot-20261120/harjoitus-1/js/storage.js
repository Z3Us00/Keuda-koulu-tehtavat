const STORAGE_KEY = "ostoskorinTuotteet";
export let tuotteet = [];

// localStorage: lue tallennetut tuotteet
export function lataaTuotteet() {
  try {
    const tallennetut = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    tuotteet = Array.isArray(tallennetut) ? tallennetut : [];
  } catch (virhe) {
    console.error("Tallennettuja tuotteita ei voitu lukea:", virhe);
    tuotteet = [];
  }
}

// localStorage: tallenna tuotteet
export function tallennaTuotteet() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tuotteet));
}
