const simpleArray = ['kamal','jamal','tamal','nahid']
console.log(simpleArray.length);
console.log(simpleArray[1]);

// new value add last.....
simpleArray.push('tamal');
console.log(simpleArray);
// new value add fast.....
simpleArray.unshift('mahim');
console.log(simpleArray);

// remove value at last
simpleArray.pop();
console.log(simpleArray);

// remove value at fast
simpleArray.shift();
console.log(simpleArray);