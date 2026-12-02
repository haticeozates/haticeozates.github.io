const pair = (tr, en) => ({ tr, en });

export const profile = {
  about: pair(
    'Bilgisayar mühendisliği son sınıf öğrencisiyim. Projelerimde web (Next.js, Django), mobil (Flutter) ve veri odaklı (Python) çözümler geliştirdim. Her projede önce hedef kullanıcıyı ve problemi tanımlıyor, ardından arayüzü, arka ucu ve testleri kuruyorum; tasarım kararlarını ve sınırlamaları açıkça yazmaya özen gösteriyorum.',
    'I am a final-year computer engineering student. In my projects I have built web (Next.js, Django), mobile (Flutter) and data-driven (Python) solutions. In each one I start by defining the target user and the problem, then build the interface, back end and tests, and I take care to write down design decisions and limitations clearly.',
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
