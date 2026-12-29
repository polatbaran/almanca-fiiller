# Almanca Düzensiz Fiiller

Almanca düzensiz fiillerin mastar, Präteritum ve Perfekt biçimlerini yazarak çalışmak için geliştirilmiş, telefon öncelikli bir web uygulaması.

**Uygulama:** https://polatbaran.github.io/almanca-fiiller/

## Genel bakış

Uygulama 201 fiili iki yönde sorar ve toplam 402 kartı karışık sırayla sunar.

| Kartta görünen | Yazılması istenen |
| --- | --- |
| Türkçe anlam | Mastar, 2. hal (Präteritum), 3. hal (Perfekt) |
| Almanca mastar | Türkçe anlam, 2. hal (Präteritum), 3. hal (Perfekt) |

Perfekt biçimi yardımcı fiille birlikte yazılır: `ist gegangen`, `hat gelesen`.

## Özellikler

- **Alan bazında kontrol:** Her cevap ayrı değerlendirilir. Doğru cevap, kullanıcı istemedikçe gösterilmez.
- **Kademeli ipucu:** Her alanın ipucu ayrıdır ve her basışta bir harf daha açılır.
- **Tekrar:** Yanlış yanıtlanan veya cevabına bakılan kart, birkaç kart sonra yeniden sorulur. İlk denemede bilinen kart desteden çıkar.
- **Esnek değerlendirme:** Büyük/küçük harf farkı dikkate alınmaz. Eş anlamlı Türkçe karşılıklar ile eski ve yeni Almanca yazım (`wußte`, `wusste`) kabul edilir.
- **Özel karakterler:** ä, ö, ü ve ß için ekran tuşları bulunur.

## Gizlilik

Uygulama üyelik gerektirmez ve cevapları hiçbir sunucuya göndermez. İlerleme yalnızca kullanıcının tarayıcısında (`localStorage`) saklanır; tarayıcı verileri silindiğinde sıfırlanır.

## Teknik yapı

HTML, CSS ve JavaScript ile yazılmıştır. Harici kütüphane veya derleme adımı yoktur. GitHub Pages üzerinden yayınlanır.

| Dosya | İçerik |
| --- | --- |
| `index.html` | Arayüz ve uygulama mantığı |
| `fiiller.js` | Fiil listesi ve kabul edilen Türkçe karşılıklar |
| `manifest.json` | Ana ekrana ekleme ayarları |
| `ikon.png` | Uygulama simgesi |

### Yerelde çalıştırma

```bash
git clone https://github.com/polatbaran/almanca-fiiller.git
cd almanca-fiiller
python -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresi açılır.

### Fiil ekleme

`fiiller.js` içindeki `FIILLER` listesinde her satır bir fiildir:

```text
mastar|2. hal|3. hal|Türkçe anlamlar
gehen|ging|ist gegangen|gitmek
```

Kabul edilen diğer biçimler `/` ile, Türkçe anlamlar virgülle ayrılır. Kartta her alanın ilk biçimi gösterilir.
