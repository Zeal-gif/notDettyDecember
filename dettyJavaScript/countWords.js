function countWords(sentence) {
    let count = 0;
    let wordLength = 0;
    for (let number = 0; number < sentence.length; number++) {
        if (sentence[number] === " ") {
            if (wordLength > 5) {
                count++;
            }
            wordLength = 0;
        } else {
            wordLength++;
        }
    }
    if (wordLength > 5) {
        count++;
    }
    return count;
}
console.log(countLongWords("first solve the problem then write the code""));
