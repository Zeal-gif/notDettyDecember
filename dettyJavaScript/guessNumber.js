const prompt = require("prompt-sync")();

let guess = 7;
	for(let count = 0; count >= 0; count ++){
	
	let num = Number(prompt("enter number : "));
	
	if(num < guess ){
	console.log("the number guessed is very low: ");
	}
	if(num > guess){
	
	console.log("the number guessed is very high: ");
	}
	if (num == guess){
	console.log("congratulations: ");
	break;
	} 
	}
	
	
	
	
	
	
	

