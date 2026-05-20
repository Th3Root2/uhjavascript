

// let nilai1 = prompt("Masukkan nilai pertama: ");
// let operator = prompt("Masukkan operator (+, -, *, /): ");
// let nilai2 = prompt("Masukkan nilai kedua: ");

// if (operator === "+") {
//     alert("Hasil: " + (parseFloat(nilai1) + parseFloat(nilai2)));
// } else if (operator === "-") {
//     alert("Hasil: " + (parseFloat(nilai1) - parseFloat(nilai2)));
// } else if (operator === "*") {
//     alert("Hasil: " + (parseFloat(nilai1) * parseFloat(nilai2)));
// } else if (operator === "/") {
//     if (parseFloat(nilai2) !== 0) {
//         alert("Hasil: " + (parseFloat(nilai1) / parseFloat(nilai2)));
//     } else {
//         alert("Error: Pembagian dengan nol tidak diperbolehkan.");
//     }
// } else {
//     alert("Operator tidak valid. Harap masukkan operator yang benar.");
// }


// let cekNilai = prompt("Apakah ingin melakukan pengecekan kebenaran nilai 1,2 atau pada jumlah? Y/N");
// if (cekNilai === "Y") {
//     let nilaiCek = prompt("Masukkan angka yg ingin kamu cek kebenarannya.. Exmp 50")
//     let setNilai = prompt("Tentukan nilai yang ingin dicek: PERTAMA, KEDUA, atau JUMLAH");
//     if (setNilai === "PERTAMA") {
//         let nilai1 = prompt("Masukkan nilai pertama: ");
//         if (nilai1 === nilaiCek) {
//             alert("True")
//         } else alert("False (Nilai benarnya adalah " + nilaiCek + ")")
//     } else if (setNilai === "KEDUA") {
//         let nilai2 = prompt("Masukkan nilai kedua: ");
//         if (nilai2 === nilaiCek) {
//             alert("True")
//         } else alert("False (Nilai benarnya adalah " + nilaiCek + ")")
//     } else if (setNilai === "JUMLAH") {
//         let nilaiJumlah = prompt("Masukkan nilai pertama: ");
//         if (nilaiJumlah === nilaiCek) {
//             alert("True")
//         } else alert("False (Nilai benarnya adalah " + nilaiCek + ")")
//     } else {
//         alert("Pilihan tidak valid. Harap masukkan pilihan yang benar.");
//     }
// } else if (cekNilai === "N") {
//     alert("Terima kasih telah menggunakan program ini!");
// }

// let nilaiA = "50"
// console.log(nilaiA)


function cekKebenaran() {
    let nilaiCek1 = document.querySelector("input[placeholder='Masukkan angka pertama']").value;
    let nilaiCek2 = document.querySelector("input[placeholder='Masukkan angka kedua']").value;
    let nilaiJumlah = document.getElementById("Hasil").value;
    if (nilaiCek1 === "50") {
        alert("True")
    } else if (nilaiCek2 === "50") {
        alert("True")
    } else if (nilaiJumlah === "50") {
        alert("True")
    } else alert("False")
}

function hitung() {
    let nilai1 = parseFloat(document.querySelector("input[placeholder='Masukkan angka pertama']").value);
    let nilai2 = parseFloat(document.querySelector("input[placeholder='Masukkan angka kedua']").value);
    let hasil = nilai1 + nilai2;
    document.getElementById("Hasil").value = hasil;
}

