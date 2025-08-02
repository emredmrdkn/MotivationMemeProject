// Tüm HTML sayfası yüklendikten sonra bu kod çalışır.
document.addEventListener('DOMContentLoaded', () => {
    // Gerekli HTML elementlerini seçip değişkenlere atıyoruz.
    const poster = document.getElementById('poster');
    const image = document.querySelector('.motivation-img');
    const title = document.querySelector('#poster h1');
    const paragraph = document.querySelector('#poster p');
    const button = document.getElementById('generator-btn');

    // Farklı motivasyon sözleri ve resimler içeren bir veri listesi (array).
    const motivationalData = [
        {
            image: './assets/images/daenerys.jpeg',
            title: 'O Bakış',
            text: 'Kodundaki hatayı ilk denemede düzelttiğinde.'
        },
        {
            image: './assets/images/goal.png',
            title: 'Azim',
            text: 'Günlerdir takılıp kaldığın o konuyu nihayet anladığında.'
        },
        {
            image: './assets/images/daenerys.jpeg',
            title: 'Sarsılmaz Güven',
            text: 'Cuma akşamı kodu canlıya aldığında.'
        },
        {
            image: './assets/images/goal.png',
            title: 'Zafer Turu',
            text: 'Bir projeyi bitirdikten sonra 50 sekmeyi kapattığında.'
        },
        {
            image: './assets/images/daenerys.jpeg',
            title: 'O Özel An',
            text: 'Süpermarkette mükemmel avokadoyu bulduğunda.'
        }
    ];

    // Yeni bir motivasyon sözü üreten fonksiyon.
    function generateNewMotivation() {
        // Aynı meme'in art arda iki kez gösterilmesini engeller.
        let randomIndex;
        let newSrc = image.src.split('/').pop(); // Mevcut resim adını al.
        let currentText = paragraph.textContent;

        do {
            randomIndex = Math.floor(Math.random() * motivationalData.length);
        } while (motivationalData[randomIndex].image.includes(newSrc) && motivationalData[randomIndex].text === currentText);

        const newData = motivationalData[randomIndex];

        // Daha yumuşak bir geçiş için solma efekti ekler.
        poster.style.opacity = 0;

        // 300 milisaniye sonra içeriği güncelleyip posteri tekrar görünür yapar.
        setTimeout(() => {
            image.src = newData.image;
            title.textContent = newData.title;
            paragraph.textContent = newData.text;
            poster.style.opacity = 1;
        }, 300);
    }

    // Butona tıklandığında 'generateNewMotivation' fonksiyonunu çalıştırır.
    button.addEventListener('click', generateNewMotivation);
});
