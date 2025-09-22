a="1qasxcvbhu8"
print(a[1::1])

dic={
    "praveen" : 1,
    "raj" : 2,
    "ram" : 3
}
dic.get("praveen")
dic["raj"]=5
dic.update({"ras":4})
print(dic.values())
print(dic.keys())

def raj(*args):
    print(args)
raj(1,"praveen",2,"raj",3,"ram")
#how to print raj in for loop?
question=["raj","praveen","ram"]
for i in range(len(question)):
    print(question[i])

complex_number = 3 + 4j
print(complex_number)
com=complex(3, 4)
print(com)