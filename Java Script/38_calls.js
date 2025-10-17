function setuser(username){
    // complex DB
    this.username = username;

}
function getUser(username, mail, passkey){
    setuser.call(this,username); // by this we call the function actually instead of taking only the refrence of the function
    this.mail = mail
    this.passkey = passkey
}

const boot = new getUser("syRotech", "syRotech@gmail.com","@@@@!!!");

console.log(boot);
