const pair = (tr, en) => ({ tr, en });

export const profile = {
  about: pair(
    'Derslerimin yanında öğrenci asistanı olarak laboratuvar oturumlarında öğretim ekibine destek verdim; bölüm ve fakülte temsilcisi olarak da öğrencilerin görüşlerini öğretim ekibine ilettim. Perakende sektöründe çalışırken de müşterilerin neye ihtiyaç duyduğunu yakından görme fırsatı buldum. Bir problemi anlayıp ona uygun ürünü tasarlamak en çok keyif aldığım kısım; bu yüzden ürün yönetimi alanında ilerlemek istiyorum.',
    'Alongside my studies, I supported the teaching team in lab sessions as a student assistant and passed students’ views on to the faculty as a department and faculty representative. Working in retail has also given me a close look at what customers actually need. Understanding a problem and shaping the right product for it is the part I enjoy most, which is why I want to grow into product management.',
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
