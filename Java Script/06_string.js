"use strict";
const name = "Ripunjay"

console.log(`Hello This is how I am learning js and My name is ${name}`);


//object and dynamic declaration of string 

const dusra_name = new String("Ram Jane");

console.log(dusra_name.indexOf("m"));
console.log(dusra_name.toLocaleUpperCase("ja"));

const newName = new String(dusra_name);
console.log(newName.substring(0 , 6));



const tisraName = new String("    ALlah HAfiz     biis");
console.log(tisraName.trimStart());
console.log(tisraName.trim());
console.log(tisraName.trimEnd());



const fourthName = new String("I.am.vegeance.lol");
console.log(fourthName.split("."));















