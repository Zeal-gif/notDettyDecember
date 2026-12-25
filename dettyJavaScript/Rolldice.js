 
 const numbers = new Array(11);
 
 for(let digit = 0; digit< numbers.length; digit++){
    numbers[digit] = 0;
} 
 for(let rolled = 0; rolled < 36000000;  rolled++){
 
 	 let count1 = Math.floor(Math.random() * 6) + 1;
	 let count2 = Math.floor(Math.random() * 6) + 1;
	  
   	let sum = count1 + count2;
   	numbers[sum - 2] ++;
   	
 }
 for(let num = 0; num < numbers.length; num++){
 
      console.log((num + 2) + " " + numbers[num]);
      }
 








