var firstUniqChar = function(str) {
  let result = {}
  
  for (let char of str) {
    if (result[char]) {
      result[char] += 1
    } else {
      result[char] = 1
    }
  }

  for (let i = 0; i < str.length; i++) {
    if (result[str[i]] === 1) {
      return str.indexOf(str[i])   
    }
  }

  return -1 
};

let str = prompt("satr kiriting:>>")
console.log(firstUniqChar(str))
