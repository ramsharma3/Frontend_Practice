// array

const arr = ["Hariom" , "savage" , "Cringe" , 4 , 4.9 , "True"]

//console.log(arr[3]);
//console.log(arr[9]);

arr.reverse();
let a = arr.find(function(element){
    return element >= 4 ;
});


arr.pop();
arr.push("Ram Ram")



//console.log(arr);

// dynamic allocation of array

let arr3 = new Array(2,3,4,3,2);

arr3.pop();
arr3.pop();
arr3.push(5);

//console.log(arr3);
//console.log(arr3[3]);



//console.log(arr3.includes(3));
//console.log(arr3.indexOf(5));
//console.log(arr3.reverse());
//console.log(arr3.indexOf(5));


let arr2 = arr3.join(arr);

//console.log(arr2);

// slice and splice 


let arr4 = [1,2,3,4,5,6,7];
let myna = arr4.slice(2 , 5);

console.log("A " , arr4);
console.log(myna);

let myna2 = arr4.splice(2 , 4);

console.log("B " , arr4);
console.log(myna2);


let marvel_heros = ["Spider-Man", "Iron-Man", "Thor" , "Hulk"];

let DC_heroes = ["Super-Man" , "Batman" , "Wonder-Woman"];

//console.log(DC_heroes.push(marvel_heros));//I don't know why it is not working :(
//console.log(DC_heroes.concat(marvel_heros));

const arr34 = [...DC_heroes , ...marvel_heros];

console.log(arr34)


let arrayno45 = new Array;
console.log(Array.from("The Roman Show"));

console.log(Array.isArray(arr3));








