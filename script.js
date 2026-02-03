(()=>{
    const resultInput = document.getElementById("result");
    let currentInput = "";
    
    document.querySelectorAll(".buttons button").forEach(button => {
    button.addEventListener("click", () => {
    const value = button.textContent;
    
    if (value === "C") {
    currentInput = "";
    } 
    
    else if (value === "=") {
    try {
    currentInput = eval(currentInput).toString();
    } catch {
    currentInput = "Error";
    }
    } else {
    currentInput += value;
    }
    resultInput.value = currentInput;
});
});
})()