# Lorenzini NeuroLog

**EEG araştırma çalışma alanı:** katılımcı kaydı, randevu planlama, kayıt seansları ve tarayıcıda çalışan sinyal analizi tek bir uygulamada.

🔗 **Canlı uygulama:** https://lorenzi.netlify.app

![Ana sayfa](docs/ekran-ana-sayfa.png)

> Adını, köpekbalıklarının en zayıf elektrik alanlarını bile algılamasını sağlayan *Lorenzini ampullerinden* alır.
> EEG de beynin mikrovolt düzeyindeki sinyallerini dinler.

## Proje açıklaması

EEG çalışmalarında katılımcı listeleri, onam formları, kayıt randevuları ve seans notları çoğu zaman farklı tablolarda tutulur.
Lorenzini NeuroLog bu iş akışını tek ekranda toplar: **katılımcıyı kaydet → randevu ver → kaydı yap ve not al → sinyali analiz et.**

| Modül | Ne yapar |
|---|---|
| **Home** | Özet sayılar, sıradaki randevular, modüllere geçiş |
| **Participants** | Takma kod, yaş grubu, çalışma grubu ve onam durumuyla katılımcı kaydı (ekle, düzenle, sil, ara) |
| **Schedule** | 7 günlük görünüm, yaklaşan kayıtlar, tarihi geçmiş planlar, seans öncesi kontrol listesi |
| **Sessions** | Her EEG kaydı için katılımcı, tarih-saat, cihaz, görev, kanal, süre, durum ve notlar (ekle, düzenle, sil) |
| **Signal analysis** | Küçük bir sinir ağı (16-64-32-4) EEG ölçümünü dört sınıfa ayırır; sonuç notla kaydedilir |
| **Devices** | ABD FDA açık API'sinden (openFDA) nöroloji cihaz türleri; arama, filtre ve forma aktarma |

![Sinyal analizi](docs/ekran-sinyal-analizi.png)

## Kullanılan teknolojiler

- **React 19** + **Vite 7** (JavaScript, JSX)
- **Saf CSS** (açık tema, mobil uyumlu)
- **LocalStorage** ile veri saklama (sunucu yok)
- **openFDA Device Classification API** (cihaz kataloğu)
- **Python, scikit-learn** (sinir ağının eğitimi; ağırlıklar `src/model/mlp.json` içinde)
- **GitHub** (sürüm kontrolü) ve **Netlify** (yayın)

## Kurulum

```bash
git clone https://github.com/BelkisBayram/lorenzini-neurolog.git
cd lorenzini-neurolog
npm install
npm run dev        # http://localhost:5173
npm run build      # üretim derlemesi (dist/)
```

Netlify ayarları `netlify.toml` içindedir: build komutu `npm run build`, yayın klasörü `dist`.

## Yapay zekânın kullanıldığı aşamalar

Geliştirme sürecinde yapay zekâ asistanı olarak **Claude** kullandım. Ürün fikri, modüller, veri modeli ve tüm kararlar bana aittir;
yapay zekâyı bir ekip arkadaşı gibi aşağıdaki işlerde kullandım:

| Aşama | Yapay zekâ nasıl kullanıldı? |
|---|---|
| **Planlama** | Ekranlar (katılımcı, randevu, seans, analiz) ve veri modeli (katılımcı, seans, analiz alanları) birlikte tartışıldı; LocalStorage ile sunucusuz yapı kararlaştırıldı. |
| **Bileşen üretimi** | React bileşenlerinin ilk taslakları (form, liste, takvim şeridi) istemlerle üretildi, sonra ihtiyaca göre düzenlendi. |
| **Model entegrasyonu** | Python'da eğitilen sinir ağının ağırlıklarını JSON'a aktarma ve tarayıcıda ileri yayılım (`src/lib/mlp.js`) yazımında yardım alındı; sonuçların Python ile aynı olduğu doğrulandı. |
| **Hata ayıklama** | Form sıfırlama, sekme geçişleri ve veri kalıcılığı hataları yapay zekâ ile birlikte bulunup düzeltildi. |
| **Stil** | Açık tema, renk paleti ve mobil uyum için CSS önerileri alındı. |
| **Test** | Otomatik tarayıcı testi senaryoları (ekle, düzenle, sil, sayfa yenileme) yazıldı. |
| **Dokümantasyon** | Bu README'nin taslağı yapay zekâ ile hazırlanıp düzenlendi. |

Örnek istemler:
- *"React ile katılımcı kaydı için form yaz: kod, yaş grubu, çalışma grubu, onam durumu; isim tutulmasın, kod 2-12 karakter olsun."*
- *"Planlanan seansları tarihe göre grupla, üstte 7 günlük bir şerit göster, tarihi geçmiş olanları ayrı kutuda uyar."*
- *"scikit-learn MLP ağırlıklarını JSON'a aktar ve aynı tahmini JavaScript'te yapan bir fonksiyon yaz."*

Üretilen kodu kendim okudum, çalıştırdım ve test ettim.

## Gizlilik

- Katılımcılar için isim veya iletişim bilgisi tutulmaz; yalnızca takma kodlar.
- Tüm veriler tarayıcıda kalır, hiçbir sunucuya gönderilmez.

## Sinyal modeli ve veri

Model, açık **BEED** veri setiyle eğitildi (UCI Machine Learning Repository, CC BY 4.0, https://doi.org/10.24432/C5K33B).
Rastgele bölmede yaklaşık %96, eğitimden uzak test bölümlerinde yaklaşık %79 doğruluk. Veri setinde hasta kimliği olmadığı için sonuçlar hasta bazlı değildir.

Eğitim not defterleri `notebooks/` klasöründe, Colab'da açmak için:
- [Hafta 1 – Python ile nöbet benzeri aktivite tahmini](https://colab.research.google.com/github/BelkisBayram/lorenzini-neurolog/blob/main/notebooks/Hafta1_Proje.ipynb)
- [Hafta 2 – Dört sınıflı makine öğrenmesi](https://colab.research.google.com/github/BelkisBayram/lorenzini-neurolog/blob/main/notebooks/Hafta2_Proje.ipynb)

## Uyarı

Araştırma ve eğitim prototipidir. **Tıbbi cihaz değildir**; teşhis veya tedavi için kullanılmaz.

---

Geliştiren: **Belkıs Bayram** · 2026
