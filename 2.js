function chekniHisobla() {
    let baza = {
        olma: 14000,
        nok: 20000,
        banan: 50000,
        gilos: 25000
    };


    let jami = 0;

    while (true) {
        let mahsulot = prompt("Mahsulotni kiriting (stop deb yozsangiz tugaydi):");

        if (mahsulot === "stop") {
            break; 
        }

        if (baza[mahsulot]) {
            jami += baza[mahsulot];
            console.log(mahsulot + " qo'shildi. Narxi: " + baza[mahsulot]);
        } else {
            console.log("Bunday mahsulot yo'q!");
        }
    }

    if(jami >= 100_000){
        let chegirma = jami * 0.10
        jami = jami - chegirma
        console.log(`Chegirma ${chegirma} so'm`)
    }

    console.log("Jami to'lov: " + jami + " so'm");
}

chekniHisobla()