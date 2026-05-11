function login(){

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(
        email == dataPengguna[0].email &&
        password == dataPengguna[0].password
    ){
        alert("Login Berhasil");
        window.location.href = "dashboard.html";
    }else{
        alert("Email atau Password Salah");
    }
}

function bukaModalDaftar(){

    document.getElementById("modalDaftar")
    .style.display = "block";

}

function tutupModalDaftar(){

    document.getElementById("modalDaftar")
    .style.display = "none";

}

function bukaModal(){

    document.getElementById("modalLupa")
    .style.display = "block";

}

function tutupModal(){

    document.getElementById("modalLupa")
    .style.display = "none";

}

let greeting = document.getElementById("greeting");

if(greeting){

    let jam = new Date().getHours();

    if(jam < 12){
        greeting.innerHTML = "Selamat Pagi";
    }else if(jam < 18){
        greeting.innerHTML = "Selamat Siang";
    }else{
        greeting.innerHTML = "Selamat Malam";
    }

}

function toggleLaporan(){

    let menu =
        document.getElementById("menuLaporan");

    if(menu.style.display === "block"){

        menu.style.display = "none";

    }else{

        menu.style.display = "block";

    }

}

function cariTracking(){

    let nomorDO = document.getElementById("nomorDO").value;

    let hasil = document.getElementById("hasilTracking");

    if(dataTracking[nomorDO]){
        let data = dataTracking[nomorDO];

        let perjalananHTML = "";

        data.perjalanan.forEach(function(item){

            perjalananHTML += `
                <li>
                    <b>${item.waktu}</b><br>
                    ${item.keterangan}
                </li>
                <br>
            `;

        });

        hasil.innerHTML = `
            <h3>Data Pengiriman</h3>

            <p><b>Nama:</b> ${dataTracking[nomorDO].nama}</p>

            <p><b>Status:</b> ${dataTracking[nomorDO].status}</p>

            <p><b>Ekspedisi:</b> ${dataTracking[nomorDO].ekspedisi}</p>

            <p><b>Tanggal Kirim:</b> ${dataTracking[nomorDO].tanggalKirim}</p>

            <p><b>Total:</b> ${dataTracking[nomorDO].total}</p>

             <h4>Perjalanan Paket:</h4>

            <ul>
                ${perjalananHTML}
            </ul>
        `;

    }else{

        hasil.innerHTML = `
            <p style="color:red;">
                Nomor DO tidak ditemukan
            </p>
        `;

    }

}

function tampilkanStok(){

    let tabel = document.getElementById("tabelStok");

    if(tabel){

        tabel.innerHTML = "";

        dataBahanAjar.forEach(function(item){

            tabel.innerHTML += `
                <tr>

                    <td>
                        <img src="${item.cover}" width="80">
                    </td>

                    <td>${item.kodeBarang}</td>

                    <td>${item.namaBarang}</td>

                    <td>${item.jenisBarang}</td>

                    <td>${item.edisi}</td>

                    <td>${item.stok}</td>

                </tr>
            `;

        });

    }

}

tampilkanStok();
