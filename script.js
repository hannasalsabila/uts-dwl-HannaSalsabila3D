function home(){
    document.getElementById('selamat').innerHTML="Selamat Datang, Nama Mahasiswa<br>Kelas SI-3D";
}

function mahasiswa () {
    document.getElementById('selamat').innerHTML="Selamat Datang, Hanna Salsabila";
}

function kelas() {
    document.getElementById('selamat').innerHTML="Selamat Datang,Kelas SI-3D";
}

function signout(){
    document.getElementById('selamat').innerHTML="Selamat Datang, Hanna Salsabila<br>Kelas SI-3D";
}

document.getElementById("home-reload").addEventListener("click", function () {
  location.reload();
});

document.getElementById("exit-reload").addEventListener("click", function () {
  location.reload();
});