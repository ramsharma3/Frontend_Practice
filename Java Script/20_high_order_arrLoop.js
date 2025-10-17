// operations on array

const arr = ["Pari Garib", '1,2,4,5,6,7,8,10', "Garib Pari", "Ameer Pari", "Nani Pari"]


for (const num of arr) {
    //console.log(num)
    
}

const arr2 = [1,2,4,5,6,7,8,10]

for (const num of arr2) {
    //console.log(arr[num]);
    
    
}


const greeting = "Hello World!!"

for (const greet of greeting) {
    if(greet == " "){
        continue;
    }
    else{
        //console.log(`The char of greeting are : ${greet}`);
        
    }
    
}


// Maps in java script 

let contact = new Map();

contact.set("Pari", {Phone : 9489320883, Address : "316, Mk road, Delhi"})
contact.set("Ra-One", {Phone : 8439200453, Address : "23, MK road, Firoz, Delhi"})
contact.set("Purva", {Phone : 6344592032, Address : "45, MyMJ, Gurgoan(Hariyaan)"})

//console.log(contact.has("Pai"));


for (const [key,value] of contact) {
    //console.log(key, ":-", value)
}

for (const key in contact) {
    console.log(key);
    
}

const mainContact = {
    Email : "Pari@org.in",
    secondMail : "Rahim@org.in",
    Name : "Rahim Mohhamd Shaikh Raiz", 
    Phone : 10-343322,
    Power_Of_iternity : true

}


const coding = ["js", "py", "cpp", "java", "ruby"]

coding.forEach(function (items){
    console.log(`${items} is a programming laguage which compiled with obejct oriented programing`);
    
})









