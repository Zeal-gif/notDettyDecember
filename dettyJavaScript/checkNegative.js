function checkNegative(numbers) {
	let total = 0;

	for(let index = 0; index < numbers.length; index++){
  		if (numbers[index]< 0) {
    			total++;
		}
	}
	return total;
}
let numbers = [-5, 2, -4, 8, -5, 3, -7];
let total = checkNegative(numbers); 
console.log("negative numbers is: " + total);

    
  
    







