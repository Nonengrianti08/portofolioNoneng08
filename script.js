// 1. Menampilkan pesan ketika website dibuka
document.addEventListener("DOMContentLoaded", function () {

    console.log("Website Portfolio Noneng Rianti berhasil dibuka!");

    // 2. Menampilkan tahun otomatis di Footer
    const tahun = document.getElementById("tahun");

    if (tahun) {
        tahun.textContent = new Date().getFullYear();
    }

    // 3. Efek klik tombol Lihat Portfolio
    const tombol = document.querySelector("#home .btn");

    if (tombol) {
        tombol.addEventListener("click", function () {
            console.log("Pengunjung melihat portfolio.");
        });
    }

    // 4. Menutup menu navbar setelah link diklik
    const menuLinks = document.querySelectorAll(
        ".navbar-collapse .nav-link"
    );

    const menuNavbar = document.getElementById("menu");

    menuLinks.forEach(function (link) {
        link.addEventListener("click", function () {

            if (
                menuNavbar &&
                menuNavbar.classList.contains("show")
            ) {
                const menu = bootstrap.Collapse.getOrCreateInstance(
                    menuNavbar
                );

                menu.hide();
            }

        });
    });

});