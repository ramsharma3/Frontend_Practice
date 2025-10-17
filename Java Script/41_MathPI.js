const discriptor = Object.getOwnPropertyDescriptor(Math, "PI")

console.log(discriptor);

const Bottle = {
    Co_name : "Dewdr OP",
    Capacity : "1 liter",
    Material : "Stainless Steel"
}

console.log(Object.getOwnPropertyDescriptor(Bottle, 
    "Co_name"
));

Object.defineProperty(Bottle, "Co_name",{
    enumerable:false,
    writable: false,
    configurable: false

})

console.log(Object.getOwnPropertyDescriptor(Bottle, 
    "Co_name"
));




