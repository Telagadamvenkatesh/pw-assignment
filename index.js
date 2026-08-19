// 1.basic calculator
let num1 = 2;
let num2 = 4;
console.log(num1 + num2)
console.log(num1 - num2)
console.log(num1 * num2)
console.log(num2 / num1)
console.log(num2 % num2)
console.log(num1 ** num2)
// 2.swap two numbers 
let a=10;
let b=20;
let temp;
console.log( "elements before swappinng" )
console.log(a,b )
console.log("elements after swapping" )
temp=a;
a=b;
b=temp;
console.log(a,b)
// 3.student marks

let subA=65;
let subB=67;
let subC=90;
let total = subA+subB+subC;
let average=total/3;
let percentage=(total/(3*100))*100
// total marks
console.log("total marks")
console.log( subB , subA ,subC)
console.log( total)
console.log("average marks")
console.log( average)
console.log("percentage")
console.log( percentage)
//4shopping bill
let productprice=1000;
let quantity= 5;
let originalprice=productprice*quantity;
let discount=(originalprice*10)/100;
let total=originalprice-discount;
console.log(originalprice)
console.log(total)

//Area calculator
let len=10;
let wid=20;
let area=len*wid;
console.log(area)
let peremeter=2*(len+wid);
console.log(peremeter)
//5.even or odd
let number=10;
if (number%2==0){
    console.log("even")
}
else{
    console.log("odd")
}
// 7.pos,neg,zero
let number=-10;
if(number>0){
    console.log("postive")
}
    if(number<0){
        console.log("negative")
        

    }
    else{
    console.log("zero")
}
// 8.greaternumber
let firstnumber=10
let secnumber=20
if(secnumber>firstnumber){
    console.log("second is greater");


if(firstnumber>secnumber){
    console.log("secnumber is greater")

}
else{
    console.log("both are equal")
}
}

//9 Largest of three numbers using if-else
let a = 10;
let b = 25;
let c = 15;

if (a >= b && a >= c) {
    console.log("Largest number is: " + a);
} else if (b >= a && b >= c) {
    console.log("Largest number is: " + b);
} else {
    console.log("Largest number is: " + c);
}
// 10. Voting Eligibility
let age = 20;

if (age >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible to vote");
}
// 11. Driving Eligibility 
let personAge = 20;
let hasLicense = true;

if (personAge >= 18 && hasLicense) {
    console.log("Eligible to drive");
} else {
    console.log("Not eligible to drive");
}

// 12. Number Range 

let inputValue = 40;

if (inputValue >= 10 && inputValue <= 100) {
    console.log("Number is between 10 and 100");
} else {
    console.log("Number is not between 10 and 100");
}



// 13. STUDENT GRADE
let percentages = 85;

if (percentages < 0 || percentages > 100) {
    console.log("Invalid percentage");
}
else if (percentages >= 90) {
    console.log("Grade: A");
}
else if (percentages >= 80) {
    console.log("Grade: B");
}
else if (percentages >= 70) {
    console.log("Grade: C");
}
else if (percentages >= 60) {
    console.log("Grade: D");
}
else if (percentages >= 40) {
    console.log("Grade: E");
}
else {
    console.log("Grade: F");
}


// 14. STUDENT RESULT
let mathMarks = 75;
let scienceMarks = 80;
let englishMarks = 65;

if (mathMarks >= 40 && scienceMarks >= 40 && englishMarks >= 40) {

    let average = (mathMarks + scienceMarks + englishMarks) / 3;

    console.log("Average:", average);

    if (average >= 75) {
        console.log("Result: Distinction");
    }
    else if (average >= 60) {
        console.log("Result: First Division");
    }
    else if (average >= 50) {
        console.log("Result: Second Division");
    }
    else {
        console.log("Result: Pass");
    }
}
else {
    console.log("Result: Fail");
}



// 15. ELECTRICITY BILL
let units = 250;
let bill;

if (units < 0) {
    console.log("Invalid units");
}
else if (units <= 100) {
    bill = units * 5;
    console.log("Final Bill: ₹" + bill);
}
else if (units <= 200) {
    bill = (100 * 5) + ((units - 100) * 7);
    console.log("Final Bill: ₹" + bill);
}
else {
    bill = (100 * 5) + (100 * 7) + ((units - 200) * 10);
    console.log("Final Bill: ₹" + bill);
}


// 16. SIMPLE LOGIN
let username = "admin";
let password = "12345";

