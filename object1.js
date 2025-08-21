function sortlash(arr) {
arr.sort((a,b) => a.price - b.price)
return arr
}

n = +prompt("Arrayga nechta maxsulot kiritmoqchisiz:>>")
arr = []
for(let i = 0; i < n; i++) {
    let key = prompt(`${i+1}-elementni kiriting:>>`)
    let value = +prompt(`${i+1}-elementni narxini kiriting:>>`) 
    arr.push({"name":key,"price":value})
}

console.log(sortlash(arr))






