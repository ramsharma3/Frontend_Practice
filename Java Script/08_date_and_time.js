let MyDate = new Date();

console.log(MyDate);

console.log(MyDate.getDate());
console.log(MyDate.getFullYear());
console.log(MyDate.toDateString());
console.log(MyDate.toISOString());
console.log(MyDate.toJSON());

console.log(MyDate.toLocaleDateString());
console.log(MyDate.toLocaleString());

console.log(typeof(MyDate));

// Date can be created by our self too

let MyDatecreated = new Date(2024 , 1 , 31);
console.log(MyDatecreated);
console.log(MyDatecreated.toLocaleString());

console.log(MyDatecreated.toDateString());


// To compare the date of creation and date of now

console.log(MyDate.getTime());
console.log(MyDate);

// to convert into seconds

console.log(Date.now()); // It is in mili-seconds
console.log(Math.round(Date.now()/100));


// To extract use full value from the dates given we use

let MynewDate = new Date();
console.log(MynewDate.getDate());
console.log(MynewDate.getMonth() + 1); // for no confusion to end user



