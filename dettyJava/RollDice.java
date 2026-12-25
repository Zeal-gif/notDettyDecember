import java.util.Random;
public class RollDice {

 public static void main(String[] args){
 
 Random random = new Random();
 	
 
 int count1;
 int count2;
 int sum;
  
 int[] numbers = new int[11];
 
 for(int rolled = 0; rolled < 36000000;  rolled++){
 
 	  count1 = random.nextInt(6) + 1;
	  count2 = random.nextInt(6) + 1;
	  
   	sum = count1 + count2;
   	numbers[sum - 2] ++;
   	
 }
 for(int num =0; num < numbers.length; num++){
 
      System.out.println((num + 2) + " " + numbers[num]);
      }
 }
 
}

































