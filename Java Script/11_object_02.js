const googly_user = new Object

googly_user.id = "345def"
googly_user.name = "Hariom Bhojpuriya"
googly_user.isVirgin = true

// console.log(googly_user);


// Nested object i.e. object in a object

googly_user.fullname;
const fullname = {

    firstname : {
        userfullname : {
            username : {
                first_name : "Ram",
                last_name : "Sharma"
            }
        }
    }
}

console.log(fullname.firstname.userfullname.username.first_name);
console.log(fullname.firstname.userfullname.username.last_name);

obj1 = {1 : "A", 2 : "K", 3 : "S" , 4 : "H"};
obj2 = {10 : "G" , 9 : "O" , 7 : "M"};
obj4 = {5 : "R" , 6 : "A" };

const obj3 = Object.assign({} , obj1 , obj2);

console.log(obj3);

const obj5 = {...obj1, ...obj2 , ...obj4};
console.log(obj5)

console.log(Object.keys(googly_user));
console.log(Object.values(googly_user))
console.log(Object.keys(fullname));
console.log(Object.values(fullname));










