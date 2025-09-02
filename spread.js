const user = { name: 'Davin', age: 18 };
const contact = { email: 'davin@gmail.com' };

const userInfo = { ...user, ...contact };
console.table(userInfo);

let product ={
    id: 1,
    name: 'Ipad',
    price: 1000,
    category: '',
}
let category = {
    id: 2,
    name: 'Computer',
    descrition: 'all kinds of ipad and accessories',
}
let productWithCategory = {
    ...product,
    category: {
        ...category
    }
}
console.log(productWithCategory)
