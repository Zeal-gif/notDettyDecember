function toUpperCase(text){

let word = "";


for(let digit = 0; digit < text.length; digit++){
    
      
      if (text[digit] >= 'a' && text [digit] <= 'z'){
        word = word + String.fromCharCode(text.charCodeAt(digit) - 32)
    }
    else{
      word = word + String.fromCharCode(text.charCodeAt(digit));

}
}

return word
}
console.log(toUpperCase("hello"));
