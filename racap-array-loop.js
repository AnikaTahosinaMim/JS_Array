const normalArray = ["jihad", 65, true, "nila", "sila", "jhila"];
// for of loop.......................
// for(let normal of normalArray){
//     console.log(normal);
// }
// traditional for loop.................
// for(let i = 0; i<normalArray.length;i++){
//     console.log(i,"index", ':', 'value',':',normalArray[i]);
// }

// reverse number without reverse methrod..............
const simpleArray = ["golden", "red", "orange", "blue", "black"];
const reverseArray = [];
for (let i = simpleArray.length - 1; i >= 0; i--) {
  reverseArray.push(simpleArray[i]);
}
// console.log(reverseArray);
// simpleArray.reverse();
// console.log(simpleArray);

// even number................
// const number = [54, 22, 34, 45, 67, 89, 10];
// for (let i = 0; i < number.length; i++) {
//   if (number[i] % 2 === 0) {
//     console.log(number[i]);
//   }
// }

// join array with one string.......
const menu = ["tok", "tim", "tom"];
// console.log(menu.join(''))
// let result = "";
// for (const num of menu) {
//   result = result + num;
// }
// console.log(result);

// reverse the positon of sentence.......
// const simpleSentence = 'I love The world'
// const words = simpleSentence.split(' ');
// const reverse = words.reverse();
// const join = reverse.join(" ")
// console.log(join);
// copy array

const orginalArray = [1,33,22]
const newArray = [...orginalArray]
newArray[0] = 99
// console.log(newArray);


// object in array
const student = [
    {name : 'asik',mark: 85},
    {name : 'fasik',mark : 65}
]
for(const item of student){
    console.log(item.name  + " ", "scorse" + " ",  item.mark)
}


// 2D array.........
const dArray = [
    [1,3],
    [1,6],
    [1,8]
]
dArray[1][0] = 99
console.log(dArray);