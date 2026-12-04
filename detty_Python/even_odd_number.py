def even_odd(numbers):
    total = []
    for digit in numbers:
        if digit % 2 == 0:
            total.append(True)	
        else: 
            total.append(False)
    return total
print(even_odd([12,12,16,12,13,11,14,18]))
