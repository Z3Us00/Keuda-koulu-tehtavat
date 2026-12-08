const input = document.querySelector("#msg");
const btn = document.querySelector("#submit");

input.value = sessionStorage.getItem("draft") ?? "";

input.addEventListener("input", () => {
    sessionStorage.setItem("draft", input.value);
    
});


btn.addEventListener("click", () => {
    //Lähetys logiikka
    console.log("CLICKED");
    sessionStorage.removeItem("draft");
});