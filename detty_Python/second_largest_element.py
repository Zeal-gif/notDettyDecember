def second_largest_element(numbers):

    largest = numbers[0]
    second = numbers[0]
    
    for digit in numbers:
    
        if digit > largest:
            second = largest
            largest = digit
            
        elif digit > second and digit != largest:
            second = digit
            
    return second
    
print(second_largest_element(90, 70, 85, 45, 98))                
