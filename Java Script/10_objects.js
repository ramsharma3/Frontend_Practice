//  single-ton
//object.create

// literal objects

// defining symbol in object
const MySym = Symbol("Symbol bolte agle ko")

const mai = {
    user_name : "Rahul_meri_jaa" , 
    email : "rahulmerijaan.org.in",
    password : 143278,
    "ACTUAL Name" : "RahulShrivastav",
    Mishnary : "syRotech",
    [MySym] : "Symbol bolte agle ko"
}

//console.log(mai["email"]);
//console.log(mai[MySym]);
//console.log(typeof mai[MySym])

//Object.freeze(mai) // after freezing no change can be held
mai.password = "DF114@ullu";

console.log(mai);

mai.welcome = function(){
    console.log(`Hello!! ${this["ACTUAL Name"]} your welcome to my sychotic duniya`);
    
}
console.log(mai.welcome());





