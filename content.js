const pair = (tr, en) => ({ tr, en });
const shot = (file, tr, en) => ({ src: `media/${file}.webp`, caption: pair(tr, en) });

export const copy = {
  done: pair('Tamamlandı', 'Complete'),
  ongoing: pair('Geliştirme aşamasında', 'In development'),
  detail: pair('Projeyi incele', 'View project'),
  features: pair('Çözüm', 'Solution'),
  purpose: pair('Problem ve hedef kullanıcı', 'Problem and target user'),
  technology: pair('Teknolojiler', 'Technologies'),
  original: pair('Orijinal boyut', 'Original size'),
  fit: pair('Ekrana sığdır', 'Fit to screen'),
  video: pair('Video', 'Video'),
};

// Page title and descriptions follow the selected language.
export const meta = {
  title: pair('Hatice Özateş · Bilgisayar mühendisliği ve ürün portföyü', 'Hatice Özateş · Computer engineering and product portfolio'),
  description: pair(
    'Hatice Özateş · Son sınıf bilgisayar mühendisliği öğrencisi. Web, mobil ve veri odaklı projeler; hedef: ürün yönetimi. Şubat 2027’den itibaren staj fırsatlarına açık.',
    'Hatice Özateş · Final-year computer engineering student. Web, mobile and data-driven projects; goal: product management. Open to internships from February 2027.',
  ),
};

