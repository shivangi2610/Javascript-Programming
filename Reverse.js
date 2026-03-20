const reverseNumber = (num) => {
  let rev = [];
  let temp = num.split('');
  for(let i=0; i<temp.length;i++){
    rev.push(temp[temp.length - 1 -i]);
  }
  rev = rev.join('');
  return rev;
}

console.log("rev",reverseNumber("3215698"));