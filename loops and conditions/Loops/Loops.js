//A loop is used to repeat a block of code multiple times until a certain condition is met.Loops help in automating repetitive tasks.
//(initialization; condition; increment/decrement)
//For Loop
var n = 5;
for (var i = 0; i < n; i++) {
    console.log(`for Loop values ${i}`);
}

//while loop
var i = 0, m = 2;
console.log(`while Loop Values are`);
while (i < m) {
    console.log(i);
    i++;
}

//do-while

let j = 0, o = 0;
console.log(`Do-while Loop Values are`);
do {
    console.log(j);
    j++;
} while (j < o);

//Nested For loop
let p = 3;
console.log(`Nested Loop Values are`);
for (let i = 0; i < p; i++) {
    for (let j = 0; j < p; j++) {
        console.log(i, j);
    }
}

//For-of (values of any iterable object)
console.log(`For-of Values are`);
const arr = ["a", "b", "c"];
for (let value of arr) {
    console.log(value);
}

//for-in (properties of an object)
console.log(`for in Values are`);
const obj = { a: 1, b: 2, c: 3 };
for (let key in obj) {
    console.log(key, obj[key]);
}
//Time complexity
//O(1)  < O(log n)                         <     O(n)            < O(n log n) < O(n²)             <  O(2^n) < O(n!)  
//arr[0]  size is reduced by half(i *= 2)   (i++,i--,i+=2,i-=2)                 nested run (n × n)

//SPace Complexity
//O(1) (Swapping values, storing a few variables) 
//O(n) (One dimentional Array or recursion)
