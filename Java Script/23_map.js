const arr = [1,2,3,4,5,6,7,8,9,10]

const mapping_User = arr.map((num) => num * 10 )
console.log(mapping_User);

 arr.forEach(
    (element) => {
        element = element * 9
        console.log(element)

    })


// chaining of map (like nest looops)

arr1 = [2,4,5,6,7,8,10]

const nums = arr1.map(
    (num) => num * 4)
    .map(
        (element) => element + 4
    )
    .filter(
        (x) => x - 8
    )

    console.log(nums);
    
    
    
    



