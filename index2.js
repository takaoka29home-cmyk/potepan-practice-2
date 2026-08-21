$(function(){
    
    let currentInput = "0";

    function updateDisplay(){
         $("#display").text(currentInput);
    }

    $(".btn").on("click", function(){

        const value = $(this).text();

        if(value === "AC"){
            currentInput = "0";
            updateDisplay();
            return;
        }

        if(value === "="){
            try{
                let formula = currentInput;

                if(/[+\-*\/]$/.test(formula)){
                    formula = formula.slice(0, -1);
                }

                currentInput = String(eval(formula));
            } catch (error){
                currentInput = "Error";
            }
            updateDisplay();
            return;
        }

        if (currentInput === "Error"){
            currentInput = "0";
        }

        if(["+", "-", "*", "/"].includes(value)){
            const lastChar = currentInput.slice(-1);
            if(["+", "-", "*", "/"].includes(lastChar)){
                currentInput = currentInput.slice(0, -1) + value;
            }else{
                currentInput += value;
            }
            updateDisplay();
            return;
        }

        if(value ==="."){

            const parts = currentInput.split(/[+\-*\/]/);
            const lastNumber = parts[parts.length-1];

            if(!lastNumber.includes(".")){
                currentInput +=".";
            }
            updateDisplay();
            return;
        }

        if (currentInput === "0"){
            if(value ==="00"){
                currentInput ="0";
            }else{
                currentInput = value;
            }
        }else{
            const lastChar = currentInput.slice(-1);
            if(["+", "-", "*", "/"].includes(lastChar) && value === "00"){
                currentInput +="0";
            }else{
                currentInput += value;
            }

        }
        updateDisplay();
    });
   
});