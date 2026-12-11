# KRILLION · Unlimited Dive

`krillion.io` arayüzü ve mekaniklerinden esinlenilerek hazırlanmış, **sınırsız oynanabilir**, çevrimdışı çalışabilen derin deniz bilgi (trivia) oyunu.

## Özellikler

- **Piksel Birebir Arayüz:** Chromatic-aberration piksel `KRILLION` logosu, CRT tarama çizgileri, gökyüzü/bulut/dalgalı tekne ufuk çizgisi, derinleştikçe kararan okyanus katmanları, biyolüminesan abisal kanyon duvarları, sağ kenarda canlı `YOU ◄` derinlik cetveli ve sentezlenmiş Web Audio su altı ses efektleri.
- **Geniş Soru ve Cevap Havuzu:** **123 soru** ve **19.575+ küratörlü cevap**, 6 nadirlik seviyesi (`Plankton 10`, `Too Clever 15`, `Schooler 30`, `Rare 60`, `Deep Cut 85`, `One in a Krillion 100`), eş anlamlılar (alias) ve yazım hatası otomatik düzeltme.
- **Oyun Modları & Paketler:**
  - **Classic 7:** Tekrarsız soru havuzuyla sınırsız 7 turluk dalışlar (25 sn).
  - **Endless ∞:** 3 oksijen tüpü ile sonsuz dalış (`One in a Krillion` cevapları +1 tüp kazandırır).
  - **15s Blitz:** 15 saniyelik hızlı tur modu.
  - **Zen Mode:** Süresiz rahat mod.
  - **Archive ⟲:** Gerçek günlük dalış arşivleri (`Dive #149`, `#148`, `#146`, `#137`).
  - **Themed Packs & Türkçe Paket:** 9 temalı İngilizce paket + 14 soruluk özel **Türkçe Paket**.
- **GSAP 3.15.1 Animasyonları (Tamamen Gömülü):** `vendor/gsap.min.js` tek HTML içine gömülüdür (harici CDN gerektirmez). Okyanus dalış kamerası, geçildikçe parlayan tier eşik çizgileri, kabarcık izi, şok dalgası ve parçacık patlamaları, canlı akan `DEPTH`/`SCORE` sayaçları, oyun sonu Bell Curve çizimi, `DIVE LOG` halat animasyonu ve gardırop/modal geçişleri.

## Proje Yapısı

```text
krillion-unlimited/
├── index.html             # Tek dosya, doğrudan açılıp oynanabilir derlenmiş oyun
├── src/
│   └── template.html      # Arayüz, Canvas okyanus motoru ve GSAP animasyon şablonu
├── data/
│   ├── prompts_part1.js   # Arşiv dalışları (#149, #148, #146, #137) + Coğrafya paketi
│   ├── prompts_part2.js   # Hayvanlar, Yiyecek/İçecek ve Popüler Kültür paketleri
│   └── prompts_part3.js   # Bilim, Tarih, Spor, Günlük Yaşam ve Türkçe Paket
├── vendor/
│   └── gsap.min.js        # Yerel GSAP 3.15.1 paketi
├── build.js               # Soru havuzu + GSAP + şablonu index.html içine derler
├── package.json
└── .gitignore
```

## Kullanım

### Doğrudan Oynama
`index.html` dosyası tamamen bağımsızdır; doğrudan tarayıcıda açabilir veya GitHub repo ayarlarından (**Settings → Pages → `main` / root**) tek tıkla GitHub Pages üzerinden yayınlayabilirsiniz.

### Yerel Sunucu ile Önizleme
```bash
npm run preview
# veya: python3 -m http.server 8765 --bind 127.0.0.1
```
Tarayıcıda `http://127.0.0.1:8765/` adresini açın.

### Soru veya Arayüz Düzenledikten Sonra Yeniden Derleme
```bash
npm run build
# veya: node build.js
```
`src/template.html`, `data/prompts_part*.js` ve `vendor/gsap.min.js` dosyalarını birleştirip kök dizindeki `index.html` dosyasını günceller.
