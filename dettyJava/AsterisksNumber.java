
import java.util.Scanner;
public class AsterisksNumber {
 public static void main(String[] args){
 
 Scanner input = new Scanner(System.in);
 
 
String star = "";

     for (int count = 0; count >= 0; count++){
     System.out.printf("Enter a number%d 1 to 15: (22 to stop) ",count);
 int number = input.nextInt();
 
    if (number < 1|| number >15){
 System.out.println("invalid number: ");
 }
    if (number == 22){
       break;
 }
 
    if (number >= 1 && number <= 15){
    
        for (int asterisks = 1; asterisks <= number; asterisks ++){
        
    star += "*";
    
    }
    
  }
 star += "\n";
 
 }
 
System.out.print(star);
 	  }
 	}
 	
 



