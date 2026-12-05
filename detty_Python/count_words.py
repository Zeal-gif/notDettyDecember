def count_words(sentence):
    count = 0
    word_length = 0
    for ch in sentence:
        if ch == " ":
            if word_length > 5:
                count += 1
            word_length = 0
        else:
            word_length += 1
    if word_length > 5:
        count += 1
    return count
print(count_long_words("first solve the problem then write the code""))



