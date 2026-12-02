
people = int(input("Enter number of deliveries: "));

         pizzaSize = 0;
         pricePerBox = 0;
         numberOfBoxes = 0;
         remaining = 0;
         price = 0;

        print("Enter Type of Pizza");
        	print("1. Sapa Size");
        print("2. Small Money");
        print"3. Big Boys");
        print("4. Odogwu");
        
        print("Enter your preference: ");


        if (preference == 1) {
            pizzaSize = 4;
            pricePerBox = 2500;
        }
        else if (preference == 2) {
            pizzaSize = 6;
            pricePerBox = 2900;
        }
        else if (preference == 3) {
            pizzaSize = 8;
            pricePerBox = 4000;
        }
        else if (preference == 4) {
            pizzaSize = 12;
            pricePerBox = 5200;
        else {
            System.out.println("Invalid input");
        }

        if (pizzaSize != 0) {

            if (number % pizzaSize == 0) {
                numberOfBoxes = number / pizzaSize;
            }
            else {
                numberOfBoxes = (number / pizzaSize) + 1;
            }

            remaining = (numberOfBoxes * pizzaSize) - number;

            price = numberOfBoxes * pricePerBox;

            print("The Amount of boxes of pizza that should be bought is",
                numberOfBoxes);

            print("The remaining slices would be", remaining);

            print("The total price is", price);
        }
    }
}

