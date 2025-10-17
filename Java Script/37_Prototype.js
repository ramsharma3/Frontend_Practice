// By using prototype we can declare a function directly 
// to the root of data type like object and string function I take as an example.
// Hope you understand after some time too :)
const MyHeroes = ["Thor", "Iron_man", "Spider_Man"];

let HeroesPower = {
    Thor : "Thunder",
    Iron_Man : "Flying",
    Spider_Man : "Web Shooter"
}

Object.prototype.hitesh = function(){
    console.log(`I am inevitable!!`);
}

//HeroesPower.hitesh();


const string1 = "Hariom sare Bhaiyon ne !!   ";

String.prototype.trueLength = function(){
    console.log(this.trim().length);
}

string1.trueLength();

