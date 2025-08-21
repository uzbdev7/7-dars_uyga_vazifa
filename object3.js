function user(arr) {
    let result = []
    for(let i = 0; i < arr.length; i++) {
        result.push(arr[i].name)
    }
    return result
}
let n = +prompt("nechta foydalanuvchi kiritmoqchisiz:>>")

let arr = []
for(let i = 0; i < n; i++) {
    let name = prompt(`${i+1}-foydalanuvchini ismini kiriting:>>`)
    let email = prompt(`${name} ni emailini kiriting:>>`) 
    arr.push({"name":name,"gmail":email})
}
console.log(user(arr))

