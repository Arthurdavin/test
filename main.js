const cars = ["BMW","Ford","Jeep"];
let mycar = cars.length;
let text = "<ul>";
for (let i = 0; i< mycar;i++){
    text +="<li>" + cars[i] + "</li>";
}
text += "</ul>";
document.getElementById("demo").innerHTML=text;
// document.getElementById("demo").innerHTML=cars[0];

