def get_day(day):
	
		if day == 1: 
			print("first", end="")
		elif day == 2: 
			print("second", end="")
		elif day == 3:
			print("third", end="")
		elif day == 4:
			print("fourth", end="")
		elif day == 5:
			print("fifth", end="")
		elif day == 6:
			print("sixth", end="")
		elif day == 7:
			print("seventh", end="")
		elif day == 8:
			print("eighth", end="")
		elif day == 9:
			print("ninth", end="")
		elif day == 10:
			print("tenth", end="")
		elif day == 11: 
			print("eleventh", end="")
		elif day == 12:
			print("twelfth", end="")
			

def get_gift(gift, day) :
	
		if gift == 1:
		  if day > 1:
		     print("And ", end="")
		  print("fufu and egusi")
	
		elif gift == 2:
			 print("Two gizdodo")
		elif gift == 3:
			print("Three party jellof")
		elif gift == 4: 
			print("Four peppered turkey")
		elif gift == 5: 
			print("Five meat pies")
		elif gift == 6: 
			print("Six plates of fried rice")
		elif gift == 7: 
			print("Seven portion of moi moi")
		elif gift == 8: 
			print("Eight pieces of suys")
		elif gift == 9: 
			print("Nine pieces of akara")
		elif gift == 10:
			print("Ten puff puff")
		elif gift == 11: 
			print("Eleven portion of ofada rice")
		elif gift == 12: 
			print("Twelve pieces of grilled chicken")
		
day = int(input("enter a day between 1 ans 12: "))	   
if day < 1 or day > 12:
    print("enter correct number oohh.")
else: 
    print("On the ", end="")
    get_day(day); 
    
    print(" day of christmas, my MAGGI gave to me: ")
   		
    for gift in range (day, 0, -1):
        get_gift(gift, day)
   			
   			
    
    
   		  
   		
