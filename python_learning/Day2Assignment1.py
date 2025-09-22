# 1.List and slicing
lists=[1,2,3,4,5,6,7,8,9,10]
print("first three elements:")
print(lists[:3])
print("last four elements:")
print(lists[-4:])
print("reverse the list using slicing")
print(lists[::-1])

# 2.Tuple and Indexing
fruits = ("apple", "banana", "cherry", "orange", "grapes", "mango")
print("print the fruit at index 2")
print(fruits[2])
print ("last 2 fruits using slicing")
print(fruits[-2:])
list_fruits = list(fruits)
list_fruits.append("kiwi")
fruits = tuple(list_fruits)
print(fruits)

# 3.Dictionary Operations
dictionary={"Alice": 85, "Bob": 78, "Charlie": 92}
print("get bob mark")
print(dictionary["Bob"])
print("add one dictionary")
dictionary["David"] = 88
print(dictionary)
print("update Alice Mark")
dictionary["Alice"]= 90
print(dictionary)

# 4.For loop on strings
user_input = input("Enter a Value:")
for i in user_input:
    print(i)
count=0
NewString =""
for i in user_input:
    if i == "a" or i == "A" or i=="e" or i=="E" or i=="i" or i=="I" or i=="o" or i=="O" or i=="u" or i=="U":
        count += 1
    elif i.isalpha():
        NewString += i
print("Number of vowels:", count)
print("New String:", NewString)

# 5.Mix
words = ["apple", "banana", "cherry", "date", "apple", "banana", "apple"]
dictionarys = {}
for word in words:
    if words.count(word) == 1:
        dictionarys[word] = 1
    elif words.count(word) > 1:
        dictionarys[word] = words.count(word)
print(dictionarys)
print("count list that appears the most without dictionarys:")
max_count = 0
Max_count_word = ""
for word in words:
    if words.count(word) > max_count:
        max_count = words.count(word)
        Max_count_word = word
print("maximum counted word is "+Max_count_word+" and the count is "+str(max_count))
print("List of first 5 words are "+str(words[:5]))