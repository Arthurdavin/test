const fruits = ["banana","apple","orange"];
console.log(`Original array:${fruits}`);
// add first array
fruits.unshift('mango');
console.log(`Update array at first: ${fruits}`);
// add last array
fruits.push('grape');
console.log(`Update array at last : ${fruits}`);
// remove last array
fruits.pop();
console.log(`remove last array : ${fruits}`);
// remove first array
fruits.shift();
console.log(`Remove first array : ${fruits}`)
// remove multiple array
let colors = ['red','orange','green','blue','yellow','pink']
console.log(`Original color: ${colors}`);
colors.splice(2,3);
console.log(`After remove: ${colors}`);

// combined array 
let numOne = ["Chhay davin","Arthur Davin","Arthur Leyvin","D.vin"];
let numTwo = ['Real name','nickname','anime name','One peace'];
let numThree = [1,2,3,4,5]
let combinedArray = numOne.concat(numTwo.concat(numThree));
console.log(`After combined: ${combinedArray}`);

// object in array
let personOne = {
    "id": 101,
    "name": "Chhay Davin",
    "nationality": "Khmer"
}
let personTwo = {
    "id": 202,
    "name": "Long Sotheara",
    "nationality": "Khmer"
}
const persons = [personOne,personTwo]
console.table(persons)

// Destruring 
let nums = [21,22,23];
let [val1,val2,val3] = nums;
console.log(val1,val2,val3);