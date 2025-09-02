// two way to create an array
// 1. using array literal
// 2. usign array constructor

// console.log(emptyarray)

// const teachers = ['Davin','Theara','Thaihout'];
// console.log(teachers);

let information = document.getElementById('demo');
let newinformation = document.getElementById('array');
let user1= {
    username: 'Chhay Davin',
    email:'davinchhayml@gmail.com',
    isActive: true,
    age:18,
    hobbies: ['Play game','sleep','eat']
}
let user2= {
    username: 'Long Sotheara',
    email: 'thearalonggmail.com',
    isActive: true,
    age: 18,
    hobbies: ['play game','eat','sleep']
}
let people2 = {
    user2
}
console.log(people2);
newinformation.innerHTML = `
    <p><strong>Username:</strong> ${people2.user2.username}</p>
    <p><strong>Email:</strong> ${people2.user2.email}</p>
    <p><strong>Age:</strong> ${people2.user2.age}</p>
    <p><strong>Active:</strong> ${people2.user2.isActive ? 'Yes' : 'No'}</p>
    <p><strong>Hobbies:</strong> ${people2.user2.hobbies.join(', ')}</p>
`;
let people = {
    user1
}
console.log(people);
information.innerHTML = `
    <h3>User Information</h3>
    <p><strong>Username:</strong> ${people.user1.username}</p>
    <p><strong>Email:</strong> ${people.user1.email}</p>
    <p><strong>Age:</strong> ${people.user1.age}</p>
    <p><strong>Active:</strong> ${people.user1.isActive ? 'Yes' : 'No'}</p>
    <p><strong>Hobbies:</strong> ${people.user1.hobbies.join(', ')}</p>
`;