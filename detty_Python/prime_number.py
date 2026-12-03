digit = int(input("enter number : "))

if digit% 2 != 0 or digit % 3 != 0 or digit% 5 != 0 or digit% 7 != 0:

    for number in range(2, digit+ 1):
    
        for divisor in range(2, number + 1):
        
            if number % divisor == 0:
                break
                
        if divisor == number:
            print(number)








