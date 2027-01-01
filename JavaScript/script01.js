console.log("Hello, World!"); //right click on your webpage and select inspect -> go to console to see the Hello, World! message
console.log("This is a JavaScript file.");
window.alert("This is an alert message! I love Pizza"); // This will show a pop-up alert message on the webpage
document.getElementById("h1").textContent='Hello!!';// This will change the text content of the h1 element with id "h1" to "Hello!!"
document.getElementById("p0").textContent='This is a paragraph created using JavaScript.';

//variable, declaration, assignmnet;
let x;
x=100;
console.log(x); // This will log the value of x (100) to the console
let age=25;
console.log(age);
let gpa=3.8;
console.log(`your gpa is ${gpa}`);
console.log(typeof age); // This will log the type of the variable age (number) to the console
let name="Ahmya";
console.log(name);
console.log(typeof name); // This will log the type of the variable name (string) to the console
console.log(`Your name is ${name}`);
let booleanValue=true;
console.log(booleanValue);
console.log(typeof booleanValue); // This will log the type of the variable booleanValue (boolean) to the console
 let fullname="S Jha";
 let Current_age=19;
 let isStudent=true;
 document.getElementById("p1").textContent=fullname;
 document.getElementById("p2").textContent=Current_age;
 document.getElementById("p3").textContent=`am i student? ${isStudent}`;
 console.log(`My name is ${fullname} and I am ${Current_age} years old. Am I a student? ${isStudent}`);
  //arithmentic operators
  let students=30;
   console.log(students);
   students=students+1;
    console.log(students);
    students=students-5;
    console.log(students);
    students=students*2;
    console.log(students);
    students=students/5;
    console.log(students);
    students=students**2; //power operator
    console.log(students);
    let extrastudents=students%5; //modulo operator
    console.log(extrastudents);
    students=students++; //increment operator
    console.log(students);
    students=students--; //decrement operator
    console.log(students);
     let result=1+2*3+4**2; //operator precedence
     console.log(result);
     let result1=(1+2)*3+4**2;
     console.log(result1); 
    let result2=12%5+3/2;
    console.log(result2);

    //Accept User Input 
    //1. Using prompt() function
    let userName;
    userName=window.prompt("Enter your name: ");
    console.log(userName);
    //2. Using input field in HTML and getting the value using JavaScript
    document.getElementById("mySubmit").onclick=function(){
        let userInput=document.getElementById("mytext").value;
        console.log(userInput);
        document.getElementById("h1").textContent=`Hello ${userInput}`;
    }
    //Type Conversion
    let age1=window.prompt("Enter your age: ");
    age1+=1; // This will concatenate 1 to the string value of age1
    console.log(`Your age is ${age1}`); // This will log the concatenated value of age1 to the console
    
    age1=Number(age1); // This will convert the string value of age1 to a number
    age1+=1;
    console.log(`Your age is ${age1}`); // This will log the incremented value of age1 to the console
    console.log(typeof age1); // This will log the type of the variable age1 (number) to the console

    let a="pizze";
    let b="pizza";
    let c=0;
    let d="pizza";
    let e="";

    a=Number(a); // This will convert the string value of a to NaN (Not a Number)
    b=String(b);
    c=Boolean(c); // This will convert the number value of c to 0
    d=Boolean(d);
    e=Boolean(e); // This will convert the empty string value of e to 0

    console.log(a,typeof a);
    console.log(b,typeof b);
    console.log(c,typeof c);
    console.log(d,typeof d);
    console.log(e,typeof e);
    //Constants 
    let pi=3.14159;
    let radius;
    let circmf;
    pi=2.45; // This will change the value of pi to 2.45
    radius=window.prompt("Enter the radius of the circle: ");
    radius=Number(radius);
    circmf=2*pi*radius;
    console.log(`The circumference of the circle is ${circmf}`);
    const PI=3.14159; // This will declare a constant variable PI with the value of 3.14159
    radius=window.prompt("Enter the radius of the circle: ");
    //PI=2.45; // This will throw an error because PI is a constant variable and cannot be reassigned
    radius=Number(radius);
    circmf=2*PI*radius;
    console.log(`The circumference of the circle is ${circmf}`);
    document.getElementById("sub2").onclick=function(){
        radius=document.getElementById("radius").value;
        radius=Number(radius);
        circmf=2*PI*radius;
        document.getElementById("myH3").textContent=`The circumference of the circle is ${circmf}`+"cm";   
    }

    //COUNTERS 
    const decrease=document.getElementById("decrease");
    const increase=document.getElementById("increase");
    const reset=document.getElementById("reset");
    const countLabel=document.getElementById("countLabel");
    let count=0;
    increase.onclick=function(){
        count++;
        countLabel.textContent=count;
    }
    decrease.onclick=function(){
        count--;
        countLabel.textContent=count;
    }
    reset.onclick=function(){
        count=0;
        countLabel.textContent=count;
    }