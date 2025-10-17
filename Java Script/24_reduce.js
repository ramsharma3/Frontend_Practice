const arr = [1,2,3]

const intial_value = 0;

const x = arr.reduce(
    (accumulator, num) => {
    console.log(`accumulator: ${accumulator} and number: ${num}`);
    return accumulator + num
}
    
)
console.log(x);


const mycart = [ {
    itemName : "Face wash",
    price : 499
    },
    {
        itemName : "toothpaste",
        price : 349

    },
    {
        itemName : "Dates",
        price : 180
    }
]

const total_price = mycart.reduce(
    (acc,product) => product.price + acc, 0
)
console.log(`Total Price of your order is ${total_price}`);
