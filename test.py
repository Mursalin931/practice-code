x = [1,2,3,4,5]
x[:3] = [9]

print(x)


narrative = "ayra is a good girl She is my daughter is"
temp = set(narrative.split(" "))
# print(temp)

"""
def count_word(str):
    mystr = str.split(" ")
    res = {}
    for word in mystr:
       val = mystr.count(word)
       res[word] = val
    return res
print(count_word(narrative))

"""

"""
def count_word_v_02(text):
    words = text.split(" ")
    res = {}
    for word in words:
        if word in res:
            res[word] += 1
        else:
            res[word] = 1
    return res
print(count_word_v_02(narrative))
"""

# using comprehension 

"""
def conut_word_v_03(str):
    result = {word : str.count(word) for word in str.split(" ") if str.count(word) > 1}
    return result
print(conut_word_v_03(narrative))
"""

# using get method

"""
def counting_word(str):
    result = {}
    for word in str.split(" "):
        result[word] = result.get(word, 0) + 1
    return result

    
print(counting_word(narrative))
"""


