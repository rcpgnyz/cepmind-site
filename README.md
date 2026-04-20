# CepMind Landing Page

Bu klasor, `cepmind.com` icin hazirlanan statik tanitim sitesini icerir.

## Dosyalar

- `index.html`: sayfa iskeleti ve urun metinleri
- `styles.css`: tasarim, layout ve responsive duzen
- `script.js`: giris animasyonlari
- `assets/`: ikon ve gorsel dosyalari
- `vercel.json`: Vercel icin temel statik site ayarlari

## Yerelde acmak

```bash
cd "/Users/recepgunyuz/Documents/New project"
python3 -m http.server 8080
```

Tarayicida `http://localhost:8080` adresini acabilirsiniz.

## Vercel ile yayinlama

Bu proje statik sitedir. Ayrica build komutu gerekmez.

Vercel ayarlari:

- Framework Preset: `Other`
- Build Command: bos birak
- Output Directory: bos birak
- Install Command: bos birak

## Domain baglama

Vercel uzerinde proje acildiktan sonra:

1. `Project Settings`
2. `Domains`
3. `cepmind.com` ekle
4. Vercel'in verdigi DNS kayitlarini domain paneline gir

Genelde gereken kayitlardan biri su olur:

- `A` kaydi
- Host: `@`
- Value: `76.76.21.21`

`www` icin de genelde su istenir:

- `CNAME`
- Host: `www`
- Value: `cname.vercel-dns.com`

Not: Kesin DNS degerleri, domaini projeye ekledikten sonra Vercel ekraninda gosterilen degerler olacaktir. Oradaki degerler onceliklidir.
