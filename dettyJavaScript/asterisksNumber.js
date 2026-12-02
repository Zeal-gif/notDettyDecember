let result = "";
while (true) {
    const prompt = require("prompt-sync")();
    let digit= Number(prompt("Enter number 1 to 15 (22 to stop): "));
    if (digit === 22) {
        break;   
    }
    if (digit < 1 || digit > 15) {
        console.log("Invalid number");
        continue;
    } 
    let asterisks = "";
    for (let number = 0; number < num; number++) {
        asterisks = asterisks + "*";
    }
    total = total + asterisks + "\n";
}
console.log(total);



