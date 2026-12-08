
let result = document.querySelector("#result");
const buttons = document.querySelectorAll('.calc-btn');
const equals = document.querySelector("#equals");

const operators = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => a / b ?? "nan",
};

let equation = ""

buttons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        let value = e.target.value;
        equation += value;
    });
});

equals.addEventListener("click", () => {
    calcualteEquation();
    equation = "";
});

function checkValidity(){

}

function calcualteEquation(){
    let equationArr = equation.split(/([+\-*/])/);
    console.log(equationArr);
    
    let filtered = equationArr.map(n => 
        /[0-9]/.test(n) ? Number(n) : n);

    const op = filtered[1];
    console.log(op);
    
    const result_ = operators[op](filtered[0], filtered[2]);
    result.textContent = result_;
    console.log(result_);
}
