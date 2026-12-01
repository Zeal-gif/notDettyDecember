word = input("Enter a text: ")

def to_uppercase(text):
    word = ""

    for letter in text:
    
        if  'a' <= letter <= 'z':
            word = word + chr(ord(letter) - 32)
    
        else:
            word = word + letter;
    
    
    return word
print(to_uppercase(word))  
