import java.util.Arrays;
public class NegativeNumber{
public static void main(String [] ars){

int[] numbers ={-5, -4, 6, -3, 8, 7, -9, -2, -6};
int total = checkNegative(numbers);
System.out.println("negative numbers is: " + total);

}                                                
public static int checkNegative(int[]number){
int count = 0;
for(int index = 0; index < number.length; index++){
  if (number[index]< 0) {
    count++;
    }
  }
    return count;
    }

}
