const pair = (tr, en) => ({ tr, en });

export const profile = {
  about: pair(
    'Bilgisayar mühendisliği son sınıf öğrencisiyim. Projelerimde bir ihtiyacı tanımlamaktan arayüz ve arka ucu geliştirmeye, test yazmaya ve sınırlamaları dürüstçe belgelemeye kadar farklı aşamalarda çalıştım: web (Next.js, Django), mobil (Flutter) ve veri odaklı (Python) çözümler. Hedefim ürün yönetimi: bu yüzden her projede önce hedef kullanıcıyı ve problemi, sonra ürün kararlarını ve ödünleşimlerini yazıyorum. Bu teknik ve ürün deneyimini ürün yöneticisi olarak kullanmak istiyorum. Şubat 2027’den itibaren staj fırsatlarına açığım.',
    'I am a final-year computer engineering student. In my projects I have worked across stages, from defining a need to building the interface and back end, writing tests and documenting limitations honestly: web (Next.js, Django), mobile (Flutter) and data-driven (Python) solutions. My goal is product management, so in every project I write down the target user and the problem first, then the product decisions and trade-offs. I want to apply this technical and product experience as a product manager. I am open to internships from February 2027.',
  ),
  education: {
    institution: pair('İstanbul Topkapı Üniversitesi', 'Istanbul Topkapi University'),
    program: pair('Bilgisayar Mühendisliği (İngilizce), Lisans', 'B.Sc. Computer Engineering (English)'),
    period: pair('2022 – Haziran 2027 (beklenen)', '2022 – June 2027 (expected)'),
  },
  experience: [
    {
      title: pair('Satış danışmanı', 'Sales Associate'),
      organization: pair('Penguen Kitabevi', 'Penguen Bookstore'),
      period: pair('Temmuz 2026 – Devam ediyor', 'July 2026 – Present'),
      note: pair(
        'Perakende satış, müşteri talepleri, kasa ve günlük mağaza iş akışlarına destek veriyorum. Mağazada gözlemlediğim bir operasyon ihtiyacı için, elle takibin yerini alan iç kullanıma yönelik bir web sipariş takip aracı tasarlayıp geliştirdim; araç yalnızca iç kullanımda olduğundan herkese açık bir bağlantısı yok. Daha önce 2024 ve 2025 yaz sezonlarında da aynı mağazada çalıştım.',
        'I support retail sales, customer requests, checkout and daily store operations. For an operational need I observed in the store, I designed and built an internal web order-tracking tool to replace manual tracking; it is for internal use only, so it has no public link. I also worked at the same store during the 2024 and 2025 summer seasons.',
      ),
    },
    {
      title: pair('Öğrenci asistanı', 'Student Assistant'),
      organization: pair('İstanbul Topkapı Üniversitesi', 'Istanbul Topkapi University'),
      period: pair('Ocak 2025 – Kasım 2026', 'January 2025 – November 2026'),
      note: pair(
        'Laboratuvar oturumlarında öğretim ekibine, öğrenci iletişimine ve bölümün akademik ve idari süreçlerine destek verdim.',
        'I supported the teaching team during lab sessions, helped coordinate student communication, and assisted with departmental academic and administrative work.',
      ),
    },
    {
      title: pair('Bölüm öğrenci temsilcisi', 'Department Representative'),
      organization: pair('İstanbul Topkapı Üniversitesi', 'Istanbul Topkapi University'),
      period: pair('Ekim 2023 – Devam ediyor', 'October 2023 – Present'),
      note: pair(
        'Öğrencilerin geri bildirimlerini öğretim ekibine iletiyor ve bölüm duyurularının paylaşımına destek oluyorum.',
        'I relay student feedback to the teaching team and help coordinate departmental announcements.',
      ),
    },
    {
      title: pair('Etkinlik ve organizasyon komitesi üyesi', 'Event & Organization Committee Member'),
      organization: pair('HSD Topkapı (Huawei Student Developers)', 'HSD Topkapı (Huawei Student Developers)'),
      period: pair('Ekim 2025 – Ekim 2026', 'October 2025 – October 2026'),
      note: pair(
        'Teknoloji odaklı öğrenci etkinliklerinin düzenlenmesine ve katılımcı koordinasyonuna destek verdim.',
        'I helped organise technology-focused student events and coordinate participants.',
      ),
    },
    {
      title: pair('Etkinlik ve organizasyon komitesi üyesi', 'Event & Organization Committee Member'),
      organization: pair('YAZEK · İstanbul Topkapı Üniversitesi Yapay Zekâ Kulübü', 'YAZEK · Istanbul Topkapi University AI Club'),
      period: pair('Ekim 2025 – Ekim 2026', 'October 2025 – October 2026'),
      note: pair(
        'Yapay zekâ kulübünün etkinliklerinin planlanmasına ve koordinasyonuna katkıda bulundum.',
        'I helped plan and coordinate the university AI club’s activities.',
      ),
    },
    {
      title: pair('Pioneer üyesi', 'Pioneer Member'),
      organization: pair('Developer MultiGroup', 'Developer MultiGroup'),
      period: pair('Ekim 2025 – Nisan 2026', 'October 2025 – April 2026'),
      note: pair(
        'Öğrenci topluluklarıyla iş birliklerini ve ortak etkinlikleri koordine ettim.',
        'I coordinated partnerships and joint activities with student communities.',
      ),
    },
  ],
  skills: [
    {
      label: pair('Web arayüz', 'Web front end'),
      items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Bootstrap'],
      evidence: pair('AfterCare Clinic, TarPets ve Blokza; Bootstrap: HearMeOut', 'AfterCare Clinic, TarPets and Blokza; Bootstrap: HearMeOut'),
    },
    {
      label: pair('Mobil', 'Mobile'),
      items: ['Flutter', 'Dart', 'Provider'],
      evidence: pair('Smart Recipe', 'Smart Recipe'),
    },
    {
      label: pair('Sunucu ve veri tabanı', 'Back end and databases'),
      items: ['Python', 'Django', 'Java', 'Spring Boot', 'PostgreSQL', 'MySQL', 'SQLite', 'Supabase', 'Firebase'],
      evidence: pair(
        'Django: HearMeOut; Java ve Spring Boot: TarPets; Supabase ve PostgreSQL: AfterCare Clinic; SQLite: Smart Recipe, HearMeOut, StajAsistan 2.0; Firebase: Blokza',
        'Django: HearMeOut; Java and Spring Boot: TarPets; Supabase and PostgreSQL: AfterCare Clinic; SQLite: Smart Recipe, HearMeOut, StajAsistan 2.0; Firebase: Blokza',
      ),
    },
    {
      label: pair('Veri ve yapay zekâ', 'Data and AI'),
      items: ['Python', 'RAG', 'BM25', 'NumPy', 'pandas', 'scikit-learn', 'Streamlit'],
      evidence: pair(
        'RAG, BM25, NumPy ve Streamlit: StajAsistan 2.0; pandas, NumPy ve scikit-learn: devam eden bitirme projesi Intelligent Inventory (proje bağımlılıklarında tanımlı; sonuçlar yayınlanmadı)',
        'RAG, BM25, NumPy and Streamlit: StajAsistan 2.0; pandas, NumPy and scikit-learn: the ongoing graduation project Intelligent Inventory (defined in the project’s dependencies; results are not published)',
      ),
    },
    {
      label: pair('Test ve sürüm kontrolü', 'Testing and version control'),
      items: ['Vitest', 'Playwright', 'Flutter test', 'Django test', 'Git'],
      evidence: pair(
        'Vitest ve Playwright: AfterCare Clinic; Flutter testleri: Smart Recipe (97 test); Django testleri: HearMeOut (189 test)',
        'Vitest and Playwright: AfterCare Clinic; Flutter tests: Smart Recipe (97 tests); Django tests: HearMeOut (189 tests)',
      ),
    },
    {
      label: pair('Ürün ve analiz', 'Product and analysis'),
      list: true,
      items: [
        pair('Kullanıcı sorununu gözlemden tanımlama ve hedef kullanıcıyı belirleme (StajAsistan 2.0, bir mağaza iç aracı)', 'Defining a user problem from observation and identifying the target user (StajAsistan 2.0, an internal store tool)'),
        pair('Rol, izin ve kullanıcı akışı tasarımı (HearMeOut, AfterCare Clinic)', 'Designing roles, permissions and user flows (HearMeOut, AfterCare Clinic)'),
        pair('Ürün kararlarını ve ödünleşimleri yazılı hâle getirme (tamamlanmış projelerin tümü)', 'Writing down product decisions and trade-offs (all completed projects)'),
        pair('Doğrulamayı planlama ve sınırlamaları dürüstçe raporlama (StajAsistan 2.0, Smart Recipe, HearMeOut)', 'Planning verification and reporting limitations honestly (StajAsistan 2.0, Smart Recipe, HearMeOut)'),
        pair('Öğrenci geri bildirimini toplayıp iletme (bölüm temsilciliği)', 'Collecting and relaying student feedback (department representative)'),
        pair('Veri odaklı karar desteği: talep tahmini ve stok optimizasyonu (Intelligent Inventory, devam ediyor)', 'Data-informed decision support: demand forecasting and inventory optimisation (Intelligent Inventory, ongoing)'),
      ],
      evidence: pair('Bu yetkinlikler proje, mağaza ve bölüm temsilciliği deneyimimden gelir.', 'These skills come from my project, store and department-representative experience.'),
    },
  ],
  certificates: [
    {
      title: 'Microsoft AI Innovators Internship Program',
      type: pair('Tamamlama sertifikası', 'Certificate of completion'),
      date: pair('Ekim 2026', 'October 2026'),
    },
  ],
};
