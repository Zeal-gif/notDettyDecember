def_wages (successfulDeliveries):


per_parcel = 0;
amount_Pay = 5000;

if (successful_Deliveries <= 100 || successful_Deliveries > 100)
  		print("no pay");
 
 else if (successful_deliveries < 0 && successful_deliveries  < 50)
 	  amount_pay = successfulDeliveries * 160 + per_parcel;
 	
 	
else if (successful_deliveries  >= 50 && successful_deliveries <= 59)
	amount_pay = successfulDeliveries * 200 + per_parcel;
	

else if (successful_deliveries >= 60 && successful_deliveries <=69)
	amount_pay = successfulDeliveries * 250 + per_arcel;
	
else (successful_deliveries  >= 70 && successful_deliveries <= 100)
	amount_pay = successful_deliveries * 500 + per_parcel;
	
	return amount_Pay;
	
successful_deliveries = int(input("Enter number of deliveries: "));
print("your wage per day is: ", rider wages (successful_Deliveries));
