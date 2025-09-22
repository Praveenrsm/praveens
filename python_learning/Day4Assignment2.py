#1.Operators in Python
user1=input("Enter a first Value:")
user2=input("Enter a second Value:")
print(f"Addition: {int(user1) + int(user2)} Subtraction: {int(user1) - int(user2)} multiplication: {int(user1) * int(user2)} division: {int(user1) / int(user2)} ")
print(f"Modules: {int(user1) % int(user2)} Exponentiation: {int(user1) ** int(user2)}")
if int(user1) < int(user2):
    print("User1 is less than User2")
elif int(user1) > int(user2):
    print("User1 is greater than User2")
else:
    print("User1 is equal to User2")

#2.Iterating Over a List
numbers = [2, 4, 6, 8, 10]
for number in numbers:
    print(number, end=" ")
print()
for number in numbers:
    print(number * 2, end=" ")
print()
for number in numbers:
    if number % 2 == 0:
        print(number, end=" ")
print()

#3.List Operations
fruits = ["apple", "banana", "cherry"]
fruits.append("Mangoes")
fruits.remove("banana")
fruits.pop()
fruits.extend(["grapes","orange"])
print(fruits)

#4.List Comprehensions
print("List of squares:")
for i in range(1,11):
    print(i**2, end=" ")
print()
print("List a list of even number between 1 and 20")
for i in range(1,21):
    if i % 2 == 0:
        print(i, end=" ")
print()
list=["hi", "hello", "bye"]
for i in range(len(list)):
    list[i]=list[i].upper()
print(list)

#lambda functions
a=10
b=21
lambda_func = lambda a, b: a + b
print(lambda_func(a, b))
lambda_func1 = lambda a, b: a if a > b else b
print(lambda_func1(a, b))
lambda_func2 = lambda a, b: True if a % 2 == 0 and b % 2 == 0 else False
print(lambda_func2(a, b))

#Create a dictionary
student = {"name": "Alice", "age": 20, "marks": 85}
print(student.keys())
print(student.values())
print(student.items())

#Updating a dictionary
student["marks"]=90
student["grade"]="A"
student["address"]="123 Main St"
student.pop("age")
del student["address"]
print(student)

#Functions
def greet(name):
    print(f"hello {name}")
greet("praveen")


def square_list(nums):
    for i in range(len(nums)):
        nums[i] = nums[i] ** 2
    return nums
print(square_list([1, 2, 3, 4]))
number1=5
number2=13
def calc(number1, number2, operation):
    if operation == "add":
        return number1 + number2    
    elif operation == "subtract":
        return number1 - number2
    elif operation == "multiply":
        return number1 * number2
    elif operation == "divide":
        return number1 / number2
#how to print all operation not inside print
for operation in ("add", "subtract", "multiply", "divide"):
    print(calc(number1, number2, operation))