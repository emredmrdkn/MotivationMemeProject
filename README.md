# Motivasyonel Meme Üretici

Her butona tıkladığınızda yeni bir motivasyonel (ve bazen komik) meme gösteren basit, interaktif bir web uygulaması. Bu proje, DOM manipülasyonu ve modern CSS odaklı olarak, sade HTML, CSS ve JavaScript ile oluşturulmuştur.

![Proje Ekran Görüntüsü](https://via.placeholder.com/800x400.png?text=Motivasyonel+Meme+Üretici+Ekran+Görüntüsü)
*(Projenin canlı bir ekran görüntüsü buraya eklenecektir.)*

---

## 🚀 Özellikler

- **Dinamik İçerik:** Tek bir tıklama ile önceden tanımlanmış bir set içerisinden yeni bir motivasyonel meme üretir.
- **İnteraktif Arayüz:** Kullanımı kolay, temiz ve modern bir arayüz.
- **Yumuşak Geçişler:** İçerik değiştiğinde CSS geçişleri pürüzsüz bir solma efekti sağlar.
- **Duyarlı Tasarım:** Sayfa düzeni ortalanmıştır ve farklı ekran boyutlarında makul bir şekilde ölçeklenir.
- **Framework Yok:** Temel web geliştirme kavramlarını göstermek için vanilla JavaScript, HTML5 ve CSS3 ile oluşturulmuştur.

---

## 🛠️ Kullanılan Teknolojiler

- **HTML5:** Web sayfasının temel yapısı ve içeriği için.
- **CSS3:** Stil, düzen (Flexbox) ve animasyonlar/geçişler için.
- **JavaScript (ES6+):** DOM manipülasyonu ve interaktif işlevsellik için.
- **Google Fonts:** Özel tipografi için (`Libre Baskerville`).

---

## ⚙️ Kurulum ve Kullanım

Bu projeyi yerel olarak çalıştırmak için aşağıdaki adımları izleyin:

1.  **Depoyu klonlayın (GitHub'a yüklendikten sonra):
    ```bash
    git clone https://github.com/KullaniciAdiniz/depo-adi.git
    ```
2.  **Proje dizinine gidin:**
    ```bash
    cd motivational-meme-project
    ```
3.  **Yerel bir sunucu çalıştırın:**
    Bu statik bir web sitesi olduğu için karmaşık araçlara ihtiyacınız yok. Python'un dahili HTTP sunucusu harika bir seçenektir.

    Eğer Python 3 kurulu ise:
    ```bash
    python3 -m http.server
    ```

4.  **Tarayıcınızda açın:**
    Web tarayıcınızı açın ve `http://localhost:8000` adresine gidin.

---

## 📂 Dosya Yapısı

Proje basit ve anlaşılır bir dosya yapısına sahiptir:

```
.
├── assets/
│   └── images/
│       ├── daenerys.jpeg
│       └── goal.png
├── .gitignore
├── index.html
├── README.md
├── script.js
└── style.css
```

-   `index.html`: Sayfanın yapısını içeren ana HTML dosyası.
-   `style.css`: Tüm görsel kuralları ve düzeni içeren stil dosyası.
-   `script.js`: Yeni meme üretme mantığını yöneten JavaScript dosyası.
-   `assets/images/`: Memelerde kullanılan görselleri içeren klasör.
-   `.gitignore`: Git'in hangi dosyaları ve klasörleri görmezden gelmesi gerektiğini belirtir.

---
