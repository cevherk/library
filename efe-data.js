/**
 * Efe'nin Dijital Kitaplığı — Çocuk Modu Verisi
 *
 * Yeni kitap eklemek için aşağıdaki listeye bir obje ekleyin:
 *
 *   title      Kitap adı (büyük/küçük harf fark etmez)
 *   author     Yazar / çizer
 *   pages      Sayfa sayısı
 *   publisher  Yayınevi
 *   ageGroup   Yaş grubu (opsiyonel, örn. "0-3", "3-6", "6+")
 *   efeRead    Okunma tarihi ("22.12.2026"), sadece yıl ("2026"),
 *              tarihsiz okunduysa "Okundu", henüz okunmadıysa ""
 *   readBy     Kiminle okundu (opsiyonel, örn. "İbrahim", "Esra", "Birlikte")
 *   favorite   Efe'nin favori kitabıysa true, değilse false
 *   notes      Küçük hatıralar veya notlar
 */
const efeLibraryData = [
    {
        "title": "PIG THE MONSTER",
        "author": "AARON BLABEY",
        "pages": "28",
        "publisher": "Scholastic",
        "ageGroup": "0-3",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": "Avustralya'dan hatıra"
    },
    {
        "title": "ANTONİO GİBİ BİRİ",
        "author": "SUSANNA MATTİANGELİ - MARİACHİARA Dİ GİORGİO",
        "pages": "32",
        "publisher": "",
        "ageGroup": "3-6",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": "Resimli çocuk kitabı"
    },
    {
        "title": "MÜHENDİS MERT",
        "author": "YASEMİN ŞAHİN",
        "pages": "44",
        "publisher": "",
        "ageGroup": "3-6",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": ""
    },
    {
        "title": "SU ALTI - YER ALTI",
        "author": "ALEKSANDRA & DANİEL MİZİELİNSKİ",
        "pages": "112",
        "publisher": "",
        "ageGroup": "6+",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": "Büyük boy resimli keşif kitabı"
    },
    {
        "title": "ATLAS",
        "author": "ALEKSANDRA & DANİEL MİZİELİNSKİ",
        "pages": "108",
        "publisher": "",
        "ageGroup": "6+",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": "Dünya haritaları ve kültürler"
    },
    {
        "title": "Hayvanlar - İlk Kitaplığım",
        "author": "Güzide Soyak",
        "pages": "16",
        "publisher": "Türkiye İş Bankası Kültür Yayınları",
        "ageGroup": "0-3",
        "efeRead": "23.12.2026",
        "readBy": "Esra",
        "favorite": true,
        "notes": "Resimleyen: Pervin Özcan"
    },
    {
        "title": "Türk Dünyası Kültür Atlası",
        "author": "Ahmet Yeşiltepe",
        "pages": "64",
        "publisher": "ÖTÜKEN ÇOCUK YAYINLARI",
        "ageGroup": "6+",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": "Bu atlasla çocuklar; Türk Dünyası’na dair pek çok ayrıntıyı okuyup öğrenecek, merak ettiklerini araştıracak. Yetişkinler ise sahip olduğumuz kültür mirasıyla bir kez daha gurur duyacak."
    },
    {
        "title": "Ce-eee - Sevgi",
        "author": "Camilla Reid, Lnsela Parrhenius",
        "pages": "10",
        "publisher": "BÜYÜLÜ FENER",
        "ageGroup": "1-3",
        "efeRead": "23.12.2026",
        "readBy": "Esra",
        "favorite": false,
        "notes": ""
    },
    {
        "title": "Benim Kedim - İlk Sesli Kitabım",
        "author": "Marion Billet",
        "pages": "12",
        "publisher": "Türkiye İş Bankası Kültür Yayınları",
        "ageGroup": "0-6",
        "efeRead": "23.12.2026",
        "readBy": "Esra",
        "favorite": false,
        "notes": "Çevirmen: Esra Kökkılıç"
    },
    {
        "title": "Kaplancığın Rüyası",
        "author": "Elsa Klever",
        "pages": "24",
        "publisher": "TÜRKİYE İŞ BANKASI KÜLTÜR YAYINLARI",
        "ageGroup": "3-5",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": "Orijinal Adı: Wenn Kleine Tiger Traumen"
    },
    {
        "title": "Çağlar’ın Tuvalet Eğitimi",
        "author": "Christian Tielmann",
        "pages": "24",
        "publisher": "TÜRKİYE İŞ BANKASI KÜLTÜR YAYINLARI",
        "ageGroup": "3-5",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": "Çevirmen : Ayşe Kul , Resimleyen : Sabine Kraushaar"
    },
    {
        "title": "Dünyanın En Tembel Atı: Rüzgar",
        "author": "Phil Allcock",
        "pages": "32",
        "publisher": "İNDİGO ÇOCUK",
        "ageGroup": "0-5",
        "efeRead": "23.12.2026",
        "readBy": "Esra",
        "favorite": false,
        "notes": "Koşmayı sevmeyen tembel at Rüzgar'ın eğlenceli hikâyesi üzerinden çaba göstermenin ve hataları fark etmenin önemini anlatan resimli kitap."
    },
    {
        "title": "Altın Yıldız Yarışması",
        "author": "Alice Hemming",
        "pages": "32",
        "publisher": "İNDİGO ÇOCUK",
        "ageGroup": "4-7",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": "Resimleyen : Kimberley Scott"
    },
    {
        "title": "Taş Devri Modası",
        "author": "Rebecca Lisle",
        "pages": "48",
        "publisher": "İNDİGO ÇOCUK",
        "ageGroup": "6-8",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": ""
    },
    {
        "title": "Taş Devri Oyunları",
        "author": "Rebecca Lisle",
        "pages": "48",
        "publisher": "İNDİGO ÇOCUK",
        "ageGroup": "6-8",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": ""
    },
    {
        "title": "Siyah Beyazlılar Kulübü",
        "author": "Alice Hemming",
        "pages": "32",
        "publisher": "İNDİGO ÇOCUK",
        "ageGroup": "4-7",
        "efeRead": "28.12.2026",
        "readBy": "Esra",
        "favorite": false,
        "notes": "Resimleyen : Kimberley Scott"
    },
    {
        "title": "Safari Park’ta Dev Pancar Çılgınlığı",
        "author": "Cath Jones",
        "pages": "48",
        "publisher": "İNDİGO ÇOCUK",
        "ageGroup": "6-8",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": "Eğlenceli Öykü serisi"
    },
    {
        "title": "Hokus Pokus Diplodokus - Dünyanın İlk Sihirbazı",
        "author": "Steve Howson",
        "pages": "32",
        "publisher": "İNDİGO ÇOCUK",
        "ageGroup": "3-6",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": ""
    },
    {
        "title": "Annem Bir Melek",
        "author": "Carl Norac",
        "pages": "24",
        "publisher": "TÜRKİYE İŞ BANKASI KÜLTÜR YAYINLARI",
        "ageGroup": "3-6",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": "İlk Okuma Kitaplarım serisi"
    },
    {
        "title": "Mırmır’ın Sihirli Bıyıkları",
        "author": "",
        "pages": "32",
        "publisher": "İNDİGO ÇOCUK",
        "ageGroup": "3-6",
        "efeRead": "1.1.2027",
        "readBy": "Esra",
        "favorite": false,
        "notes": ""
    },
    {
        "title": "Yeni Arkadaş",
        "author": "Ronda Armitage",
        "pages": "32",
        "publisher": "TÜRKİYE İŞ BANKASI KÜLTÜR YAYINLARI",
        "ageGroup": "3-6",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": "İlk Okuma Kitaplarım - Deniz Hikayeleri serisi, Resimleyen : David Armitage"
    },
    {
        "title": "Kahraman Sensin – Masal Diyarı",
        "author": "Lilly Murray",
        "pages": "32",
        "publisher": "İNDİGO ÇOCUK",
        "ageGroup": "4-7",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": ""
    },
    {
        "title": "Yeni Kütüphaneci",
        "author": "Alex Willmore, Alison Donald",
        "pages": "32",
        "publisher": "İndigo Kitap",
        "ageGroup": "3-6",
        "efeRead": "",
        "readBy": "",
        "favorite": false,
        "notes": "Pedagog Onaylı"
    }
];
