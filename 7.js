function convertToUSD(sum) {
    let kurs = 12500;
    if (isNaN(sum) || sum < 0) {
        return "Noto‘g‘ri ma‘lumot";
    }
    let dollar = sum / kurs;
    return dollar.toFixed(2) + " USD";
}

console.log(convertToUSD(125000)); 
console.log(convertToUSD(50000));  
console.log(convertToUSD("abc"));  
console.log(convertToUSD(-1000));  
