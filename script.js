document.addEventListener('DOMContentLoaded', () => {

    // --- 1. LOGIKA HITUNG MUNDUR MENUJU WAKTU BERBUKA ---
    // --- PENYESUAIAN UNTUK WILAYAH SUMEDANG ---
    // Waktu Maghrib untuk Sumedang sekitar pukul 17:50 WIB.
    const berbukaHour = 17;
    const berbukaMinute = 50;

    function updateCountdown() {
        const now = new Date();
        
        // Buat objek Date untuk waktu berbuka HARI INI
        let berbukaTime = new Date();
        berbukaTime.setHours(berbukaHour, berbukaMinute, 0, 0);

        // Jika waktu sekarang SUDAH melewati waktu berbuka hari ini,
        // atur target hitung mundur ke waktu berbuka BESOK.
        if (now > berbukaTime) {
            berbukaTime.setDate(berbukaTime.getDate() + 1);
        }

        const distance = berbukaTime - now;
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Tampilkan hasil di elemen HTML, pastikan selalu 2 digit
        document.getElementById("hours").innerText = String(hours).padStart(2, '0');
        document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
        document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
    }

    // Jalankan fungsi updateCountdown setiap 1 detik
    setInterval(updateCountdown, 1000);
    // Jalankan sekali saat halaman dimuat agar tidak ada delay
    updateCountdown();


    // --- 2. LOGIKA ANIMASI SCROLL (Intersection Observer) ---
    const observerOptions = {
        root: null, // relatif terhadap viewport
        threshold: 0.1, // 10% elemen terlihat
        rootMargin: '0px 0px -50px 0px' // memicu animasi sedikit lebih awal
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Hentikan pengamatan setelah elemen dianimasi sekali
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Target semua elemen yang akan dianimasi
    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
    elementsToAnimate.forEach(el => observer.observe(el));


    // --- 3. LOGIKA ANIMASI CONFETTI (Kembang Api) ---
    const celebrateBtn = document.getElementById('celebrateBtn');

    function fireConfetti() {
        const count = 200;
        const defaults = {
            origin: { y: 0.7 }
        };

        function fire(particleRatio, opts) {
            confetti(Object.assign({}, defaults, opts, {
                particleCount: Math.floor(count * particleRatio)
            }));
        }

        // Serangkaian ledakan untuk efek yang lebih meriah
        fire(0.25, { spread: 26, startVelocity: 55, origin: { x: 0.2 } });
        fire(0.2, { spread: 60, origin: { x: 0.5 } });
        fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8, origin: { x: 0.8 } });
        fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2, origin: { y: 0.5 } });
    }

    // Tambahkan event listener ke tombol "Rayakan!"
    celebrateBtn.addEventListener('click', fireConfetti);

});