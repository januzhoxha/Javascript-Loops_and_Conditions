/*DONE-Write a program that requests a number from a user and finds the summation of every number from 1 to num. For example, for number 4 it is 1 + 2 + 3 + 4 = 10.
DONE-Request two numbers and find only their largest common divisor.
DONE-Request a number and display all the divisors of it. For example, for number 8 it would be 2, 4, and 8.
DONE-Define the number of digits in a requested number. For example, there are 4 digits in the number 6834.
DONE-Request 10 numbers from a user and count, how many are positive, negative, or zero. Also, count odd and even. Display the statistics. There’s only one variable (not 10) needed for input by a user. 
DONE-Loop a calculator. Request 2 numbers and a sign, solve the problem, display the result and ask if the user wants one more. The loop continues until the user refuses. 
DONE-Request a number from a user and ask by how many digits to move it. Move the digits and display the result (if the number 123456 needs to be moved by 2 digits, the result will be 345612).
DONE-Loop day input like this: «Day of the week. Would you like to see the next one?» which continues as long as the user clicks OK.
DONE-Display the multiplication table of all numbers from 2 to 9. Every number has to be multiplied by 1 to 10. 
DONE-“Guess the number” game. Suggest a user to think of a number from 0 to 100 and guess it in the following way: every loop iteration needs to divide the range of numbers in half, you represent the result as N and ask the user “Your number > N, < N or == N?” Depending on what the user said, narrow down the range. So the starting range is 0 to 100, divided in half is 50. If the user said the number is > 50, the next range is 51 to 100, and so on, until the user chooses == N.*/


/*10TH EXAMPLE
alert('Think of a number from 0 to 100!');

let min = 0;
let max = 100;
let division;
let anotherPrompt;

while (true) {
    division = (min + max) / 2;
    division = division - (division % 1); 

    anotherPrompt = prompt('Your number > ' + division + ', < ' + division + ', or == ' + division + '?');

    if (anotherPrompt === '==') {
        alert('I guessed correctly! Your number is ' + division);
        break;
    } else if (anotherPrompt === '>') {
        min = division + 1;
    } else if (anotherPrompt === '<') {
        max = division - 1;
    } else {
        alert('Please type only >, <, or ==');
    }
}*/



/*9TH EXAMPLE
let result;

for(let i = 2; i <= 9; i++) {
    for(let j = 1; j<=10; j++) {
        result = i * j;
        console.log(i + ' * ' + j + ' is equal to: ' + result);
    }
}*/


/*8TH EXAMPLE
let userInput = +prompt('What day of the week is it (1-7)? ');
let anotherInput;

while (true) {
    for (let i = userInput; i <= 7; i++) {

        switch (i) {
            case 1:
                anotherInput = prompt('Today is Monday, see next? (yes/no)');
                break;

            case 2:
                anotherInput = prompt('Today is Tuesday, see next? (yes/no)');
                break;

            case 3:
                anotherInput = prompt('Today is Wednesday, see next? (yes/no)');
                break;

            case 4:
                anotherInput = prompt('Today is Thursday, see next? (yes/no)');
                break;

            case 5:
                anotherInput = prompt('Today is Friday, see next? (yes/no)');
                break;

            case 6:
                anotherInput = prompt('Today is Saturday, see next? (yes/no)');
                break;

            case 7:
                anotherInput = prompt('Today is Sunday, see next? (yes/no)');
                break;

            default:
                console.log("Invalid input");
                i = 8;
                continue;
        }

        if (anotherInput !== "yes") {
            break;
        }
    }

    if (anotherInput !== "yes") {
            break;
        }
    userInput = 1;
}*/


/*7TH EXAMPLE
let number = +prompt("Enter a number:");
let change = +prompt("Enter how many digits to move:");
let temp = number;
let digits = 0;
while (temp > 0) {
    temp = (temp - (temp % 10)) / 10;
    digits++;
}
shift = change % digits;
let power = 1;
let i = 0;
while (i < digits - change) {
    power = power * 10;
    i++;
}
let leftPart = (number - (number % power)) / power;
let rightPart = number % power;
let rotated = rightPart;
i = 0;
while (i < shift) {
    rotated = rotated * 10;
    i++;
}
rotated = rotated + leftPart;
console.log(rotated);*/


/*6TH EXAMPLE
let wantToTryAgain;

do {
    let number1 = +prompt('Enter a number: ');
    let number2 = +prompt('Enter another number: ');
    let operation = prompt('Enter the +, -, * or / sign: ');
    let result;

    switch (operation) {
        case '+':
            result = number1 + number2;
            console.log(result);
            break;
        case '-':
            result = number1 - number2;
            console.log(result);
            break;
        case '*':
            result = number1 * number2;
            console.log(result);
            break;
        case '/':
            result = number1 / number2;
            console.log(result);
            break;
        default:
            console.log('Invalid input');
    }

    wantToTryAgain = prompt('Do you want to try again?');
} while (wantToTryAgain == 'Yes');*/


/*5TH EXAMPLE
let positiveNum = 0;
let negativeNum = 0;
let zeroNum = 0;

for(let i = 1; i <= 10; i++) {
    let userInput = +prompt('Enter number: ' + i);

    if(userInput > 0) {
        positiveNum++;
    } else if(userInput < 0) {
        negativeNum++;
    } else {
        zeroNum++;
    }
}

console.log('In your input there are: ' + positiveNum + ' positive numbers ' + negativeNum + ' negative numbers ' + zeroNum + ' zero');*/

/* THE MATHEMATICAL WAY-4TH EXAMPLE
let userInput = +prompt('Give us a number: ');
let theNumOfNums = 0;

for(let i = 1; i <= userInput; i*=10) {
    if(((userInput % i == 0) && (userInput / i >= 1)) || (userInput % i != 0)) {
        theNumOfNums++;
    }
}

console.log('It has: ' + theNumOfNums + ' digit/s');

THE SIMPLE WAY!!!!
let userInput = +prompt('Give us a number: ');
let termat = userInput;
let numrat = 0;         

for (let i = 1; i <= termat; i *= 10) {
    numrat++;
}

console.log('It has: ' + numrat + ' digit/s');

*/

/*3RD EXAMPLE
let userNumber1 = +prompt('Enter a number: ');
let divisor;

for(let i = 1; i <= userNumber1; i++) {
    if(userNumber1 % i == 0) {
        divisor = i;
        console.log('The common divisor/s of ' + userNumber1 + ' are ' + divisor);
    }
}*/


/*2ND EXAMPLE
let userNumber1 = +prompt('Enter a number: ');
let userNumber2 = +prompt('Enter another number: ');
let commonDivisor;

for(let i = 0; i <= userNumber1;i++) {
    if((userNumber1 % i == 0) && (userNumber2 % i == 0)) {
        commonDivisor = i;
    }
}

console.log(commonDivisor + ' is the common divisor of ' + userNumber1 + ' and ' + userNumber2);*/


/*1ST EXAMPLE
let userNumber = +prompt('Enter a number for us to find the summation of it: ');
let sum = 0;

for(let i = 0; i<= userNumber; i++) {
    sum += i;
}

console.log(sum);*/