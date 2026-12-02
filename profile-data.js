const pair = (tr, en) => ({ tr, en });

export const profile = {
  about: pair(
    'Bilgisayar mühendisliği son sınıf öğrencisiyim. Projelerimde bir ihtiyacı tanımlamaktan arayüz ve arka ucu geliştirmeye, test yazmaya ve sınırlamaları dürüstçe belgelemeye kadar farklı aşamalarda çalıştım: web (Next.js, Django), mobil (Flutter) ve veri odaklı (Python) çözümler. Hedefim ürün yönetimi: bu yüzden her projede önce hedef kullanıcıyı ve problemi, sonra ürün kararlarını ve ödünleşimlerini yazıyorum. Bu teknik ve ürün deneyimini ürün yöneticisi olarak kullanmak istiyorum.',
    'I am a final-year computer engineering student. In my projects I have worked across stages, from defining a need to building the interface and back end, writing tests and documenting limitations honestly: web (Next.js, Django), mobile (Flutter) and data-driven (Python) solutions. My goal is product management, so in every project I write down the target user and the problem first, then the product decisions and trade-offs. I want to apply this technical and product experience as a product manager.',
  ),
  education: {
    institution: pair('İstanbul Topkapı Üniversitesi', 'Istanbul Topkapi University'),
    program: pair('Bilgisayar Mühendisliği (İngilizce), Lisans', 'B.Sc. Computer Engineering (English)'),
    period: pair('2022 – Haziran 2027 (beklenen)', '2022 – June 2027 (expected)'),
  },
  certificates: [
    {
      title: 'Microsoft AI Innovators Internship Program',
      type: pair('Tamamlama sertifikası', 'Certificate of completion'),
      date: pair('Ekim 2026', 'October 2026'),
    },
  ],
};
