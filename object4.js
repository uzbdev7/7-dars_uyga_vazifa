function afterNyear(obj,N) {
    for(let key in obj) {
        obj[key] +=  N
    }
    return obj
}

let n = +prompt("nechta foydalanuvchi kiritmoqchisiz:>>")

let person = {}
for(let i = 0; i < n; i++) {
    let name = prompt(`${i+1}-foydalanuvchini ismini kiriting:>>`)
    let age = +prompt(`${name} ni yoshini kiriting:>>`) 
    person[name] = age
}

let N = +prompt("N ni kiriting:>>")

console.log(afterNyear(person,N))