// Mentukan nilai berdasarkan input pengguna

let nilai = prompt("Masukkan nilai: ");


if (nilai >= 100) {
    alert("Nilai Anda: A (Lulus dengan predikat sempurna)");
} else if (nilai >= 90) {
    alert("Nilai Anda: A- (Lulus dengan predikat sangat baik)");
} else if (nilai >= 80) {
    alert("Nilai Anda: B (Lulus dengan predikat baik)");
} else if (nilai >= 70) {
    alert("Nilai Anda: C (Lulus dengan predikat cukup)");
} else if (nilai >= 60) {
    alert("Nilai Anda: D (Lulus dengan predikat kurang)");
} else {
    alert("Nilai Anda: E (Tidak lulus)");
}
