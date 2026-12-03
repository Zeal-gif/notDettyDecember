import java.util.Scanner;
public class PrimeNumber {
public static void main(String[] args){
Scanner input = new Scanner(System.in);

System.out.print("Enter a number");
int number = input.nextInt();


int primecount = 0;

for (int num = 1; num <=number; num++){
  if (number % num == 0){
    primecount++
}
  }

  if (primecount == 2) {
  System.out.println("it is a prime number");
  
}
  else{
  System.out.println("it is not a prime number";
}
System.out.println(primecoun)
}

}







