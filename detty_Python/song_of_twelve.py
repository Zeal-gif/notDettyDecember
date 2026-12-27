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
		  print("a partridge in a pear tree")
	
		elif gift == 2:
			 print("Two turtle doves")
		elif gift == 3:
			print("Three french hens")
		elif gift == 4: 
			print("Four calling birds")
		elif gift == 5: 
			print("Five goid rings")
		elif gift == 6: 
			print("Six geese a laying")
		elif gift == 7: 
			print("Seven swans a swimming")
		elif gift == 8: 
			print("Eight maids a milking")
		elif gift == 9: 
			print("Nine ladies dancing")
		elif gift == 10:
			print("Ten lords a leaping")
		elif gift == 11: 
			print("Eleven piper piping")
		elif gift == 12: 
			print("Twelve drummers drumming")
		
   
for day in range (1, 13):
    print("On the ")
    get_day(day);
   	
    print(" day my true love gave to me: ")
   		
    for gift in range (day, 0, -1):
        get_gift(gift, day)
   			
   			
    print()
      
 
   		  
   		
