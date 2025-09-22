//Array(multiple values in a single variable.Identified by an index )
//Creating an array

//Push -Add to the End
let fruits = ["apple", "banana"];
fruits.push("mango");
console.log("Added at the end of the Index using push function: "+fruits);

//Unshift - Add to the Start
let numbers = [10, 20, 30];
numbers.unshift(5, 0);
console.log("added at the starting index of an array by using unshift: "+numbers);

//Pop - Remove from the End
let fruit1 = ["apple", "banana", "mango"];
let removedFruit = fruit1.pop();
console.log("After remove For an Ending array using pop: "+fruit1);      // ["apple", "banana"]
console.log("Removed Array is: "+removedFruit);  // "mango"

//Shift - Remove from the Start
let number2 = [10, 20, 30];
let firstNumber = number2.shift();
console.log("After remove an starting array using Shift: "+number2);      // [20, 30]
console.log("Removed array is: "+firstNumber); // 10

//SPlice(additing in-between array by modify)
let number3 = [10, 20, 40, 50,60,70,80,90,100];
let newNumber = 30;   // Variable to insert
let index = 2;        // Position where you want to insert
let deleteAfterIndexValue=5;
number3.splice(index, deleteAfterIndexValue, newNumber);  // Insert at index 2
//Splice Method is Best for inserting at a specific index
console.log("using SPlice function to add an array inbetween array:"+number3); //[10,20,30,90,100]

//Slice(additing inbetween array as new array):
let number4 = [10, 20, 40, 50];
let newNumber1 = 30; 
let index1 = 2;
let newArray = [...number4.slice(0, index1), newNumber1, ...number4.slice(index1)];  //... is an spread operator to extand an array
console.log("using Slice function to add an array inbetween array: "+newArray);  //  [10, 20, 30, 40, 50]
// SLice does not modify the original array but creates a new one

let number5 = [10, 20, 40, 50];
let newNumber2 = 30;
let index2 = 2;

let newArray1 = number5.flatMap((num, i) => (i === index2 ? [newNumber2, num] : num));
console.log("using map function to add an array inbetween array: "+newArray1);  //  [10, 20, 30, 40, 50]
