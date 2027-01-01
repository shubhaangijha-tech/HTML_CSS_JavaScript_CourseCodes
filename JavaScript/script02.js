//Math 

 console.log(Math.PI); // Outputs: 3.141592653589793
 console.log(Math.E); // Outputs: 2.718281828459045
  let x=3.21;
  let y=2;
  let z= Math.round(x);
  console.log(z); // Outputs: 3
  console.log(Math.sqrt(y)); // Outputs: 1.4142135623730951
  console.log(Math.floor(x)); // Outputs: 3
  console.log(Math.ceil(x)); // Outputs: 4
  console.log(Math.trunc(x)); // Outputs: 3
  console.log(Math.pow(y, 3)); // Outputs: 8
  console.log(Math.sin(45)); // Outputs: 0.8509035245341184
  console.log(Math.sign(-3.45)); // Outputs: -1
  console.log(Math.abs(-98)); // Outputs: 98
   let max=Math.max(3, 7, 2, 9, 5);
  console.log(max);
  let min=Math.min(3, 7, 2, 9, 5);
  console.log(min);
  let randomNum=Math.random();
  console.log(randomNum); // Outputs a random number between 0 and 1

  //RANDOM NUMBER GENERATOR 
  let randmNum=Math.random();
  console.log(randmNum); // Outputs a random number between 0 and 1
  let randmNum1=Math.random()*6;
  console.log(randmNum1); // Outputs a random number between 0 and 6
   let randmNum2=Math.floor(Math.random()*100)+1;
  console.log(randmNum2); // Outputs a random number between 1 and 100
 
  const min1=30;
  const max1=100;

   let randmNum3=Math.floor(Math.random()*(max1-min1+1))+min1;
  console.log(randmNum3); // Outputs a random number between 30 and 100

  const btn=document.getElementById("btn");
  const mylabel01=document.getElementById("mylabel01");
  const mylabel02=document.getElementById("mylabel02");
  const mylabel03=document.getElementById("mylabel03");
  const min2=30;
  const max2=100;
  let rndm1;
  let rndm2;
  let rndm3;
  btn.onclick=function(){
    rndm1=Math.floor(Math.random()*(max2-min2+1))+min2;
    rndm2=Math.floor(Math.random()*(max2-min2+1))+min2;
    rndm3=Math.floor(Math.random()*(max2-min2+1))+min2;
    mylabel01.textContent=rndm1;
    mylabel02.textContent=rndm2;
    mylabel03.textContent=rndm3;
  }
