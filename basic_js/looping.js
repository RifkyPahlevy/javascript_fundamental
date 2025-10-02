//condition if else

let nilaiSiswa = 74

if (nilaiSiswa > 80) {
    console.log('lulus mantap');

} else if (nilaiSiswa > 70) {
    console.log('Lulus Aja');

}
else {
    console.log('tidak lulus');

}

//swtich case

let listBuah = [`Apel`, `Mangga`, `Pisang`]

let myChoose = listBuah[1]
switch (myChoose) {
    case `Apel`:
        console.log(`Apel`);
        break;
    case `Mangga`:
        console.log(`Mangga`);
        break;
    case `Pisang`:
        console.log(`Pisang`);
        break;

    default:
        break;
}

//looping for, while, do-while

//for

// for (let index = 0; index <= 10; index++) {
//     console.log(index);


// }

// //while
let index = 0;
// while (index < 10) {
//     console.log(index);
//     index++
// }

//do-while

do {
    console.log(`print dulu`);
    console.log(index);

    index++

} while (index < 11);

//for in untuk object

let objectBaru = {
    nama: `Rifky`,
    umur: 25
}


let arrayObjectBaru = [

    {
        nama: `Rifky`,
        umur: 25
    },
    {
        nama: `Akmal`,
        umur: 25
    }
]
for (const key in objectBaru) {
    console.log(`${key} ${objectBaru[key]}`);
}

for (let menuBuah of arrayObjectBaru) {
    console.log(menuBuah.nama);

}

helloWorld(`Rifky`)


//function
function helloWorld(name) {
    console.log(`Hello ${name}`);
}

let usia = 18



console.log(cekUsia(usia));


function cekUsia(usia) {

    if (usia >= 17) {
        console.log(`Remaja`);

    } else if (usia >= 20) {
        console.log(`dewasa`);

    } else {
        console.log(`anak-anak`);

    }

    return `Berhasil Cek`

}

//parameter object
function nameObject({ namaKu }) {
    console.log(namaKu);

}

let objectName = {
    namaKu: `Rifky`,
    umur: 25
}

nameObject(objectName)


