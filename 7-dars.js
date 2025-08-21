// const person = {
//     name: "Alice",
//     age:30,
//     email:"axrorbek@gmail.com"
// };

// const {name, ...rest} = person;
// console.log(name)
// console.log(rest)

function callMeWhenPizzaReady() {
    console.log("Hello, bro Pizza tayyor boldi:")
}

function orderPizza(callback) {
    console.log("Pizza buyurtma qilindi: Pishirish jarayoni boshlandi.")

setTimeout( function() {
callback();}
,2000);
}

orderPizza(callMeWhenPizzaReady())

