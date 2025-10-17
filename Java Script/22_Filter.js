const num = [2,3,4,5,6,7,8,9,10]

const nums = num.filter( (num) =>{
    return num > 5
}
    
    //console.log(newNums);
    
)
console.log(nums);


const Newnums = num.forEach(  (num) =>{
    if(num > 4){
        const newnums2 = num.push(num)
        return newnums2;
    }
    else{
        return 'nothing';
    }
})
