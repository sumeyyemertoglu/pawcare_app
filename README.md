# 🐾 PawCare - Evcil Hayvan Bakım & Rezervasyon Mobil Uygulaması

PawCare, evcil hayvan sahipleri ile profesyonel pet otelleri, kreşler, evde bakım uzmanları ve veterinerleri bir araya getiren, modern tasarımlı bir mobil prototiptir. Bu proje, kullanıcı dostu arayüz elementleri ile yapay zeka destekli kod mimarisini harmanlayan bir final teslim çalışmasıdır.

---

## 📋 5.1. Proje Özeti
* **Uygulamanın Amacı:** Evcil hayvan sahiplerinin seyahat, yoğun iş günleri veya acil durumlarda güvenilir bakıcı, kreş ve otel bulma sürecini dijitalleştirmek; randevu ve rezervasyon akışlarını tek bir platformdan yönetmek.
* **Hedef Kullanıcı Kitlesi:** Kedi ve köpek sahipleri, çalışan evcil hayvan ebeveynleri, profesyonel pet otelleri, bağımsız evcil hayvan bakıcıları ve veteriner klinikleri.
* **Çözmek İstediği Problem:** Güvenilir bakıcı bulmadaki zorluklar, şeffaf olmayan fiyatlandırmalar, rezervasyon süreçlerindeki iletişim kopuklukları ve karmaşık takvim yönetimi problemleri.

---

## 🤖 5.2. Kullanılan AI Araçları
Bu projenin tasarım, kodlama ve test aşamalarında uçtan uca modern yapay zeka araçlarından yararlanılmıştır:
* **UI/UX Görsel Tasarımı:** Stitch AI (Tüm ekran tasarımları, arayüz yerleşimleri ve renk paleti Stitch AI üzerinde geliştirilmiştir).
* **Kod Üretimi & Entegrasyon:** Cursor AI (Claude 3.5 Sonnet & Expo Agent modelleri aktif olarak kullanılmıştır).
* **Prototipleme Altyapısı:** React Native & Expo Router Framework (Dosya tabanlı yönlendirme mimarisi).

---

## 📚 5.3. Prompt Kütüphanesi

### 🎨 A. UI Üretim Promptları (Stitch AI)
> *"PawCare app UI design, premium pet hotel and daily care service mobile app, cohesive warm coffee and cream brown color palette, modern card designs, clean typography, minimalist vector pet icons, high fidelity, iOS and Android responsive interface layouts."*

### 💻 B. Kod Üretim Promptları (Cursor AI)
1. **Altyapı Kurulumu:** *"Bu proje benim üniversite bitirme final projemdir. Hocamın uygulamayı telefonundaki 'Expo Go' uygulamasında sıfır hata ile çalıştırabilmesi şarttır. Projeyi React Native + Expo (TypeScript & Expo Router) kullanarak sıfırdan kurmalıyım.assets/images/ altında ekran tasarımlarım var."*
2. **Arayüz Entegrasyonu:** *"Sol taraftaki assets/images/ klasörünün içinde bulunan giris_ekrani.png görselini tamamen referans almanı istiyorum. Stitch tasarımdaki kahve tonlarını, giriş yap/kayıt ol alanlarını, logo yerleşimini ve buton stillerini React Native StyleSheet kullanarak birebir koda dök."*
3. **Validasyon ve Akış:** *"Rezervasyon onay ekranına validasyon ekleyelim. Tarih ve saat seçilmeden onaylanmayı engellesin ve kullanıcıya görsel uyarılar versin. Kalan tüm servis ekranlarını (kresler, oteller, ilanlar, mesajlar) aynı standartta bağla."*

### 📊 C. Veri Üretim Promptları
> *"React Native bileşenlerinde (FlatList, ScrollView) listelenmek üzere; mock veri formatında (id, name, rating, price, location, avatar) içeren gerçekçi İstanbul içi evcil hayvan bakıcısı ve pet oteli veri seti üret."*

---

## ⚙️ 5.4. Kurulum ve Çalıştırma (Hoca Test Kılavuzu)

Uygulama, **Expo Go** altyapısı sayesinde bilgisayarınıza Android SDK veya Xcode gibi ağır geliştirme ortamları kurmanıza gerek kalmadan saniyeler içinde çalıştırılabilir.

### 🛠️ Bilgisayarınızda Çalıştırma Adımları:
1. Proje klasörünü bilgisayarınıza indirin ve terminalde projenin içine girin.
2. Gerekli tüm paketleri yüklemek için şu komutu çalıştırın:
   ```bash
   npm install
   # Kurulum adımlarının devamı:
   # Sunucuyu başlattıktan sonra terminaldeki QR kodu telefonunuza okutun.
   ```
