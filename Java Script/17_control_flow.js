// const num = 3;
// const num2 = 4;

// if(num === num2){
   // console.log("Wright wright!!");
    
//}
//else {
  //  console.log("wrong wrong");
    
//}

// let tech_tics = 76;
  // let power = "One Punch";

//if(tech_tics >= 75){
  //  console.log(` The is ${power} which is above averge can say decent`);
    
// }


let googleLogedIn = true
let userLogedIn = true
let debit_card = false

if(googleLogedIn && userLogedIn || debit_card){
    console.log("Logged in successfully ");
    
}
if(debit_card || userLogedIn){
    console.log("Okay Welcome to this boom boom");
    
}

// switch cases as you know how they work I didn't make a code for that


// Truthy value and falsy value 

 // Truthy value are all the values except "null , empty string , not a number, 0 , false, -0 , undefined"


 let email = ""

 if(email){
  console.log("yes Got the mail");

  
 }
 else{
  console.log("Not get");
  
 }




 // ?? this is an operator

 let val1 = undefined ?? null
 console.log(val1);


 // Tarnary Operator 
// condition ? true : false

let got_the_mail = (email) ? "got the Mail" : "Not got the mail men";
console.log(got_the_mail);
