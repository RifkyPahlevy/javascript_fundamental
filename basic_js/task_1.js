let usia = [10, 25, 16, 30, 45, 65]

getOld(usia);


function getOld(usia) {


    let countAnak = 0
    let countRemaja = 0
    let countDewasa = 0
    let countLansia = 0

    for (let index = 0; index < usia.length; index++) {

        if (usia[index] <= 12) {
            countAnak++

        } else if (usia[index] >= 13 && usia[index] <= 17) {
            countRemaja++

        } else if (usia[index] >= 18 && usia[index] <= 59) {
            countDewasa++

        } else if (usia[index] > 60) {
            countLansia++


        } else {
            console.log(` Not Qualified`);

        }
    }

    console.log(`Anak - Anak : ${countAnak}`);
    console.log(`Dewasa : ${countDewasa}`);
    console.log(`Lansia ${countLansia}`);
    console.log(`Jumlah Remaja ${countLansia}`);


}
