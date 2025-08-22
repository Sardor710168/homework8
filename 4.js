let fio = prompt("Ism Familiyangizni kiriting: ")

let parts = fio.split(" ");

let ism = parts[0];
let familiya = parts[1];

familiya = familiya[0].toUpperCase() + familiya.slice(1);

let natija = ism[0].toUpperCase() + "." + familiya;

console.log(natija); 
