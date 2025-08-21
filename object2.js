function objectToArray(obj) {
    arr = []
    for(let key in obj) {
        arr.push([key,obj[key]])
    }
    return arr
}
person = {}
let n = +prompt("nechta foydalanuvchi kiritmoqchisan:>>")

for(let i = 0; i < n; i++) {
    let name = prompt(`${i+1}-foydalanuvchini ismini kiriting:>>`)
    let age = +prompt(`${name} ni yoshini kiriting:>>`)
    person[name] = age
}
alert(objectToArray(person))




