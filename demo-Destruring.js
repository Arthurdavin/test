// manual 
console.log("Manual")
const person = {
    name: 'Chhay Davin', age: 18
};
const Name = person.name;
const Age = person.age;
console.log(Name);
console.log(Age);
console.table(person)
// destruring
console.log("Destruring")
const person2 = {name2: 'Arthur Davin', age2:18};
const {name2, age2} = person2;
console.log(name2);
console.log(age2);
console.table(person2)