export const projects = [
  {
    id: 'aftercare',
    coverCompanion: 4,
    title: 'AfterCare Clinic',
    category: pair('Klinik takip yazılımı', 'Clinical follow-up software'),
    completed: true,
    summary: pair('Klinik ekipleri için randevu ve bakım planlarını, danışanlar için günlük görevleri tek üründe bir araya getiriyor.', 'Brings appointment scheduling, care plans and daily patient tasks together in one product.'),
    purpose: pair('Randevu, bakım talimatları, danışanın günlük görevleri ve kliniğin inceleme kuyruğu çoğu zaman ayrı araçlarda kalıyor. Hedef kullanıcılar kliniğin ekibi (sahip, yönetici, personel) ve işlem sonrası takip planını izleyen danışanlar. AfterCare bu adımları tek bir bakım planı çevresinde birleştirmeyi hedefliyor. Demo kurgusal klinik ve danışan verileri kullanıyor; tıbbi karar ekipte kalır, ürün idari takibi yapar ve kararları kaydeder.', 'Appointments, care instructions, a patient’s daily tasks and the clinic’s review queue often live in separate tools. The target users are the clinic team (owner, admin, staff) and patients following a post-procedure plan. AfterCare aims to bring these steps together around one care plan. The demo uses fictional clinic and patient data; clinical judgment stays with the care team, and the product handles administrative follow-up and records decisions.'),
    featuresLabel: pair('Çözüm', 'Solution'),
    features: [
      pair('Bakım şablonları ve danışana özel planlar; plan, yayınlanmış şablon sürümünün anlık görüntüsünü alır', 'Care templates and patient-specific plans; a plan snapshots the published template version'),
      pair('Klinik randevu takvimi, mobil ajanda ve uygulama içi bildirimler', 'Clinic appointment calendar, mobile agenda and in-app notifications'),
      pair('Süreli bağlantıyla açılan danışan portalı: günlük görevler, check-in, istenen fotoğraf yükleme ve onay kararları', 'Patient portal opened by a revocable link: daily tasks, check-ins, requested photo uploads and consent decisions'),
      pair('Rol kapsamlı ekip erişimi ve operasyon analitiği (tarih ve durum filtreleri, toplu CSV)', 'Role-scoped staff access and operational analytics (date and status filters, aggregate CSV)'),
    ],
    context: [
      {
        title: pair('Benim rolüm', 'My role'),
        text: pair('Ürünün kaynak kodu GitHub hesabımda herkese açık; portföy sürümü ve canlı demo kurgusal verilerle çalışır.', 'The source code is public in my GitHub account; the portfolio release and the live demo run on fictional data.'),
      },
      {
        title: pair('Ürün kararları ve ödünleşimler', 'Product decisions and trade-offs'),
        items: [
          pair('Danışan hesap açmaz: kliniğin verdiği, iptal edilebilir bir bağlantı kısa ömürlü bir oturuma dönüşür. Bağlantı belirteçleri yalnızca özet (hash) olarak saklanır; ödünleşim: bağlantı kaybolursa klinik yenisini vermelidir', 'Patients do not create accounts: a revocable link issued by the clinic is exchanged for a short-lived session. Link tokens are stored only as hashes; trade-off: if a link is lost, the clinic has to issue a new one'),
          pair('Veri yalıtımı yalnızca arayüzde değil veri tabanında: kiracı kapsamlı ilişkiler ve satır düzeyi güvenlik (RLS)', 'Data isolation lives in the database, not only in the interface: tenant-scoped relations and row-level security (RLS)'),
          pair('Plan, şablonun yayınlanmış sürümünü kopyalar; şablon sonradan değişse de mevcut planlar değişmez', 'A plan copies the published template version, so later template changes do not alter existing plans'),
          pair('Tıbbi yargı ekipte kalır; ürün idari takip yapar ve kararları kaydeder', 'Clinical judgment stays with the care team; the product does administrative follow-up and records decisions'),
        ],
      },
      {
        title: pair('Doğrulama ve sonuçlar', 'Verification and results'),
        items: [
          pair('Depoda Vitest ile birim ve entegrasyon testleri, Playwright ile uçtan uca testler (Firefox dahil çapraz tarayıcı yapılandırması) ve satır düzeyi güvenlik için SQL testleri bulunur', 'The repository holds Vitest unit and integration tests, Playwright end-to-end tests (including a cross-browser Firefox configuration) and SQL tests for row-level security'),
          pair('Test sonuç sayısı bu sayfada belirtilmez', 'No test pass count is stated on this page'),
          pair('Canlı demo kurgusal verilerle çalışır', 'The live demo runs on fictional data'),
        ],
      },
      {
        title: pair('Teknolojiler', 'Technologies'),
        tech: true,
      },
      {
        title: pair('Bilinen sınırlamalar', 'Known limitations'),
        items: [
          pair('Kurgusal klinik ve danışan verisiyle bir portföy sürümüdür; gerçek bir klinikte kullanılmadı', 'A portfolio release on fictional clinic and patient data; it has not been used in a real clinic'),
          pair('Herkese açık kayıt ve barındırılan iletişim formları kapalı; bildirimler yerel bir posta aracıyla (Mailpit) çalışır', 'Public sign-up and hosted contact forms are disabled; notifications run through a local mail tool (Mailpit)'),
          pair('Tıbbi karar desteği değildir', 'It is not a medical decision-support tool'),
        ],
      },
    ],
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'React', 'Vitest', 'Playwright'],
    galleryNote: pair('Kurgusal veri · Canlı demo', 'Fictional data · Live demo'),
    github: 'https://github.com/haticeozates/aftercare-clinic',
    demo: 'https://aftercare-clinic-demo.vercel.app/',
    shots: [
      shot('clinic-dashboard', 'Klinik panelindeki operasyon özeti', 'Operations overview in the clinic workspace'),
      shot('clinic-calendar', 'Sentetik kayıtlarla haftalık randevu takvimi', 'Weekly appointment calendar with synthetic entries'),
      shot('clinic-portal', 'Mobil danışan portalında bakım planı ve günlük görevler', 'Care plan and daily tasks in the mobile patient portal'),
      shot('clinic-analytics', 'Klinik raporları ve performans kartları', 'Clinic reports and performance cards'),
      shot('clinic-agenda', 'Küçük ekranlar için mobil randevu ajandası', 'Mobile appointment agenda for narrow screens'),
      shot('clinic-home', 'Klinik ürününü tanıtan ana sayfa', 'Public homepage introducing the clinic product'),
    ],
  },
  {
    id: 'stajasistan',
    coverCompanion: 5,
    title: 'StajAsistan 2.0',
    category: pair('Yapay zekâ · Yerel soru-cevap asistanı', 'AI · Local Q&A assistant'),
    completed: true,
    status: pair('Tamamlandı · Staj projesi', 'Completed · Internship project'),
    summary: pair('Staj gruplarında tekrar eden soruları kaynak göstererek yanıtlayan, çelişen duyuruları işaretleyen ve her gönderimi insan onayına bırakan yerel asistan.', 'A local assistant that answers recurring questions in internship groups with sources, flags conflicting announcements and leaves every send to a person.'),
    purpose: pair('Microsoft AI Innovators staj programında, yaklaşık 1000 kişilik WhatsApp gruplarında aynı soruların tekrar tekrar sorulduğunu ve cevapların uzun yazışmalara dağıldığını gözlemledim: teslim koşulları, sertifika, liste düzeltmeleri, güncellenen duyurular. Hedef kullanıcı, gruptaki soruları yanıtlayan eğitmen ve koordinatör. Aynı yazışmalar isim, e-posta ve telefon gibi kişisel veriler içerdiği için bir bulut sohbet botuna verilemezdi.', 'In the Microsoft AI Innovators internship I saw the same questions asked again and again in WhatsApp groups of about 1,000 people, with the answers scattered across long chats: submission requirements, certificates, roster corrections, updated announcements. The target user is the instructor or coordinator who answers the group. The same chats held personal data such as names, e-mails and phone numbers, so they could not go into a cloud chatbot.'),
    featuresLabel: pair('Çözüm', 'Solution'),
    features: [
      pair('Kaynaklı cevap: eğitmen/katılımcı ayrımı, tarih ve kısa ilgili alıntı görünür; uzun kaynak metni açılır alandadır', 'Source-based answers: author type (instructor/participant), date and a short relevant quote are visible; long source text sits in an expandable area'),
      pair('Çelişen duyuru tespiti: aynı konuda farklı tarih, saat veya süre veren kaynaklar çelişki paneliyle taslaktan önce gösterilir', 'Conflicting-announcement detection: sources giving different dates, times or durations for the same topic appear in a conflict panel before any draft'),
      pair('Yetersiz kanıtta cevap vermeme: kaynaklar soruyu karşılamıyorsa taslak üretilmez ve asistan bunu açıkça söyler', 'No answer on insufficient evidence: if the sources do not cover a question, no draft is produced and the assistant says so'),
      pair('Mesaj sınıflandırma ve insan onayı: taslak hazır, insan onayı gerekiyor ya da cevaplanmaz; otomatik gönderim yoktur', 'Message classification and human approval: draft ready, human approval needed or do not answer; there is no auto-send'),
      pair('Yerel Python boru hattı: WhatsApp dışa aktarımı, ayrıştırma, maskeleme, parçalama, arama (embedding benzerliği ve BM25; eğitmen yetkisi ve güncellik ağırlıklı) ve yanıt; model yoksa yalnızca erişilen cümleleri alıntılayan mod', 'A local Python pipeline: WhatsApp export, parsing, masking, chunking, retrieval (embedding similarity plus BM25, weighted by instructor authority and recency) and an answer; without a model, a mode that only quotes retrieved sentences takes over'),
    ],
    context: [
      {
        title: pair('Benim rolüm', 'My role'),
        text: pair('Bireysel geliştirici: ihtiyacı tanımladım, ürün davranışını (yanıt modları, üç kararlı triyaj politikası, çelişki ve doğrulama akışı) tasarladım, mimariyi kurdum, uyguladım ve testleri yazdım; ekip projesi değildir. İlk sürümü staj teslimine yetişsin diye hızlı hazırladım, teslimden sonra mimariyi yeniden yazmadan geliştirdim (takma adlar, serbest metin ad temizliği, sentetik veriyle değerlendirme seti, niyet sınıflandırması, kural kartları, çelişki tespiti, arayüz). Microsoft’un resmî ürünü ya da Microsoft’un kullandığı bir sistem değildir; gerçek sohbet arşivleri kullanılmadı.', 'Solo developer: I defined the need, designed the product behaviour (answer modes, a three-outcome triage policy, the conflict and verification flow), set up the architecture, built it and wrote the tests; it is not a team project. I prepared the first version quickly to meet the internship deadline and developed it further after delivery without rewriting the architecture (pseudonyms, free-text name scrubbing, an evaluation set on synthetic data, intent classification, rule cards, conflict detection, interface). It is not an official Microsoft product or a system used by Microsoft; no real chat archives were used.'),
      },
      {
        title: pair('Ürün kararları ve ödünleşimler', 'Product decisions and trade-offs'),
        items: [
          pair('Akıcı cevap yerine kaynaklı cevap: alıntı modundaki taslaklar kaynak cümlelerinin derlemesidir; akıcı değildir ama doğrulanabilir', 'Citations over fluency: drafts in quote-only mode are compilations of source sentences; not fluent, but verifiable'),
          pair('Emin değilken susmak: kanıt yetersizse ya da kaynaklar çelişiyorsa taslak yerine açıklama; ödünleşim: daha fazla soru insana kalır', 'Silence when unsure: with insufficient or conflicting evidence there is an explanation instead of a draft; trade-off: more questions are left to a person'),
          pair('Otomatik gönderim yok: her gönderim insan onayıyla; çelişen bilgide ikinci bir doğrulama kutusu gerekir', 'No auto-send: every send needs a person’s approval, and conflicting information needs a second verification checkbox'),
          pair('Kişisel veriyi azaltma: yapılandırılmış veriler indekslemeden önce maskelenir, gönderenler gizli anahtarlı takma adlarla gösterilir; serbest metindeki adlar kalabilir ve tam anonimlik iddia edilmez', 'Reducing personal data: structured identifiers are masked before indexing and senders appear under keyed pseudonyms; names in free text can remain and no full anonymity is claimed'),
          pair('Teslim kuralları gibi sık sorular, kaynak ve doğrulama tarihi taşıyan kural kartlarından yanıtlanır; doğrulanmamış kartlar etiketlenir', 'Frequent questions such as submission rules are answered from rule cards that carry a source and a verification date; unverified cards are labelled'),
          pair('Yerel çalışma: bulut yok; ödünleşim: model kalitesi ve donanım sınırları', 'Local-only operation: no cloud; trade-off: model quality and hardware limits'),
        ],
      },
      {
        title: pair('Doğrulama ve sonuçlar', 'Verification and results'),
        items: [
          pair('Tamamen sentetik veriyle yazılmış 101 test geçti (ağ erişimi kapalı): kural kartları, çelişki, triyaj, onay kuyruğu, arayüz akışı ve kaçışlama', '101 tests written on entirely synthetic data pass (network disabled): rule cards, conflicts, triage, the approval queue, interface flows and escaping'),
          pair('Eski test paketinde 373 test geçti, 29 başarısız oldu, 20 atlandı, 11 hata verdi; sorunların çoğu depoda bulunmayan gerçek örnek veriye bağlı ve testler gevşetilmedi', 'The older suite has 373 passing, 29 failing, 20 skipped and 11 errors; most failures depend on real sample data that is not in the repository, and the tests were not loosened'),
          pair('Gerçek kullanıcılarla denenmedi; test sayıları bir doğruluk oranı değildir ve doğruluk oranı iddia edilmiyor', 'It was not tried with real users; the counts are not an accuracy rate and no accuracy rate is claimed'),
        ],
      },
      {
        title: pair('Teknolojiler', 'Technologies'),
        tech: true,
      },
      {
        title: pair('Bilinen sınırlamalar', 'Known limitations'),
        items: [
          pair('Galerideki ekranlar çevrimdışı hashing embedding ve alıntı modunu gösterir; Foundry Local üretimi, gerçek embedding modeli ve gerçek Telegram bu demoda çalıştırılmadı (aktarıcı sahte, hiçbir yere mesaj gitmez)', 'The gallery shows an offline hashing-embedding and quote-only configuration; Foundry Local generation, a real embedding model and real Telegram were not run in the demo (the transport is fake and nothing is sent anywhere)'),
          pair('Hashing embedding anlamsal ayrımda zayıftır; ilgisiz bir soru program sözcükleriyle karışırsa yanlış kaynak eşleşebilir', 'Hashing embeddings are weak at semantic separation; an unrelated question mixed with programme vocabulary can match the wrong source'),
          pair('Eşikler küçük bir sentetik derlemde ayarlandı; tüm veri sentetiktir ve demo için yazıldı', 'Thresholds were tuned on a small synthetic corpus; all data is synthetic and written for the demo'),
        ],
      },
    ],
    technologies: ['Python', 'Streamlit', 'SQLite', 'RAG', 'BM25', 'NumPy', 'Foundry Local'],
    galleryNote: pair('Sentetik veriyle demo · Çevrimdışı çalışır · İnsan onaylı', 'Synthetic-data demo · Works offline · Human-approved'),
    shots: [
      shot('stajasistan-cover', '“Son teslim ne zaman?”: kaynaklar çelişiyor, çelişki paneli taslaktan önce gelir, taslak üretilmez ve insan onayı istenir', '“When is the final deadline?”: the sources conflict, the conflict panel comes before any draft, no draft is produced and human approval is required'),
      shot('stajasistan-technical', 'Teknik destek sorusu: kaynakları soruyu karşıladığı için kopyalanabilir taslak hazır; gönderimi insan yapar', 'Technical-support question: the sources answer it, so a copyable draft is ready; a person does the sending'),
      shot('stajasistan-no-evidence', 'Program sorusu kaynaklarda yok: taslak üretilmez, yeterli kanıt yok denir', 'Programme question with no sources: no draft is produced and the app says evidence is insufficient'),
      shot('stajasistan-approval-queue', 'İnsan onayı kuyruğu: çelişen bilgi için doğrulama kutusu ve boş taslak uyarısı; her gönderim ayrı onay ister', 'Human-approval queue: a verification checkbox and an empty-draft notice for conflicting information; every send needs its own approval'),
      shot('stajasistan-privacy', 'Gizlilik ve çalışma zamanı: sentetik demo, hashing embedding ve alıntı modu açıkça belirtilir; Foundry Local bu demoda çalışmaz', 'Privacy and runtime: the synthetic demo, hashing embeddings and quote-only mode are stated plainly; Foundry Local does not run in this demo'),
      shot('stajasistan-mobile', 'Mobil görünüm (390 px): aynı çelişki akışı dar ekranda', 'Mobile view (390 px): the same conflict flow on a narrow screen'),
    ],
  },
  {
    id: 'smartrecipe',
    title: 'Smart Recipe',
    category: pair('Mobil uygulama · Üniversite projesi', 'Mobile app · University project'),
    completed: true,
    summary: pair('Evdeki malzemelere göre pişirilebilecek tarifleri bulan, eksikleri alışveriş listesine ekleyen ve haftalık yemek planı yapmayı sağlayan, internet bağlantısı gerektirmeyen bir Flutter uygulaması.', 'An offline Flutter app that finds what you can cook from the ingredients you have, adds missing items to a shopping list and helps plan the week’s meals.'),
    purpose: pair('“Evde bunlar var, ne pişirsem?” sorusu çoğu zaman birkaç sitede tarif aramaya dönüşüyor. Hedef kullanıcı, evdeki malzemelerle ne pişireceğine karar vermeye ve eksikleri alışverişe çevirmeye çalışan ev kullanıcısı. Smart Recipe bunu tek akışta çözmeyi hedefliyor.', 'The question “I have these, what can I cook?” usually turns into searching several sites. The target user is a home cook deciding what to make from what is at home and turning the gaps into a shopping list. Smart Recipe aims to settle it in one flow.'),
    featuresLabel: pair('Çözüm', 'Solution'),
    features: [
      pair('Dolabımla tarif bul: tarifler üç gruba ayrılır (hazır, neredeyse hazır, eksikli); tuz ve karabiber evde var sayılır; yalnızca bir malzemeyle eşleşenler gösterilmez', 'Find with my fridge: recipes fall into three tiers (ready, almost ready, with missing items); salt and pepper are assumed; one-ingredient matches are hidden'),
      pair('Eksikleri tek dokunuşla alışveriş listesine ekleme; haftalık plandan toplu ekleme', 'Add missing items to the shopping list in one tap, or in bulk from the weekly plan'),
      pair('Haftalık yemek planı: gün ve öğüne göre tarif seçme', 'Weekly meal plan: pick recipes by day and meal'),
      pair('Kural tabanlı mutfak asistanı: yapay zekâ değildir; tarif verisinden neden önerdiğini açıklar', 'Rule-based kitchen assistant: it is not AI and explains from the recipe data why it suggests a recipe'),
      pair('56 tarif, Türkçe ve İngilizce arayüz, açık ve koyu tema; internet gerekmez', '56 recipes, Turkish and English interface, light and dark themes; no internet needed'),
    ],
    context: [
      {
        title: pair('Benim rolüm', 'My role'),
        text: pair('CEN306 dersinin projesi olarak geliştirdim; portföy için kodu yeniden ele alıp güvenlik, öneri mantığı, Türkçe içerik ve kullanıcıya özel veri konularında iyileştirdim.', 'I built it as a project for the CEN306 course; for this portfolio I revisited the code and improved security, the recommendation logic, the Turkish content and per-user data.'),
      },
      {
        title: pair('Ürün kararları ve ödünleşimler', 'Product decisions and trade-offs'),
        items: [
          pair('Öneriler kural tabanlıdır, model yoktur: her şey varsa “hazır”; en fazla iki eksik ve en az %60 varsa “neredeyse hazır”; en az iki malzeme ve %40 varsa “eksikli”; daha zayıf eşleşmeler listelenmez (ödünleşim: daha az ama daha ilgili sonuç)', 'Recommendations are rule-based, with no model: everything present is “ready”; at most two missing and at least 60% covered is “almost ready”; at least two ingredients and 40% is “with missing items”; weaker matches are not listed (trade-off: fewer but more relevant results)'),
          pair('Son kullanma tarihi üç gün içinde olan malzeme, tarifi grubu içinde öne alır; süresi geçenler eşleşmeye katılmaz', 'An ingredient expiring within three days moves a recipe up inside its tier; expired ones do not count'),
          pair('Dolap, favoriler, alışveriş listesi ve plan profile özeldir; misafir profili ayrıdır ve misafir verisi hesaba otomatik taşınmaz (güvenli tercih)', 'The fridge, favourites, shopping list and plan are per profile; the guest profile is separate and its data is not moved into accounts automatically (the safer choice)'),
          pair('Parolalar tuzlu PBKDF2-HMAC-SHA256 ile saklanır; sabit yönetici hesabı kaldırıldı, cihazdaki ilk hesap yönetici olur (yerel demo için)', 'Passwords are stored with salted PBKDF2-HMAC-SHA256; the hard-coded administrator was removed and the first account on a device becomes administrator (for the local demo)'),
          pair('Asistan anlamadığı soruda cevap uydurmaz', 'The assistant does not invent an answer to a question it does not understand'),
        ],
      },
      {
        title: pair('Doğrulama ve sonuçlar', 'Verification and results'),
        items: [
          pair('flutter analyze temiz; 97 test geçti: güvenlik, öneri motoru, kullanıcıya özel veri, eski veri tabanından geçiş, Türkçe içerik ve görsel atıf', 'flutter analyze is clean; 97 tests pass: security, the recommendation engine, per-user data, migration from the old database, Turkish content and image credits'),
          pair('iOS Simülatöründe (iPhone 17 Pro) akışlar elle denendi; galeri bu çekimlerden alındı', 'The flows were tried by hand in the iOS Simulator (iPhone 17 Pro); the gallery comes from those sessions'),
          pair('Android, gerçek cihaz ve gerçek kullanıcılarla denenmedi', 'It was not tried on Android, on physical devices or with real users'),
        ],
      },
      {
        title: pair('Teknolojiler', 'Technologies'),
        tech: true,
      },
      {
        title: pair('Bilinen sınırlamalar', 'Known limitations'),
        items: [
          pair('Yerel ve çevrimdışı demo; 56 tarifli küçük bir küme, öneri kuralları bu kümeye göre ayarlandı', 'A local, offline demo; a small set of 56 recipes, and the recommendation rules were tuned on it'),
          pair('300.000 yinelemeli PBKDF2 ve “ilk hesap yönetici” kuralı yalnızca yerel demo içindir; üretim düzeyi hesap güvenliği iddia edilmez, parola sıfırlama yoktur', 'The 300,000-iteration PBKDF2 and the “first account is administrator” rule are for the local demo only; no production-grade account security is claimed and there is no password reset'),
          pair('Kaynak kod özel bir depoda tutulur', 'The source code is kept in a private repository'),
        ],
      },
      {
        title: pair('Görsel atıfları', 'Image credits'),
        text: pair('Tarif fotoğrafları Wikimedia Commons’tandır (CC BY, CC BY-SA, CC0, GFDL ya da kamu malı). Galeride görünenler: Menemen, Türk mercimek çorbası ve Türk köftesi (E4024, CC BY-SA 4.0); İmam bayıldı (AlexanderVanLoon, CC BY-SA 4.0); Çılbır (Premshree Pillai, CC BY-SA 2.0); Lahmacun (Jwslubbock, CC BY-SA 3.0); Baklava (Kultigin, kamu malı); Şakşuka (Calliopejen1, CC BY-SA 3.0); ana ekran fotoğrafı “Freshly chopped vegetables on a wooden cutting board” (Shixart1985, CC BY 2.0). Tam liste uygulamadaki Fotoğraf atıfları ekranındadır.', 'The recipe photos come from Wikimedia Commons (CC BY, CC BY-SA, CC0, GFDL or public domain). Those visible in the gallery: Menemen, Turkish lentil soup and Turkish köfte (E4024, CC BY-SA 4.0); Imam bayildi (AlexanderVanLoon, CC BY-SA 4.0); Çılbır (Premshree Pillai, CC BY-SA 2.0); Lahmacun (Jwslubbock, CC BY-SA 3.0); Baklava (Kultigin, public domain); Shakshuka (Calliopejen1, CC BY-SA 3.0); the home-screen photo “Freshly chopped vegetables on a wooden cutting board” (Shixart1985, CC BY 2.0). The full list is in the app’s Photo credits screen.'),
      },
    ],
    technologies: ['Flutter', 'Dart', 'SQLite', 'Provider'],
    galleryNote: pair('Kurgusal veri · İnternetsiz çalışır', 'Fictional data · Works offline'),
    shots: [
      shot('smartrecipe-cover', 'Ana sayfa, “neredeyse hazır” öneriler ve haftalık yemek planı: aynı çekimlerden üç ekran yan yana', 'Home, “almost ready” recommendations and the weekly meal plan: three screens from the same captures side by side'),
      shot('smartrecipe-fridge', 'Evdeki malzemeleri seçme: seçilenler üstte toplanır', 'Choosing the ingredients you have: selected ones are collected on top'),
      shot('smartrecipe-recs', '“Neredeyse hazır” tarif: 4/5 malzeme var, eksik zeytinyağı, tek dokunuşla listeye eklenir', '“Almost ready” recipe: 4 of 5 ingredients at home, olive oil missing, added to the list in one tap'),
      shot('smartrecipe-planner', 'Haftalık yemek planı: Türkçe gün adları ve akşam öğününe eklenen tarif', 'Weekly meal plan with Turkish day names and a recipe added to dinner'),
      shot('smartrecipe-assistant', 'Kural tabanlı mutfak asistanı kendini tanıtıyor ve “Neden bu tarif?” açıklamasını gerçek verilerle veriyor', 'The rule-based kitchen assistant introduces itself and explains “Why this recipe?” from real data'),
      shot('smartrecipe-credits', 'Fotoğraf atıfları ekranı: yazar, lisans ve Wikimedia Commons kaynağı', 'Photo credits screen: author, licence and Wikimedia Commons source'),
    ],
  },
  {
    id: 'hearmeout',
    coverCompanion: 6,
    title: 'HearMeOut',
    category: pair('Web uygulaması · Üniversite projesi', 'Web app · University project'),
    completed: true,
    summary: pair('Müşteri, çalışan ve yönetici rollerine göre biletleri uygun birime ve çalışana yönlendiren, Django ile yazılmış bir destek talebi sistemi.', 'A Django support-request system that routes tickets to the right unit and agent, with separate views for customers, agents and staff.'),
    purpose: pair('Bir kuruluşta destek talepleri çoğu zaman kimin sorumlu olduğu belli olmadan dolaşıyor. Hedef kullanıcılar: talep açan müşteri, talepleri çözen çalışan, alt birimleri izleyen üst birim ve tüm sistemi yöneten yönetici. HearMeOut, taleplerin birimlere bağlı konular altında açılıp uygun bir çalışana atanmasını ve her rolün yalnızca görmesi gereni görmesini hedefliyor.', 'Support requests in an organisation often circulate without a clear owner. The target users are the customer who opens a request, the agent who resolves it, a parent unit that observes its sub-units and the staff who run the system. HearMeOut aims to let requests be opened under topics that belong to units, assigned to a suitable agent, and shown only to the roles that should see them.'),
    featuresLabel: pair('Çözüm', 'Solution'),
    features: [
      pair('Hiyerarşik birimler ve konular: her konu bir birime bağlı ve gereken becerileri (AI/ML, finans, teknik; 1-5) taşır', 'Hierarchical units and topics: each topic belongs to a unit and carries the skills it needs (AI/ML, finance, technical; 1-5)'),
      pair('Kural tabanlı atama: önce konunun birimi; müsait ve kapasitesi olan çalışanlar arasında kosinüs benzerliği; olmazsa üst birime yükseltme; kimse uygun değilse bilet atanmamış kalır ve her biletin gerekçesi yazılıdır', 'Rule-based assignment: the topic’s own unit first; cosine similarity among available agents with free capacity; escalation to a parent unit if nobody qualifies; if nobody does, the ticket stays unassigned and every ticket records the reason'),
      pair('Müşteri, çalışan, üst birimin salt okunur gözlemcisi ve yönetici için belgelenmiş izin matrisi; istatistikler role göre kapsamlı', 'A documented permission matrix for customers, agents, read-only observers from parent units and staff; statistics are scoped by role'),
      pair('Yorumlar, görevler, ekip iş yükü sayfası ve aynı izinleri uygulayan bir JSON API', 'Comments, tasks, a team-workload page and a JSON API that applies the same permissions'),
    ],
    context: [
      {
        title: pair('Benim rolüm', 'My role'),
        text: pair('İki kişilik ekip projesi (Sunucu Taraflı Web Programlama dersi). Dersin teknik raporuna göre ben arka uç, entegrasyon, belgeler ve son paketlemeyi yaptım; ekip arkadaşım arayüzü, senaryo gözden geçirmeyi, demo testini ve veri tabanı entegrasyonunu üstlendi. Portföy sürümünü (atama kuralları, izinler, güvenlik ayarları, arayüz ve testler) dersten sonra kod tabanını yeniden ele alarak ben hazırladım.', 'A team project of two (Server-Side Web Programming course). According to the course technical report, I did the backend, integration, documentation and final packaging, and my teammate took the interface, scenario review, demo testing and database integration. I prepared the portfolio edition (assignment rules, permissions, security settings, interface and tests) after the course by revisiting the codebase.'),
      },
      {
        title: pair('Ürün kararları ve ödünleşimler', 'Product decisions and trade-offs'),
        items: [
          pair('Atama kosinüs benzerliğini korur ama önce konunun biriminde arar: müsait ve en fazla 3 açık bileti olan çalışanlar aday, eşitlikte az yük sonra düşük kimlik, sonra üst birim; ilgisiz birime asla atanmaz (ödünleşim: bazı biletler bir insanın atamasını bekler)', 'Assignment keeps cosine similarity but looks in the topic’s unit first: available agents with at most 3 open tickets are candidates, ties go to the lower load and then the lower id, then the parent unit; never an unrelated unit (trade-off: some tickets wait for a person to assign them)'),
          pair('Kapasite sert sınırdır; yalnızca yönetici belgelenmiş istisnalarla aşabilir (elle atama, müsait olmayan çalışan, yeniden açma) ve her istisna biletin notuna yazılır', 'Capacity is a hard limit; only staff can exceed it through documented exceptions (manual assignment, an unavailable agent, re-opening) and each exception is written into the ticket’s note'),
          pair('Üst birim yalnızca gözlemler: izleme yetkisi düzenleme yetkisi değildir', 'A parent unit only observes: the right to see is not the right to edit'),
          pair('Durum geçişleri sunucuda sınırlıdır; kapalı bilet yorum almaz, yeniden açma yalnızca yöneticide', 'Status transitions are limited on the server; closed tickets take no comments, and only staff can re-open them'),
          pair('Destekleyemeyeceğim özellikler kaldırıldı: parola sıfırlama (e-posta altyapısı yok), sabit “çevrimiçi” göstergesi ve yanıt süresi sözü', 'Features I could not back were removed: password reset (there is no e-mail set-up), a hard-coded “online” indicator and a response-time promise'),
        ],
      },
      {
        title: pair('Doğrulama ve sonuçlar', 'Verification and results'),
        items: [
          pair('189 otomatik test geçti (24 özgün + 165 yeni): atama (29), izinler ve durum kuralları, güvenlik ayarları ve eski şemadan geçiş; bir özgün testin beklentisi bilinçli olarak değişti', '189 automated tests pass (24 original + 165 new): assignment (29), permissions and status rules, security settings and the upgrade from the old schema; one original test’s expectation was changed on purpose'),
          pair('Django 6.0.11 (güvenlik yamalı); gizli anahtar kodda yok; gizli veri taraması temiz', 'Django 6.0.11 (security-patched); no secret key in the code; the secret scan is clean'),
          pair('Dört rolle gerçek tarayıcıda denendi (Chrome; 375, 390 ve 1440 px); Safari, Firefox, ekran okuyucu ve yük testi yapılmadı', 'Tried in a real browser with four roles (Chrome; 375, 390 and 1440 px); Safari, Firefox, a screen reader and load testing were not tried'),
        ],
      },
      {
        title: pair('Teknolojiler', 'Technologies'),
        tech: true,
      },
      {
        title: pair('Bilinen sınırlamalar', 'Known limitations'),
        items: [
          pair('Yerel demo; üretime hazır değildir: parola sıfırlama, hız sınırlama ve denetim günlüğü yok; açık kayıt yalnızca müşteri oluşturur', 'A local demo, not production-ready: no password reset, rate limiting or audit log; open sign-up creates customers only'),
          pair('Sayfalar 3 saniyede bir yoklama ile yenilenir (WebSocket yok); atama makine öğrenmesi değil, kural tabanlıdır', 'Pages refresh by polling every 3 seconds (no WebSocket); assignment is rule-based, not machine learning'),
          pair('Arayüz İngilizce, saatler UTC; sayfalama ve dosya eki yok; atanmamış biletler otomatik yeniden denenmez', 'The interface is in English and times are UTC; no pagination or attachments; unassigned tickets are not retried automatically'),
          pair('Kaynak kod özel bir depoda tutulur', 'The source code is kept in a private repository'),
        ],
      },
    ],
    technologies: ['Python', 'Django', 'SQLite', 'Bootstrap'],
    galleryNote: pair('Yerel demo · Kurgusal veri · Rol bazlı erişim', 'Local demo · Fictional data · Role-based access'),
    shots: [
      shot('hearmeout-cover', 'Yönetici paneli: kapsamlı istatistikler, atanmamış bilet sayısı ve atama kurallarının özeti (üst bölüm kırpıldı)', 'Staff dashboard: scoped statistics, the unassigned count and a summary of the assignment rules (top section cropped)'),
      shot('hearmeout-workload', 'Ekip iş yükü: çalışan başına açık ve kapalı bilet, kapasite göstergesi ve müsait olmayan çalışan', 'Team workload: open and closed tickets per agent, the capacity indicator and an unavailable agent'),
      shot('hearmeout-assign-reason', 'Atama gerekçesi: birimin çalışanı dolu olduğu için bilet üst birime yükseltilmiş', 'Assignment reason: the ticket was escalated to the parent unit because the unit’s agent was at capacity'),
      shot('hearmeout-agent-ticket', 'Atanan çalışanın bilet görünümü: durum geçişleri yalnızca izinli seçeneklerle', 'The assigned agent’s ticket view: status changes offer only the allowed transitions'),
      shot('hearmeout-observer', 'Üst birimin salt okunur gözlemcisi: bileti görür, yorum ve işlem yapamaz', 'Read-only observer from the parent unit: sees the ticket but cannot comment or act'),
      shot('hearmeout-closed-ticket', 'Kapatılmış bilet: yeni mesaj alanı kapalı ve nedeni açıklanıyor', 'Closed ticket: the message box is disabled and the reason is explained'),
      shot('hearmeout-mobile-dashboard', 'Mobil panel (390 px): istatistik kartları ve son biletler', 'Mobile dashboard (390 px): statistic cards and recent tickets'),
    ],
  },
  {
    id: 'tarpets',
    coverCompanion: 1,
    title: 'TarPets',
    category: pair('E-ticaret · Üniversite projesi', 'E-commerce · University project'),
    completed: true,
    summary: pair('58 ürünlük katalog, alışveriş sepeti, sipariş geçmişi ve stok yönetimi olan bir evcil hayvan mağazası.', 'A pet supply store with a 58-product catalogue, shopping cart, order history and stock management.'),
    purpose: pair('Evcil hayvan sahipleri ürünleri kategoriye göre keşfetmek, ayrıntılarını incelemek ve sipariş vermek ister; mağaza yöneticisi stok ve fiyatı yönetmek ister. TarPets bu iki ihtiyacı tek bir mağaza uygulamasında birleştiriyor.', 'Pet owners want to browse supplies by category, review the details and place an order; the store admin wants to manage stock and prices. TarPets brings both needs into one shop application.'),
    featuresLabel: pair('Çözüm', 'Solution'),
    features: [
      pair('58 ürünlük katalog, kategori, arama ve filtreler', '58-product catalogue, categories, search and filters'),
      pair('Ürün detayları, sepet, sipariş geçmişi; kayıt, giriş ve evcil hayvan profilleri', 'Product details, cart and order history; registration, login and pet profiles'),
      pair('Yönetici için stok ve fiyat yönetimi', 'Stock and price management for admins'),
      pair('Yerel demoda açıkça etiketlenmiş, sentetik ödeme akışı', 'A clearly labelled, simulated checkout in the local demo'),
    ],
    context: [
      {
        title: pair('Benim rolüm', 'My role'),
        text: pair('Üniversite projesi olarak geliştirdim; orijinal mağaza tasarımını ve Tarçın’ın fotoğraf galerisiyle kurduğum marka kimliğini korudum.', 'I built it as a university project and preserved the original storefront and the brand I built around Tarçın’s photo gallery.'),
      },
      {
        title: pair('Ürün kararları ve ödünleşimler', 'Product decisions and trade-offs'),
        items: [
          pair('Ödeme varsayılan olarak kapalıdır; demo modu açıkça etiketlidir ve hiçbir ödeme sağlayıcısına bağlanmaz', 'Checkout is off by default; the demo mode is clearly labelled and never contacts a payment provider'),
          pair('Terk edilen demo ödemesi 15 dakikada sona erer ve sunucu stoğu tam bir kez serbest bırakır (ödünleşim: stok kısa süre ayrılmış kalır)', 'An abandoned demo checkout expires after 15 minutes and the server releases the stock exactly once (trade-off: stock is held for a short time)'),
          pair('Sepeti ve toplamları sunucu hesaplar (TRY); kargo 500 ₺ altında 29,90 ₺, üzerinde ücretsizdir', 'The server computes the cart and totals (TRY); shipping is ₺29.90 below ₺500 and free above'),
          pair('Veri tabanı değişiklikleri Flyway ile sürümlüdür; API, sürümsüz dolu bir veri tabanını otomatik devralmayı reddeder', 'Database changes are versioned with Flyway; the API refuses to adopt a non-empty unversioned database automatically'),
        ],
      },
      {
        title: pair('Doğrulama ve sonuçlar', 'Verification and results'),
        items: [
          pair('Ön yüz için npm test ve build, arka yüz için ./mvnw verify (bellek içi H2 ve gerçek HTTP portu) depoda tanımlıdır', 'npm test and build for the front end and ./mvnw verify for the API (in-memory H2 and a real HTTP port) are defined in the repository'),
        ],
      },
      {
        title: pair('Teknolojiler', 'Technologies'),
        tech: true,
      },
      {
        title: pair('Bilinen sınırlamalar', 'Known limitations'),
        items: [
          pair('Ödeme yalnızca demodur; gerçek ödeme açık değildir', 'Checkout is a demo only; real payments are not enabled'),
          pair('Arka uç ve veri tabanı yerelde çalışır; canlı demo yoktur', 'The API and database run locally; there is no live demo'),
        ],
      },
    ],
    technologies: ['React', 'Spring Boot', 'MySQL', 'Java', 'Flyway'],
    galleryNote: pair('Demo ödeme · Sentetik alışveriş akışı', 'Demo checkout · Simulated shopping flow'),
    github: 'https://github.com/haticeozates/tarpets-ecommerce-project',
    shots: [
      shot('tarpets-hero', 'Mağaza ana sayfasının üst bölümü (kırpıldı)', 'Top section of the storefront home page (cropped)'),
      shot('tarpets-checkout', 'Demo ödeme: “gerçek ödeme alınmaz” uyarısı, kargo ve 15 dakikalık stok ayırma', 'Demo checkout: a “no real payment” notice, shipping and a 15-minute stock hold'),
      shot('tarpets-orders', 'Sipariş geçmişi (kurgusal hesap)', 'Order history (fictional account)'),
      shot('tarpets-profile', 'Hesap ve evcil hayvan profili (kurgusal hesap)', 'Account and pet profile (fictional account)'),
      shot('tarpets-admin', 'Yönetici paneli: fiyat ve stok yönetimi (üst bölüm)', 'Admin panel: price and stock management (top section)'),
    ],
  },
  {
    id: 'blokza',
    coverCompanion: 1,
    title: 'Blokza',
    category: pair('Bulmaca oyunu', 'Puzzle game'),
    completed: true,
    summary: pair('8×8 tahtada satır ve sütunları temizleyip kombolar kurduğun, mobil ve masaüstünde oynanabilen bir oyun.', 'A mobile and desktop puzzle game about clearing rows and columns and building combos on an 8×8 board.'),
    purpose: pair('Kısa oturumlarda oynanacak, kuralı bir bakışta anlaşılan bir oyun arayan oyuncular için bir blok bulmacası. Oyuncu sıradaki parçaları yerleştirir, satır ve sütunları temizler, kombo kurar ve kendi rekorunu geçmeyi hedefler.', 'A block puzzle for players who want a game for short sessions that is understood at a glance. The player places pieces, clears rows and columns, builds combos and tries to beat their own best score.'),
    featuresLabel: pair('Çözüm', 'Solution'),
    features: [
      pair('8×8 tahta, satır ve sütun temizleme, kombo ve açılabilir temalar', '8×8 board, row and column clearing, combos and unlockable themes'),
      pair('Mobil dokunmatik ve masaüstü giriş desteği', 'Mobile touch and desktop input'),
      pair('Cihazda saklanan kişisel rekorlar', 'Personal bests saved on the device'),
    ],
    context: [
      {
        title: pair('Benim rolüm', 'My role'),
        text: pair('Oyunu kısa oturumlar için geliştirdim.', 'I built the game for short sessions.'),
      },
      {
        title: pair('Ürün kararları ve ödünleşimler', 'Product decisions and trade-offs'),
        items: [
          pair('Tek ve kısa bir döngü: sürükle, yerleştir, temizle, rekor kovala; hafif ilerleme olarak açılabilir temalar', 'One short loop: drag, place, clear, chase a high score; unlockable themes as light progression'),
          pair('Kişisel rekorlar cihazda tutulur; hesap gerekmez', 'Personal bests are kept on the device; no account is needed'),
        ],
      },
      {
        title: pair('Doğrulama ve sonuçlar', 'Verification and results'),
        items: [
          pair('Depoda oyun mantığı, günlük görev, yerel skor tablosu ve onboarding için testler (npm test) ve Oxlint ile kod denetimi tanımlıdır', 'The repository defines tests for game logic, the daily quest, the local leaderboard and onboarding (npm test) and a lint check with Oxlint'),
        ],
      },
      {
        title: pair('Teknolojiler', 'Technologies'),
        tech: true,
      },
      {
        title: pair('Bilinen sınırlamalar', 'Known limitations'),
        items: [
          pair('Web sürümü adayıdır; mobil mağaza paketi ve yerel reklam SDK’ları hazırlanmadı', 'It is a web release candidate; a mobile-store package and native ad SDKs were not prepared'),
        ],
      },
    ],
    technologies: ['React', 'TypeScript', 'Firebase', 'Vite'],
    galleryNote: pair('Web sürümü adayı · Cihazda kayıtlı rekorlar', 'Web release candidate · Personal bests on the device'),
    github: 'https://github.com/haticeozates/blokza',
    demo: 'https://block-blast-clone-olive.vercel.app/',
    shots: [
      shot('blokza-desktop-menu', 'Masaüstünde Blokza ana menüsü', 'Blokza main menu on desktop'),
      shot('blokza-mobile-game', 'Mobilde 8×8 oyun tahtası ve yerleştirilecek parçalar', 'Mobile gameplay with the 8×8 board and pieces to place'),
      shot('blokza-mobile-menu', 'Mobilde ana menü ve Oyna düğmesi', 'Mobile main menu and Play button'),
    ],
  },
  {
    id: 'inventory',
    title: 'Intelligent Inventory',
    category: pair('Bitirme projesi · Veri bilimi ve karar desteği', 'Graduation project · Data science and decision support'),
    completed: false,
    groupLabel: pair('Devam eden bitirme projesi', 'Ongoing graduation project'),
    summary: pair('Talep tahmini ve optimizasyonun stok kararlarını nasıl destekleyebileceğini araştıran, devam eden bir bitirme projesi.', 'An ongoing graduation project exploring how demand forecasting and optimisation can support stock decisions.'),
    purpose: pair('Talep değiştikçe ne zaman ve ne kadar stok tutulacağına karar vermek zorlaşabiliyor. Hedef kullanıcı, stok kararlarını veren işletme çalışanı. Bu proje, talep tahmini ve optimizasyonu bir araya getirerek stok kararlarını desteklemeyi amaçlıyor.', 'Changing demand can make it difficult to decide when and how much stock to hold. The target user is the business employee who makes stock decisions. This project aims to combine demand forecasting and optimisation to support those decisions.'),
    process: {
      label: pair('Kavramsal süreç', 'Conceptual workflow'),
      steps: [
        pair('Talep tahmini', 'Demand forecasting'),
        pair('Stok optimizasyonu', 'Inventory optimisation'),
        pair('Karar desteği', 'Decision support'),
      ],
    },
    context: [
      {
        title: pair('Teknolojiler', 'Technologies'),
        tech: true,
      },
      {
        title: pair('Bilinen sınırlamalar', 'Known limitations'),
        items: [
          pair('Henüz tamamlanmadı; yukarıdaki akış kavramsaldır', 'Not finished yet; the flow above is conceptual'),
        ],
      },
      {
        title: pair('Kapsam', 'Scope'),
        text: pair('Veriler, deneyler ve akademik kaynaklar bu sayfada yayınlanmaz; yalnızca kavramsal akış gösterilir.', 'Data, experiments and academic sources are not published on this page; only the conceptual flow is shown.'),
      },
    ],
    technologies: ['Python', 'pandas', 'NumPy', 'scikit-learn'],
    shots: [],
  },
];


export async function projectsForPage() {
  return projects;
}
