const letterToUppercase = (str) => {
  let newStr = str.split(" ");
  let uppercaseStr = [];
  for(let i=0; i<newStr.length;i++){
    let str = newStr[i][0].toUpperCase() + newStr[i].slice(1)
    uppercaseStr.push(str);
  }
  return uppercaseStr.join("")
}

console.log(letterToUppercase("hey there buddy"));