//const adalah variable yg tetap tidak bisa dirubah
const nameApp = "Javascript App"

console.log(nameApp)

//gunakan var atau let untuk dynamic variable
//rekomendasi pake let

var umurAbang = 24
umurAbang = 25
console.log("Abang " + umurAbang)

let umurAbangLet
umurAbangLet = 25
console.log(umurAbangLet)

//String pake `     `
//jika interpolation ${}
let myName = 'Rifky'
console.log(`nama saya ${myName}`);

//integer 
let angka = 832899842404948938493849
console.log(angka);

//boolean
let boolean1 = true
let boolean2 = false
let cond = 5 == 5

console.log(cond);

//array
let namaArray = ['Shadam', 'Kiki', 'Akmal']
let angkaArray = [1, 2, 4, 5, 6, 7, 1]
console.log(angkaArray[1]);

//object (banyak tipe data tapi diawali dengan {})
let object = {
    nama: `Rifky`,
    umur: 25,
    isMan: true
}
console.log(` Nama : ${object.nama} \n umur ${object.umur} \n Laki - Laki ${object.isMan}`);

//object array
let objectArray = {
    namaList: ['Shadam', 'Kiki', 'Akmal'],
    umurList: [28, 25, 22]
}
console.log(`Nama dan umur anak kedua adalah ${objectArray.namaList[1]} ${objectArray.umurList[1]}`);

//array object
let arrayObject = [

    {
        nama: 'Rifky',
        umut: 25

    },
    {
        nama: 'Akmal',
        umut: 22

    },
    {
        nama: 'Shadam',
        umut: 28

    }
]

console.log(arrayObject[0].nama);

