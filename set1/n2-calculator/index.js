
const operations = require("./operations");
const formatResult = require("./formatter");
const os = require("os");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ask(question) {
    return new Promise(resolve => rl.question(question, resolve));
}

async function calculator() {
    while (true) {
        console.log("\n===== N2 CALCULATOR =====");
        console.log("1. Addition");
        console.log("2. Subtraction");
        console.log("3. Multiplication");
        console.log("4. Division");
        console.log("5. Average");
        console.log("6. Exit");

        const choice = await ask("\nChoose operation: ");

        if (choice === "6") {
            console.log("Thank you for using the calculator!");
            break;
        }

        const operationMap = {
            "1": "add",
            "2": "subtract",
            "3": "multiply",
            "4": "divide",
            "5": "average"
        };

        const operation = operationMap[choice];

        if (!operation) {
            console.log("Error: Invalid operation. Please choose 1-6.");
            continue;
        }

        const firstInput = await ask("Enter first number: ");
        const secondInput = await ask("Enter second number: ");

        const first = Number(firstInput);
        const second = Number(secondInput);

        if (
            firstInput.trim() === "" ||
            secondInput.trim() === "" ||
            !Number.isFinite(first) ||
            !Number.isFinite(second)
        ) {
            console.log("Error: Please enter valid numbers.");
            continue;
        }

        try {
            let result;

            switch (operation) {
                case "add":
                    result = operations.add(first, second);
                    break;
                case "subtract":
                    result = operations.subtract(first, second);
                    break;
                case "multiply":
                    result = operations.multiply(first, second);
                    break;
                case "divide":
                    result = operations.divide(first, second);
                    break;
                case "average":
                    result = operations.average([first, second]);
                    break;
            }

            console.log("\nResult: " + formatResult(operation, [first, second], result));
            console.log("Operating System: " + os.platform());

        } catch (error) {
            console.log("Error: " + error.message);
        }
    }

    rl.close();
}

calculator();
