function getDays(day){
	if (day == 1) 
			console.log("first");
		else if (day == 2) 
			console.log("second");
		else if (day == 3) 
			console.log("third");
		else if (day == 4)
			console.log("fourth");
		else if (day == 5) 
			console.log("fifth");
		else if (day == 6) 
			console.log("sixth");
		else if (day == 7)
			console.log("seventh");
		else if (day == 8)
			console.log("eighth");
		else if (day == 9)
			console.log("ninth");
		else if (day == 10)
			console.log("tenth");
		else if (day == 11) 
			console.log("eleventh");
		else if (day == 12)
			console.log("twelfth");
			
	}

	function getGift(gift, day) {
	
		if (gift == 1) {
		  if(day > 1)
		    console.log("And ");
		  console.log("a partridge in a pear tree");
	}
		else if(gift == 2)
			 console.log("Two turtle doves");
		else if(gift == 3) 
			console.log("Three french hens");
		else if(gift == 4) 
			console.log("Four calling birds");
		else if(gift == 5) 
			console.log("Five goid rings");
		else if(gift == 6) 
			console.log("Six geese a laying");
		else if(gift == 7) 
			console.log("Seven swans a swimming");
		else if(gift == 8) 
			console.log("Eight maids a milking");
		else if(gift == 9) 
			console.log("Nine ladies dancing");
		else if(gift == 10) 
			console.log("Ten lords a leaping");
		else if(gift == 11) 
			console.log("Eleven piper piping");
		else if(gift == 12) 
			console.log("Twelve drummers drumming");
			 
			
	}
   
   for (let day = 1; day <= 12; day++){
   
   	console.log("On the ");
   	getDays(day);
   	
   	console.log("day of christmas, ");
   	console.log("my true love gave to me: ");
   		
   		  for(let gift = day; gift >= 1; gift --){
   		      getGift(gift, day);
   			}
   			
   		console.log();
      }
  
   		
   		
   		
   		
   		
   		
   		
