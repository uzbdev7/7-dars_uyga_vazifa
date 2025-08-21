function checkTitle(words) {
    let arr = words.split(" ")
    for(let char of arr) {
        if(char[0] !== char[0].toUpperCase()){
            return false
        }
    }
    return true
}
str = prompt("satr kiriting:>>")
console.log(checkTitle(str))

