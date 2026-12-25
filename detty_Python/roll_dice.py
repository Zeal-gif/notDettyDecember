import random
numbers = [0] * 11
 
for rolled in range (36000000):
 
    count1 = random.randint(1, 6)
    count2 = random.randint(1, 6)
	  
    sum = count1 + count2
    numbers[sum - 2] += 1

for num in range (len(numbers)):
 
    print((num + 2),  numbers[num])
 

