function power(num){
    return num * num;
}

console.log(power(7));
console.log(power.length);
console.log(power.prototype);

function getDetails(username, salary){
    this.username = username;
    this.salary = salary;

}
getDetails.prototype.increment = function(){
    this.salary++;
}
getDetails.prototype.PrintMe = function(){
    console.log(`Welcome ${this.username}!!`);
    
}

const Boom = new getDetails("Boom-Boom", 22);
const Bella_Chao = new getDetails("Heroine", 67);

console.log(Boom.increment());
Bella_Chao.PrintMe();

