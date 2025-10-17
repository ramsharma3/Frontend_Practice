// Promises are asynchronous elements 

const aPromise = new Promise(function(resolve, rejected){
    setTimeout(() => {
        console.log("Asynch is doing some work!!");
        resolve();
    }, 1000);
})

aPromise.then(function(){
    console.log("The promise is consumed!!")
})


new Promise(function(resolve, rejected){
    setTimeout(() => {
        console.log("2nd async code is done!!");
        resolve();
    }, 2000);
}).then(function(){
    console.log("Now you can run easily but after 2 seconds")
})

const thirdPromise = new Promise(function(resolve, rejected){
    setTimeout(() => {
        resolve({user : "Boom Boom", Email : "Example@321"})
    }, 1000);
})

thirdPromise.then(function(user){
    console.log(user);
})

const fourPromise = new Promise(function(resolve, rejected){
    setTimeout(() => {
        let error = false;
        if(error){
            resolve({user : "Hari-Ram", Age : "68"});
        }
        else{
            rejected('ERROR : Error occured Bro-Bra');
        }
    }, 1000);
})

fourPromise.then((user) => {
    console.log(user);
    return(user);

}).then(
    (user) =>{
        console.log(user.user);
}).catch(
    (error) => console.log(error)
)
.finally(
    () => console.log("The promise is either resolved or rejected!!")
)


const promiseFive = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if (!error) {
            resolve({username: "javascript", password: "123"})
        } else {
            reject('ERROR: JS went wrong')
        }
    }, 1000)
});

async function consumePromiseFive(){
    try {
        const response = await promiseFive
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

consumePromiseFive()

// async function getAllUsers(){
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')

//         const data = await response.json()
//         console.log(data);
//     } catch (error) {
//         console.log("E: ", error);
//     }
// }

//getAllUsers()

fetch('https://api.github.com/users/hiteshchoudhary')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data);
})
.catch((error) => console.log(error))

// promise.all
// yes this is also available, kuch reading aap b kro.