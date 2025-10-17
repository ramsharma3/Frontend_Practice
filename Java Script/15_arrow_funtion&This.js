const userdetails = {
    username : "Ra_hul" ,
    password : "*******",
    welcome_messange : function(){
        console.log(`Welcome, ${this.username} to this dynamic website`)
        console.log(this);
        
    }



}
userdetails.welcome_messange();
userdetails.username = "Yashuu Kumar Muthmare"
userdetails.welcome_messange();