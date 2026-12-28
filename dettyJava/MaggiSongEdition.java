import java.util.Scanner;
public class MaggiSongEdition {
	public static void getDays(int day) {
		
		if (day == 1) 
			System.out.print("first");
		else if (day == 2) 
			System.out.print("second");
		else if (day == 3) 
			System.out.print("third");
		else if (day == 4)
			System.out.print("fourth");
		else if (day == 5) 
			System.out.print("fifth");
		else if (day == 6) 
			System.out.print("sixth");
		else if (day == 7)
			System.out.print("seventh");
		else if (day == 8)
			System.out.print("eighth");
		else if (day == 9)
			System.out.print("ninth");
		else if (day == 10)
			System.out.print("tenth");
		else if (day == 11) 
			System.out.print("eleventh");
		else if (day == 12)
			System.out.print("twelfth");
			
	}

	public static void getGift(int gift, int day) {
	
		if (gift == 1) {
		  if(day > 1)
		    System.out.print("And ");
		  System.out.println("fufu and egusi");
	}
		else if(gift == 2)
			 System.out.println("Two gizdodo");
		else if(gift == 3) 
			System.out.println("Three party jellof");
		else if(gift == 4) 
			System.out.println("Four peppered turkey");
		else if(gift == 5) 
			System.out.println("Five meat pies");
		else if(gift == 6) 
			System.out.println("Six plates of fried rice");
		else if(gift == 7) 
			System.out.println("Seven portion of moi moi");
		else if(gift == 8) 
			System.out.println("Eight pieces of suya");
		else if(gift == 9) 
			System.out.println("Nine pieces of akara");
		else if(gift == 10) 
			System.out.println("Ten puff puff");
		else if(gift == 11) 
			System.out.println("Eleven portion of ofada rice");
		else if(gift == 12) 
			System.out.println("Twelve pieces of grilled chicken");
			 
			
	}


public static void main(String[] args) {
   Scanner input = new Scanner(System.in);
   System.out.print("Enter a day between 1 and 12: ") ;
    int day = input.nextInt();
    
  
   if (day >= 1 && day <= 12){
   
   	System.out.print("On the ");
   	getDays(day);
   	
   	System.out.println(" day of christmas, my  MAGGI gave to me:");
   		
   		  for(int gift = day; gift >= 1; gift --){
   		      getGift(gift, day);
   			}
   			}
   else {
   		System.out.println("wetin dey worry you, enter correct day nah.");
      }
  }
}


