const userDetails = {
    userName : "Ripunjay",
    Id : "R@gmail.com",
    Password : "@@@@@@@",

    getDetails : function(){
        console.log(`Welcome ${this.userName} your unique id is ${this.Id}`);


    }
}
console.log(userDetails.userName);
userDetails.getDetails();
