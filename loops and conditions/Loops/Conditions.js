//A conditional statement is used to execute different code blocks based on whether a condition is true or false.
//if,else,else if statement(logical operators, or different variables.)
let num = 10;

if (num < 0 ) {
    console.log("Positive Number");
}
else if (num = 0) {
    console.log("Negative Number");
} 
else {
    console.log("Zero");
}

//Switch Statement(one variable against many fixed values)
let day = "Tuesday";

switch (day) {
    case "Monday":
        console.log("Start of the week");
        break;
    case "Tuesday":
        console.log("Second day of the week");
        break;
    case "Friday":
        console.log("Weekend is near!");
        break;
    default:
        console.log("Regular day");
}

