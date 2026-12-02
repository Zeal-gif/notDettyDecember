import java. util.Scanner;
public class BtsLogistics {
public static void main(String[] args){
Scanner input = new Scanner(System.in);

System.out.print("Enter number of deliveries: ");
  int number = input.nextInt;
  System.out.println("wages of the day" + rider wages (successfulDeliveries)); 
}
public static int  riderWages (int successfulDeliveries){

  
int perParcel = 0;
int amountPay = 5000;

if (successfulDeliveries <= 100 || successfulDeliveries > 100){
  System.out.println("no pay");
 
 else if (successfulDeliveries < 0 && successfulDeliveries  < 50){
 	  amountPay = successfulDeliveries * 160 + perParcel
 	}
 	
}else if (successfulDeliveries  >= 50 && successfulDeliveries <= 59){
	amountPay = successfulDeliveries * 200 + perParcel;
	}

else if (successfulDeliveries  >= 60 && successfulDeliveries <= 69){
	amountPay = successfulDeliveries * 250 + perParcel;
	}
else (successfulDeliveries  >= 70 && successfulDeliveries <= 100){
	amountPay = successfulDeliveries * 500 + perParcel;

} 
 return amountpay;
}
}
  
 

