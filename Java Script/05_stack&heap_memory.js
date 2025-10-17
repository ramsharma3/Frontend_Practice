// In Stack the variable has given a copy of original value instead of original value
// While Heap provide the reference of the original value instead of a copy 

/* For Instance Primitive data types are example of stack while non primitive data 
types are example of heap like object, array and functions are example of heap
 */

let user1 = {                    // Object in heap
    email : "user@gmail.com" ,
    upi : "use@ybl" ,
    id : "Id_01"
}

let user2 = user1

console.log(user2); // reference value to one 

let arr = ["Yassu", "Jesus", "Mollah", "Allah", "Eiducasm"]

let arr1 = arr

console.log(arr1);

