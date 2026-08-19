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






