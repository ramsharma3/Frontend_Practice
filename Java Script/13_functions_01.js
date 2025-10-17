function schedule_my_gym_week(){
    console.log("Monday : Back & Bicep , Tuesday : Chest and Tricep , Wednesday : Leg & Shoulder");
    

}

schedule_my_gym_week()

function power_of(number , exponential){
    let result = (number ** exponential)
    return result
}

let a = power_of(2,3)
console.log(a);

function userlogin(username){
    return `${username} Just Logged in`
}
let b = userlogin("Ram")
console.log(b);


// for single para-meter work as an array

function calculatecardvalue(val1, val2, ...num1){
    return num1;
}

console.log(calculatecardvalue(100, 200));
console.log(calculatecardvalue(100, 200, 500, 2000, 5000));


// implementing obeject in function 

const user = {
    username : "Ra-One" ,
    password : "*********"

}

function implementobeject(any_object){
    console.log(`${any_object.username} is just logged in with the ${any_object.password} this password`)
}

implementobeject(user);

implementobeject({             // You can implement like this too
    username : "Akshara" ,
    password : "#########"
})




function return2ndvalue(arr){
    return arr[1]
}

const arr1 = [2, 3, 4, 6, 78]

console.log(return2ndvalue);






