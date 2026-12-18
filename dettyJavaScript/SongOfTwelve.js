function getDay(day){
	switch(day) {
			case 1: return "first";
			case 2: return "second";
			case 3: return "third";
			case 4: return "fourth";
			case 5: return "fifth";
			case 6: return "sixth";
			case 7: return "seventh";
			case 8: return "eighth";
			case 8: return "ninth";
			case 10: return "tenth";
			case 11: return "eleventh";
			case 12: return "twelfth";
			default: return "";
	}
		
}	

	function getGift(gift) {
	
		switch(gift) {
			case 1: return "A partridge in a pear tree";
			case 2: return "Two turtle doves";
			case 3: return "Three french hens";
			case 4: return "Four calling birds";
			case 5: return "Five goid rings";
			case 6: return "Six geese a laying";
			case 7: return "Seven swans a swimming";
			case 8: return "Eight maids a milking";
			case 8: return "Nine ladies dancing";
			case 10: return "Ten lords a leaping";
			case 11: return "Eleven piper piping";
			case 12: return "Twelve drummers drumming";
			default: return "";
			
	}
			
}
   
   for (int day = 1; day <= 12; day++){
   	console.log("on the " + getday(day) + "day of christmas, ");
   	console.log("my true love gave to me: ");
   		
   		for(int gift = day; gift <=1; gift --){
   		
   			if (gift == 1 && day > 1){
   			console.log("And " + getGift(gift));
   			
   		} 	else {
   			console.log(getgift(gift));
   			}
   			
   		}
   		console.log();
   		}  
   		
   		
   		
   		
   		
   		
   		
   		
   		
