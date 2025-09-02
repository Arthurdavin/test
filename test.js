let numbers = [22,1,12];
let  [val1,val2, val3] = numbers;
console.log(val1,val2,val3);

let users = [
        { name: 'Davin', age: 18, location: 'Kandal' },
        { name: 'Theara', age: 18, location: 'Kandal' },
        { name: 'Thaihout', age: 18, location: 'Kandal' }
];
const displayinfo = ({name,age,location}) =>{
    return {
        Name: name,
        Age: age,
        Location: location
    }
}
const fecthUser = users.map(user => displayinfo(user));
// const fecthUser = users.map(user =>`${user.name} is ${user.age} year old`);
console.table(fecthUser)
