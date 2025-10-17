// immediatly invoke Function expression

// It is used to reduce the global scope pollution 

// syntax for IIFE is (funtion)();
// first braces for function and another one is for execution 

// for an instance

(function bol_bam(){
    console.log("Jai Shree Mahakal");
    
})(); // this causes direct execution by this braces 


// arrow function 

( (username) => {
    console.log(`DB nhi hua connect ${username}`)
})("Ram Bhai");