if (username === "admin" && password === "12345") {
    console.log("Login successful");
}
else {
    console.log("Invalid username or password");
}



// 17. SALARY BONUS
let salary = 50000;
let experience = 6;

let bonus;
let finalSalary;

if (experience >= 10) {
    bonus = salary * 20 / 100;
}
else if (experience >= 5) {
    bonus = salary * 10 / 100;
}
else if (experience >= 2) {
    bonus = salary * 5 / 100;
}
else {
    bonus = 0;
}

finalSalary = salary + bonus;

console.log("Original Salary: ₹" + salary);
console.log("Bonus: ₹" + bonus);
console.log("Final Salary: ₹" + finalSalary);



// 18. AGE CATEGORY
let age1 = 25;

if (age1 < 0) {
    console.log("Invalid age");
}
else if (age1 <= 12) {
    console.log("Child");
}
else if (age1 <= 19) {
    console.log("Teenager");
}
else if (age1 <= 59) {
    console.log("Adult");
}
else {
    console.log("Senior Citizen");
}



// 19. DAY OF THE WEEK
let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    case 6:
        console.log("Saturday");
        break;

    case 7:
        console.log("Sunday");
        break;

    default:
        console.log("Invalid day");
}
// 20. SIMPLE CALCULATOR
let firstNumber = 20;
let secondNumber = 5;
let operator = "*";

switch (operator) {

    case "+":
        console.log(firstNumber + secondNumber);
        break;

    case "-":
        console.log(firstNumber - secondNumber);
        break;

    case "*":
        console.log(firstNumber * secondNumber);
        break;

    case "/":
        if (secondNumber === 0) {
            console.log("Cannot divide by zero");
        }
        else {
            console.log(firstNumber / secondNumber);
        }
        break;

    case "%":
        if (secondNumber === 0) {
            console.log("Cannot divide by zero");
        }
        else {
            console.log(firstNumber % secondNumber);
        }
        break;

    default:
        console.log("Invalid operator");
}



// 21. MONTH NAME
let month = 5;

switch (month) {

    case 1:
        console.log("January");
        break;

    case 2:
        console.log("February");
        break;

    case 3:
        console.log("March");
        break;

    case 4:
        console.log("April");
        break;

    case 5:
        console.log("May");
        break;

    case 6:
        console.log("June");
        break;

    case 7:
        console.log("July");
        break;

    case 8:
        console.log("August");
        break;

    case 9:
        console.log("September");
        break;

    case 10:
        console.log("October");
        break;

    case 11:
        console.log("November");
        break;

    case 12:
        console.log("December");
        break;

    default:
        console.log("Invalid month");
}



// 22. MENU-BASED CALCULATOR
let choice = 1;
let number1 = 20;
let number2 = 5;

switch (choice) {

    case 1:
        console.log("Addition:", number1 + number2);
        break;

    case 2:
        console.log("Subtraction:", number1 - number2);
        break;

    case 3:
        console.log("Multiplication:", number1 * number2);
        break;

    case 4:
        if (number2 === 0) {
            console.log("Cannot divide by zero");
        } else {
            console.log("Division:", number1 / number2);
        }
        break;

    case 5:
        if (number2 === 0) {
            console.log("Cannot divide by zero");
        } else {
            console.log("Modulus:", number1 % number2);
        }
        break;

    default:
        console.log("Invalid choice");
}


// 23. TRAFFIC SIGNAL
let signal = "red";

switch (signal) {

    case "red":
        console.log("Stop");
        break;

    case "yellow":
        console.log("Wait");
        break;

    case "green":
        console.log("Go");
        break;

    default:
        console.log("Invalid signal");
}

// SECTION 5 - MIXED PROBLEMS



// 24. ATM TRANSACTION
let balance = 10000;
let withdrawAmount = 3000;

if (withdrawAmount > 0 && withdrawAmount <= balance) {

    balance = balance - withdrawAmount;

    console.log("Withdrawal successful");
    console.log("Remaining balance: ₹" + balance);
}
else if (withdrawAmount <= 0) {
    console.log("Withdrawal amount must be greater than 0");
}
else {
    console.log("Insufficient balance");
}



// 25. MOVIE TICKET SYSTEM
let personage = 25;
let numberOfTickets = 3;
let ticketPrice;

if (personage < 0) {
    console.log("Invalid age");
}
else if (personage < 12) {
    ticketPrice = 100;
}
else if (personage <= 59) {
    ticketPrice = 200;
}
else {
    ticketPrice = 120;
}

