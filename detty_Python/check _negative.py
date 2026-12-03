def check_negative(numbers):
    total = 0
    for num in numbers:
        if num < 0:
            total += 1
    return total

numbers = [-7, -4, 6, -37, 8, 7, -91, -26, -6, -44]
total = check_negative(numbers)
print("negative numbers is:", total)






