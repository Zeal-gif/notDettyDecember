function secondLargestElement(numbers) {

    let largest = numbers[0];
    let second = numbers[0];
    
    for (let digit = 1; digit < numbers.length; digit++) {
        if (numbers[digit] > largest) {
            second = largest;
            largest = numbers[digit;          
        } else if (numbers[digit] > second && numbers[digit] !== largest) {
            second = numbers[digit];
        }
    }
    return second;
}
console.log(secondLargestElement([95, 80, 47, 35, 29]));