if (personage >= 0 && numberOfTickets > 0) {
    let totalTicketPrice = ticketPrice * numberOfTickets;

    console.log("Age:", personage);
    console.log("Tickets:", numberOfTickets);
    console.log("Total: ₹" + totalTicketPrice);
}

// 26. RESTAURANT MENU
let restaurantChoice = 2;
let quantit = 3;
let itemPrice;
let totalPrice;

switch (restaurantChoice) {

    case 1:
        itemPrice = 150;
        break;

    case 2:
        itemPrice = 250;
        break;

    case 3:
        itemPrice = 180;
        break;

    case 4:
        itemPrice = 120;
        break;

    default:
        itemPrice = 0;
        console.log("Invalid choice");
}

if (itemPrice > 0 && quantit > 0) {

    totalPrice = itemPrice * quantit;

    console.log("Total: ₹" + totalPrice);
}


// 27. ELECTRICITY BILL + DISCOUNT
let electricityUnits = 250;
let originalBill;
let discountoffer;
let finalBill;

if (electricityUnits < 0) {

    console.log("Invalid units");

}
else if (electricityUnits <= 100) {

    originalBill = electricityUnits * 5;

}
else if (electricityUnits <= 200) {

    originalBill = (100 * 5) + ((electricityUnits - 100) * 7);

}
else {

    originalBill = (100 * 5) + (100 * 7) + ((electricityUnits - 200) * 10);

}

if (originalBill >= 2000) {

    discount = originalBill * 10 / 100;

}
else {

    discount = 0;

}

finalBill = originalBill - discount;

console.log("Units:", electricityUnits);
console.log("Original Bill: ₹" + originalBill);
console.log("Discount: ₹" + discountoffer);
console.log("Final Bill: ₹" + finalBill);



// 28. SIMPLE ATM MENU
let atmChoice = 1;
let atmBalance = 10000;
let depositAmount = 2000;
let atmWithdrawAmount = 3000;

switch (atmChoice) {

    case 1:
        console.log("Current Balance: ₹" + atmBalance);
        break;

    case 2:
        if (depositAmount > 0) {
            atmBalance = atmBalance + depositAmount;
            console.log("Money deposited successfully");
            console.log("Updated Balance: ₹" + atmBalance);
        }
        else {
            console.log("Invalid deposit amount");
        }
        break;

    case 3:
        if (atmWithdrawAmount > 0 && atmWithdrawAmount <= atmBalance) {
            atmBalance = atmBalance - atmWithdrawAmount;

            console.log("Withdrawal successful");
            console.log("Remaining Balance: ₹" + atmBalance);
        }
        else {
            console.log("Insufficient balance or invalid amount");
        }
        break;

    case 4:
        console.log("Thank you. Goodbye!");
        break;

    default:
        console.log("Invalid choice");
}



// 29. NUMBER CLASSIFICATION
let numbe = 150;

// Positive / Negative / Zero
if (numbe > 0) {
    console.log("Positive");
}
else if (numbe < 0) {
    console.log("Negative");
}
else {
    console.log("Zero");
}

// Even / Odd
if (numbe % 2 === 0) {
    console.log("Even");
}
else {
    console.log("Odd");
}

// Greater / Less / Equal to 100
if (numbe > 100) {
    console.log("Greater than 100");
}
else if (numbe < 100) {
    console.log("Less than 100");
}
else {
    console.log("Equal to 100");
}



// 30. STUDENT RESULT SYSTEM

let studentName = "ben";
let rollNumber = 101;

let math = 85;
let science = 78;
let english = 92;

let tota = math + science + english;
let percentageResult = tota / 3;
let grade;

if (percentageResult >= 90) {
    grade = "A";
}
else if (percentageResult >= 80) {
    grade = "B";
}
else if (percentageResult >= 70) {
    grade = "C";
}
else if (percentageResult >= 60) {
    grade = "D";
}
else if (percentageResult >= 40) {
    grade = "E";
}
else {
    grade = "F";
}

console.log("-------------------------");
console.log("      STUDENT RESULT");
console.log("-------------------------");

console.log("Name       :", studentName);
console.log("Roll No    :", rollNumber);
console.log("Math       :", math);
console.log("Science    :", science);
console.log("English    :", english);
console.log("Total      :", tota);
console.log("Percentage :", percentageResult + "%");
console.log("Grade      :", grade);

if (math >= 40 && science >= 40 && english >= 40) {
    console.log("Result     : Pass");
}
else {
    console.log("Result     : Fail");
}




