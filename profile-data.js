const pair = (tr, en) => ({ tr, en });

export const profile = {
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
