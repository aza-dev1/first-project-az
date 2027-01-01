console.log("first line of aza1.js");
let name = "John";
console.log("my name is " + name);
let age = 15;
console.log("my age is " + age);
let player = "kdb";
console.log("fav player: " + player);
console.log("my age in 2030 will be: " + (age + (2030 -2026)));
function isEven(num) 
{
    return num % 2 == 0;
}
let num1 = 50;
let num2 =67;
let num3 = 85;
console.log(isEven(num1) + num1);
console.log(isEven(num2) + num2);
console.log(isEven(num3) + num3);
for (let i = 1; i <= 20; i++)
{
    let n1 = i / 3;
    if (n1 == Math.floor(n1))
        console.log(i);
}
let d1 = Math.floor(Math.random()* 6) + 1;
let d2 = Math.floor(Math.random()* 6) + 1;
console.log("dice 1 = " + d1);
console.log("dice 2 = " + d2);
console.log(d1 + d2);
if (d1 == d2)
    console.log("double");