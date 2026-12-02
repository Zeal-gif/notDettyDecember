result = ""
while True:
    digit = int(input("Enter number 1 to 15 (22 to stop): "))
    if digit == 22:
        break
    if number < 1 or number > 15:
        print("Invalid number")
        continue    
    asterisks = ""
    for number in range(digit):
        asterisks = asterisks + "*"
    total = total + asterisks + "\n"
print(total)




