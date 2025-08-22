function harfSanash(matn, harf) {
    matn = matn.toLowerCase();
    harf = harf.toLowerCase();

    let sanash = 0;

    for (let i = 0; i < matn.length; i++) {
        if (matn[i] === harf) {
            sanash++;
        }
    }

    return sanash;
}

console.log(harfSanash("Salom Dunyo", "o")); 
console.log(harfSanash("Hello World", "L")); 
console.log(harfSanash("Test", "x"));  
