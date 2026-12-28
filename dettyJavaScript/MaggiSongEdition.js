const prompt = require("prompt-sync")();
function getDays(day){
        if (day == 1) 
			//console.log("On the ");
			process.stdout.write("first ");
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
		    //console.log("And ");
		    process.stdout.write("And ");
		  console.log("fufu and egusi");
	}
		else if(gift == 2)
			 console.log("Two gizdodo");
		else if(gift == 3) 
			console.log("Three party jellof");
		else if(gift == 4) 
			console.log("Four peppered turkey");
		else if(gift == 5) 
			console.log("Five meat pies");
		else if(gift == 6) 
			console.log("Six plates of fried rice");
		else if(gift == 7) 
			console.log("Seven portion of moi moi");
		else if(gift == 8) 
			console.log("Eight pieces of suya");
		else if(gift == 9) 
			console.log("Nine pieces of akara");
		else if(gift == 10) 
			console.log("Ten puff puff");
		else if(gift == 11) 
			console.log("Eleven portion of ofada rice");
		else if(gift == 12) 
			console.log("Twelve pieces of grilled chicken");
			 
			
	}

   let day = Number(prompt("Enter a day between 1 and 12: "));

   if (day >= 1 && day <= 12){
   
   	//console.log("On the ");
   	process.stdout.write("On the ");
   	getDays(day);
   	
   	console.log("day of christmas, my  MAGGI gave to me:");
   		
   		  for(let gift = day; gift >= 1; gift --){
   		      getGift(gift, day);
   			}
   			}
   else {
   		console.log("wetin dey worry you, enter correct day nah.");
      }

