const screen = document.querySelector(".screen");
const buttons = document.querySelectorAll(".calc-button");

let currentInput = "";

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.textContent.trim();

        // Clear screen
        if (value === "C") {
            currentInput = "";
            screen.textContent = "0";
        }

        // Backspace
        else if (value === "←") {
            currentInput = currentInput.slice(0, -1);
            screen.textContent = currentInput || "0";
        }

        // Calculate result
        else if (value === "=") {
            try {
                currentInput = eval(
                    currentInput
                        .replace(/÷/g, "/")
                        .replace(/×/g, "*")
                        .replace(/−/g, "-")
                ).toString();

                screen.textContent = currentInput;
            } catch {
                screen.textContent = "Error";
                currentInput = "";
            }
        }

        // Operators and numbers
        else {
            currentInput += value;
            screen.textContent = currentInput;
        }
    });
});