// loops task

let n = 5;

let number = 153;

let sum = 0;

let digitSum = 0;

let armstrongSum = 0;



// sum of first n numbers

for(let i = 1; i <= n; i++){

    sum = sum + i;
}

console.log("Sum of first " + n + " numbers is: " + sum);




// table of n

console.log("Table of " + n);

for(let i = 1; i <= 10; i++){

    console.log(n + " x " + i + " = " + (n * i));
}




// prime number check

let prime = true;

if(number <= 1){

    prime = false;
}

else{

    for(let i = 2; i < number; i++){

        if(number % i == 0){

            prime = false;

            break;
        }
    }
}

if(prime){

    console.log(number + " is a prime number");
}
else{

    console.log(number + " is not a prime number");
}




// factors of number

console.log("Factors of " + number);

for(let i = 1; i <= number; i++){

    if(number % i == 0){

        console.log(i);
    }
}




// sum of digits

let temp1 = number;

while(temp1 > 0){

    let digit = temp1 % 10;

    digitSum = digitSum + digit;

    temp1 = parseInt(temp1 / 10);
}

console.log("Sum of digits is: " + digitSum);




// armstrong number

let temp2 = number;

while(temp2 > 0){

    let digit = temp2 % 10;

    armstrongSum = armstrongSum + (digit * digit * digit);

    temp2 = parseInt(temp2 / 10);
}

if(armstrongSum == number){

    console.log(number + " is an Armstrong number");
}
else{

    console.log(number + " is not an Armstrong number");
}