guess = 7

while True:
    num = int(input("enter number : "))
    
    if num < guess:
        print("the number guessed is very low")
        
    elif num > guess:
        print("the number guessed is vey high")
        
    else:
        print("congratulations")
        break

