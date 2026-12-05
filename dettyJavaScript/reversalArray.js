function reversalArray(array) {
    for (let number = 0; number < array.length / 2; number++) {
        let num = array.length - 1 - number;
        array[number] = array[number] + array[num];
        array[num] = array[number] - array[num];
        array[number] = array[number] - array[num];
    }
    return array;
}
console.log(reversalArray([1, 2, 3, 4, 5]));










