// var is global scope 
let a = 69


if(true){
    let a = 10;
    const b = 20;
    var c = 30;
    console.log("local scope of a:", a)

}

console.log("Global scope of a:",a);

function one(){
    const username = "Ra-One"


    function two(){
        const website = "Yt"
        console.log(username)
        

    }
    //console.log(website);
    two()
    
}

one();




