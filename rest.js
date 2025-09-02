const user = { name: 'Davin', age: 18, email: 'davin@gmail.com' };
const { name, ...otherInfo} = user;

console.log(name);       // Davin
console.table(otherInfo);  // { age: 18, email: 'davin@gmail.com' }
