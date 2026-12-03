const prompt = require("prompt-sync")();

			

			
						let balance =1000 ;
						let choice = 0;
						let depositAmount;
						let withdrawalAmount;
						
					while(choice != 4){
					
					console.log(" ******** welcome to Atm *****\n1.Deposit\n2. Withdraw\n3.check Balance\n4. Exit\n\nChoose an option: ");



						choice = Number(prompt("Enter option: "));
						
						switch(choice){
						
							case 1: console.log("How much do you want to deposit: ");
							
						depositAmount = Number(prompt("Enter option: "));
						balance += depositAmount;
						console.log("Deposit successful!!");
						break;
						
							case 2: console.log("How much do you want to withdraw: ");
						withdrawalAmount = Number(prompt("Enter option: "));
						if (withdrawalAmount<=balance){
							balance -= withdrawalAmount;
							console.log("Withdrawal Successful!!");
						}

						else{
						      console.log("Insufficient Balance");
						}
							break;
							case 3:	console.log("Your balance is "+ balance + " Naira");
								break;
							case 4: console.log("Exiting Atm machine...");
								break;





}

}










