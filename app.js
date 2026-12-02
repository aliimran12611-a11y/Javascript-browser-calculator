function calc(operator) {
            let number1 = Number(prompt("Enter A First Number"));
            let number2 = Number(prompt("Enter A Second Number"));
            let Result

            if (operator == "+") {
                Result = number1 + number2
            }
            else if (operator == "-") {
                Result = number1 - number2
            }
            else if (operator == "-") {
                Result = number1 - number2
            }
            else if (operator = "*") {
                Result = number1 * number2
            }
            else if (operator = "/") {
                Result = number1 / number2
            }
            document.getElementById("result").innerHTML = Result
        }