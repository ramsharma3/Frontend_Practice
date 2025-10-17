let extensions = {
    js : "Java script",
    cpp : "c++",
    c : "C-Language",
    py : "Python",
    html : "Hypertext Mark-up Language"

}

for (const key in extensions) {
    console.log(`${key} is extension of ${extensions[key]}`);
    
}


const arr = ["Int", "Float","Bool", "String"]

for (const key in arr) {
    console.log(arr[key]);
    
}

let myCoding = [
    {
        language_name : "Java Script",
        language_extension : "js"
    },
    {
        language_name : "Java",
        language_extension : "java"
    },
    {
        language_name : "Python",
        language_extension : "py"
    }
]

myCoding.forEach(function (key){
    console.log(key);
    

})