function xavfsizlik(){
    let parol = prompt("Parolingizni kiriting: ")
    if (parol.length >= 8 && /[A-Z]/.test(parol)){
        console.log("Kuchli parol: ")
    }else{
        console.log("Kuchsiz parol: ")
    }
}

xavfsizlik();