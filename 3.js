function raqamniAlmashtir(matn) {
    return matn.replace(/\d/g, "*");
}

console.log(raqamniAlmashtir("Salom123Duny0")); 
console.log(raqamniAlmashtir("HelloWorld"));    
console.log(raqamniAlmashtir("2023-yil")); 
