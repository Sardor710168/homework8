function ajratish(){
    let daqiqa = prompt("Daqiqa kiriting: ")
    soat = daqiqa / 60
    minut = daqiqa % 60
    console.log(` ${Math.floor(soat)} soat ${minut} daqiqa`)

}
ajratish()