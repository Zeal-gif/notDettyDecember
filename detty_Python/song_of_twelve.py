	def get_day(day):
		match day:
			case 1: return "first"
			case 2: return "second"
			case 3: return "third"
			case 4: return "fourth"
			case 5: return "fifth"
			case 6: return "sixth"
			case 7: return "seventh"
			case 8: return "eighth"
			case 8: return "ninth"
			case 10: return "tenth"
			case 11: return "eleventh"
			case 12: return "twelfth"
			case_: return ""
	
	def get_gift(gift):
		match gift:
			case 1: return "A partridge in a pear tree"
			case 2: return "Two turtle doves"
			case 3: return "Three french hens"
			case 4: return "Four calling birds"
			case 5: return "Five goid rings"
			case 6: return "Six geese a laying"
			case 7: return "Seven swans a swimming"
			case 8: return "Eight maids a milking"
			case 8: return "Nine ladies dancing"
			case 10: return "Ten lords a leaping"
			case 11: return "Eleven piper piping"
			case 12: return "Twelve drummers drumming"
			cse_: return ""
		
   
   	for day in range (1, 13):
   		print("on the ", getday(day), "day of christmas, ");
   		print("my true love gave to me: ");
   		
   		for gift in range(0, -1):
   		
   			if gift == 1 && day > 1:
   			print("And ", getGift(gift));
   			
   		 	else 
   			print(getgift(gift));
   			
   			
   		
   		print();
   		  
   		
