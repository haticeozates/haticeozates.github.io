const pair = (tr, en) => ({ tr, en });
const shot = (file, tr, en) => ({ src: `media/${file}.webp`, caption: pair(tr, en) });

export const copy = {
  ongoing: pair('Geliştirme aşamasında', 'In development'),
  detail: pair('Projeyi incele', 'View project'),
  about: pair('Proje hakkında', 'About the project'),
  features: pair('Özellikler', 'Features'),
  technology: pair('Kullanılan teknolojiler', 'Technologies'),
  credits: pair('Görsel atıfları', 'Image credits'),
  demo: pair('Canlı demo', 'Live demo'),
  original: pair('Orijinal boyut', 'Original size'),
  fit: pair('Ekrana sığdır', 'Fit to screen'),
  video: pair('Video', 'Video'),
  filterLabel: pair('Proje türleri', 'Project types'),
  filterAll: pair('Tümü', 'All projects'),
  filterData: pair('Veri ve yapay zekâ', 'Data & AI'),
  filterOther: pair('Diğer uygulamalar', 'Other applications'),
  filterResult: pair('proje gösteriliyor', 'projects shown'),
};

// Page title and descriptions follow the selected language.
export const meta = {
  title: pair('Hatice Özateş · Bilgisayar Mühendisliği Öğrencisi', 'Hatice Özateş · Computer Engineering Student'),
  description: pair(
    'Hatice Özateş · Bilgisayar mühendisliği son sınıf öğrencisi. Web ve mobil uygulamalar, yapay zekâ ve veri bilimi projeleri.',
    'Hatice Özateş · Final-year computer engineering student. Web and mobile apps, AI and data science projects.',
  ),
};

export const projects = [
  {
    id: 'stajasistan',
    focus: 'data-ai',
    coverCompanion: 5,
    title: 'StajAsistan 2.0',
    category: pair('Yapay zekâ asistanı', 'AI assistant'),
    completed: true,
    summary: pair(
      'Microsoft AI Innovators staj programında sık tekrarlanan sorulardan yola çıkarak geliştirdiğim, dokümanlardan bilgi arayan ve kaynaklı yanıt taslakları hazırlayan yapay zekâ asistanı.',
      'An AI assistant that searches documents and drafts answers with sources, inspired by the questions that kept coming up in the Microsoft AI Innovators internship programme.',
    ),
    about: pair(
      'Microsoft AI Innovators staj programında katılımcıların aynı soruları tekrar tekrar sorduğunu gördüm. StajAsistan, eğitmenlerin bu sorulara program dokümanlarına dayanarak hızlıca yanıt verebilmesi için kaynak gösteren yanıt taslakları hazırlar ve her yanıt gönderilmeden önce bir kişinin onayından geçer. Programın resmî bir aracı değil, kendi geliştirdiğim bir projedir.',
      'In the Microsoft AI Innovators internship programme, I noticed participants asking the same questions again and again. StajAsistan drafts answers with sources from the programme documents so instructors can reply quickly, and every answer is approved by a person before it is sent. It is my own project, not an official tool of the programme.',
    ),
    features: [
      pair('Doküman arama', 'Document search'),
      pair('Kaynak gösteren yanıtlar', 'Answers with sources'),
      pair('Çelişen bilgilerin tespiti', 'Detection of conflicting information'),
      pair('Gönderim öncesi yanıt onayı', 'Answer approval before sending'),
    ],
    technologies: ['Python', 'Streamlit', 'RAG', 'BM25', 'SQLite'],
    shots: [
      shot('stajasistan-cover', 'Çelişen bilgiler', 'Conflicting information'),
      shot('stajasistan-technical', 'Kaynaklı yanıt taslağı', 'Draft answer with sources'),
      shot('stajasistan-no-evidence', 'Kaynakta yanıtı olmayan soru', 'A question the sources do not answer'),
      shot('stajasistan-approval-queue', 'Onay kuyruğu', 'Approval queue'),
      shot('stajasistan-privacy', 'Gizlilik ayarları', 'Privacy settings'),
      shot('stajasistan-mobile', 'Mobil görünüm', 'Mobile view'),
    ],
  },
  {
    id: 'aftercare',
    coverCompanion: 4,
    title: 'AfterCare Clinic',
    category: pair('Klinik yönetim platformu', 'Clinic management platform'),
    completed: true,
    summary: pair(
      'Kliniklerin randevu, danışan takibi ve işlem sonrası bakım süreçlerini yönetebileceği web platformu.',
      'A web platform where clinics manage appointments, client follow-up and aftercare.',
    ),
    about: pair(
      'Kliniklerin randevu, danışan takibi ve işlem sonrası bakım süreçlerini tek yerden yönetebileceği bir web platformu. Danışanlar kendilerine özel bakım planlarını mobil cihazlarından takip edebilir. Canlı demo örnek bir klinik üzerinde çalışır.',
      'A web platform where clinics manage appointments, client follow-up and aftercare in one place. Clients can follow their own care plans on their phones. The live demo runs on a sample clinic.',
    ),
    features: [
      pair('Randevu takvimi', 'Appointment calendar'),
      pair('Bakım planları', 'Care plans'),
      pair('Danışan portalı', 'Client portal'),
      pair('Yönetim paneli', 'Admin dashboard'),
    ],
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
    github: 'https://github.com/haticeozates/aftercare-clinic',
    demo: 'https://aftercare-clinic-demo.vercel.app/',
    shots: [
      shot('clinic-dashboard', 'Yönetim paneli', 'Admin dashboard'),
      shot('clinic-calendar', 'Randevu takvimi', 'Appointment calendar'),
      shot('clinic-portal', 'Danışan portalı', 'Client portal'),
      shot('clinic-analytics', 'Raporlar', 'Reports'),
      shot('clinic-agenda', 'Mobil ajanda', 'Mobile agenda'),
      shot('clinic-home', 'Ana sayfa', 'Home page'),
    ],
  },
  {
    id: 'inventory',
    focus: 'data-ai',
    title: 'Intelligent Inventory',
    category: pair('Karar destek sistemi · Bitirme projesi', 'Decision support · Graduation project'),
    completed: false,
    summary: pair(
      'Birden fazla şubesi bulunan işletmeler için talep tahmini ve stok optimizasyonuna odaklanan karar destek sistemi. Bitirme projem kapsamında geliştiriyorum.',
      'A decision-support system for businesses with several branches, focused on demand forecasting and inventory optimisation. I am building it as my graduation project.',
    ),
    about: pair(
      'Birden fazla şubesi bulunan işletmeler için talep tahmini ve stok optimizasyonuna odaklanan bir karar destek sistemi. Bitirme projem kapsamında geliştirmeye devam ediyorum; burada yalnızca planlanan süreç yer alıyor.',
      'A decision-support system for businesses with several branches, focused on demand forecasting and inventory optimisation. I am still building it as my graduation project, so only the planned workflow is shown here.',
    ),
    process: {
      label: pair('Planlanan süreç', 'Planned workflow'),
      steps: [
        pair('Veri hazırlama', 'Data preparation'),
        pair('Talep tahmini', 'Demand forecasting'),
        pair('Tahmin değerlendirme', 'Forecast evaluation'),
        pair('Stok optimizasyonu', 'Inventory optimisation'),
        pair('Karar desteği', 'Decision support'),
      ],
    },
    technologies: ['Python', 'pandas', 'NumPy', 'scikit-learn'],
    shots: [],
  },
  {
    id: 'hearmeout',
    coverCompanion: 6,
    title: 'HearMeOut',
    category: pair('Destek talebi yönetimi', 'Support ticket management'),
    completed: true,
    summary: pair(
      'Destek taleplerinin oluşturulmasını, ilgili departmanlara yönlendirilmesini ve çözüm süreçlerinin takip edilmesini sağlayan web uygulaması.',
      'A web app for creating support requests, routing them to the right department and following them through to resolution.',
    ),
    about: pair(
      'Destek taleplerinin oluşturulmasını, ilgili departmanlara yönlendirilmesini ve çözüm süreçlerinin takip edilmesini sağlayan bir web uygulaması. Talepler konuya ve ekibin iş yüküne göre uygun çalışana atanır; her rol yalnızca kendisini ilgilendiren talepleri görür. Bir üniversite dersi için iki kişilik bir ekiple geliştirdik.',
      'A web app for creating support requests, routing them to the right department and following them through to resolution. Requests are assigned to a suitable team member based on the topic and the team’s workload, and each role sees only the requests that concern it. We built it as a team of two for a university course.',
    ),
    features: [
      pair('Otomatik talep atama', 'Automatic request assignment'),
      pair('Rol bazlı erişim', 'Role-based access'),
      pair('Ekip yönetimi', 'Team management'),
      pair('Raporlama', 'Reporting'),
    ],
    technologies: ['Python', 'Django', 'SQLite', 'Bootstrap'],
    shots: [
      shot('hearmeout-cover', 'Yönetim paneli', 'Admin dashboard'),
      shot('hearmeout-workload', 'Ekip iş yükü', 'Team workload'),
      shot('hearmeout-assign-reason', 'Atama gerekçesi', 'Assignment reason'),
      shot('hearmeout-agent-ticket', 'Talep ayrıntısı', 'Request details'),
      shot('hearmeout-observer', 'Gözlemci görünümü', 'Observer view'),
      shot('hearmeout-closed-ticket', 'Kapatılmış talep', 'Closed request'),
      shot('hearmeout-mobile-dashboard', 'Mobil panel', 'Mobile dashboard'),
    ],
  },
  {
    id: 'smartrecipe',
    title: 'Smart Recipe',
    category: pair('Mobil uygulama', 'Mobile app'),
    completed: true,
    summary: pair(
      'Evdeki malzemelere göre tarif bulmayı, alışveriş listesi oluşturmayı ve haftalık yemek planlamayı kolaylaştıran mobil uygulama.',
      'A mobile app that helps you find recipes from what you have at home, build a shopping list and plan your week’s meals.',
    ),
    about: pair(
      'Evdeki malzemelere göre tarif bulmayı, alışveriş listesi oluşturmayı ve haftalık yemek planlamayı kolaylaştıran bir mobil uygulama. Eksik malzemeler tek dokunuşla alışveriş listesine eklenir ve uygulama internet bağlantısı olmadan da çalışır. Bir üniversite dersi için geliştirdim.',
      'A mobile app that helps you find recipes from what you have at home, build a shopping list and plan your week’s meals. Missing ingredients go onto the shopping list with one tap, and the app works without an internet connection. I built it for a university course.',
    ),
    features: [
      pair('Malzemeye göre tarif bulma', 'Recipes from the ingredients you have'),
      pair('Alışveriş listesi', 'Shopping list'),
      pair('Haftalık yemek planı', 'Weekly meal plan'),
      pair('Çevrimdışı kullanım', 'Works offline'),
    ],
    credits: pair(
      'Wikimedia Commons: Menemen, mercimek çorbası ve köfte (E4024, CC BY-SA 4.0); İmam bayıldı (AlexanderVanLoon, CC BY-SA 4.0); Çılbır (Premshree Pillai, CC BY-SA 2.0); Lahmacun (Jwslubbock, CC BY-SA 3.0); Şakşuka (Calliopejen1, CC BY-SA 3.0); Baklava (Kultigin, kamu malı); “Freshly chopped vegetables on a wooden cutting board” (Shixart1985, CC BY 2.0). Tam liste uygulamada.',
      'Wikimedia Commons: Menemen, Turkish lentil soup and Turkish köfte (E4024, CC BY-SA 4.0); Imam bayildi (AlexanderVanLoon, CC BY-SA 4.0); Çılbır (Premshree Pillai, CC BY-SA 2.0); Lahmacun (Jwslubbock, CC BY-SA 3.0); Shakshuka (Calliopejen1, CC BY-SA 3.0); Baklava (Kultigin, public domain); “Freshly chopped vegetables on a wooden cutting board” (Shixart1985, CC BY 2.0). Full list in the app.',
    ),
    technologies: ['Flutter', 'Dart', 'SQLite', 'Provider'],
    shots: [
      shot('smartrecipe-cover', 'Ana ekran, öneriler ve haftalık plan', 'Home, suggestions and weekly plan'),
      shot('smartrecipe-fridge', 'Malzeme seçimi', 'Choosing ingredients'),
      shot('smartrecipe-recs', 'Tarif önerisi', 'Recipe suggestion'),
      shot('smartrecipe-planner', 'Haftalık plan', 'Weekly plan'),
      shot('smartrecipe-assistant', 'Mutfak asistanı', 'Kitchen assistant'),
      shot('smartrecipe-credits', 'Fotoğraf atıfları', 'Photo credits'),
    ],
  },
  {
    id: 'luma',
    title: 'Luma',
    category: pair('Mobil uygulama', 'Mobile app'),
    completed: true,
    summary: pair(
      'Günlük cilt bakım rutinlerini planlamak, kullanılan ürünleri düzenlemek ve kişisel cilt gözlemlerini takip etmek için geliştirdiğim mobil uygulama.',
      'A mobile app I built for planning daily skincare routines, organising the products you use and keeping track of your skin.',
    ),
    about: pair(
      'Günlük cilt bakım rutinlerini planlamak, kullanılan ürünleri düzenlemek ve kişisel cilt gözlemlerini takip etmek için geliştirdiğim bir mobil uygulama. Sabah ve akşam adımları her gün işaretlenir, ilerleme haftalık olarak görülür. Kişisel kayıtlar yalnızca cihazda, şifreli olarak saklanır.',
      'A mobile app I built for planning daily skincare routines, organising the products you use and keeping track of your skin. Morning and evening steps are checked off each day, and progress shows up week by week. Personal records stay on the device, encrypted.',
    ),
    features: [
      pair('Sabah ve akşam rutinleri', 'Morning and evening routines'),
      pair('Ürün dolabı', 'Product shelf'),
      pair('Cilt günlüğü', 'Skin journal'),
      pair('İlerleme takibi', 'Progress tracking'),
    ],
    technologies: ['Flutter', 'Dart', 'Riverpod', 'Hive'],
    github: 'https://github.com/haticeozates/luma-skincare',
    shots: [
      shot('luma-cover', 'Bugün ve Dolabım', 'Today and My shelf'),
      shot('luma-today', 'Bugün', 'Today'),
      shot('luma-shelf', 'Dolabım', 'My shelf'),
      shot('luma-routine-plan', 'Rutin planı', 'Routine plan'),
      shot('luma-explore', 'Keşfet', 'Explore'),
      shot('luma-coach', 'Luma Koç', 'Luma Coach'),
      shot('luma-progress', 'İlerleme', 'Progress'),
    ],
  },
  {
    id: 'maison',
    coverCompanion: 5,
    title: 'Maison Atelier',
    category: pair('Konsept web sitesi', 'Concept website'),
    completed: true,
    summary: pair(
      'Butik pastaneler için tasarladığım, ürün kataloğu ve kişiye özel sipariş planlama deneyimi sunan bir konsept web sitesi.',
      'A concept website I designed for boutique patisseries, with a product catalogue and made-to-order planning.',
    ),
    about: pair(
      'Butik pastaneler için tasarladığım, ürün kataloğu ve kişiye özel sipariş planlama deneyimi sunan bir konsept web sitesi. Ziyaretçiler ürünleri inceleyip adım adım bir sipariş planı ya da kurumsal talep hazırlayabilir. Kurgusal bir marka için hazırlanmış konsept bir projedir.',
      'A concept website I designed for boutique patisseries, with a product catalogue and made-to-order planning. Visitors can browse the products and put together an order plan or a corporate request step by step. It is a concept project for a fictional brand.',
    ),
    features: [
      pair('Ürün kataloğu', 'Product catalogue'),
      pair('Sipariş planlayıcı', 'Order planner'),
      pair('Kurumsal talepler', 'Corporate requests'),
      pair('Mobil uyumlu arayüz', 'Mobile-friendly design'),
    ],
    credits: pair('Ürün görselleri yapay zekâ ile üretildi.', 'Product images are AI-generated.'),
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    demo: 'https://maison-atelier-kohl.vercel.app/',
    shots: [
      shot('maison-cover', 'Ana sayfa', 'Home page'),
      shot('maison-catalog', 'Ürün kataloğu', 'Product catalogue'),
      shot('maison-product', 'Ürün sayfası', 'Product page'),
      shot('maison-order-demo', 'Sipariş planı özeti', 'Order plan summary'),
      shot('maison-corporate-demo', 'Kurumsal talep', 'Corporate request'),
      shot('maison-mobile-filters', 'Mobil filtreler', 'Mobile filters'),
    ],
  },
  {
    id: 'tarpets',
    coverCompanion: 1,
    title: 'TarPets',
    category: pair('E-ticaret', 'E-commerce'),
    completed: true,
    summary: pair(
      'Evcil hayvan ürünlerinin keşfedilebildiği, sepet ve sipariş işlemlerinin yönetilebildiği, yönetici paneline sahip e-ticaret uygulaması.',
      'An e-commerce app for pet supplies, with a cart, orders and an admin panel.',
    ),
    about: pair(
      'Evcil hayvan ürünlerinin keşfedilebildiği, sepet ve sipariş işlemlerinin yönetilebildiği, yönetici paneline sahip bir e-ticaret uygulaması. Yönetici stok ve fiyatları panelden günceller. Ödeme adımı demo olarak çalışır, gerçek ödeme alınmaz.',
      'An e-commerce app where people browse pet supplies and manage their cart and orders, with an admin panel behind it. The admin updates stock and prices from the panel. Checkout is a demo and takes no real payments.',
    ),
    features: [
      pair('Ürün kataloğu', 'Product catalogue'),
      pair('Sepet', 'Shopping cart'),
      pair('Sipariş geçmişi', 'Order history'),
      pair('Stok yönetimi', 'Stock management'),
    ],
    technologies: ['React', 'Spring Boot', 'Java', 'MySQL'],
    github: 'https://github.com/haticeozates/tarpets-ecommerce-project',
    shots: [
      shot('tarpets-hero', 'Ana sayfa', 'Home page'),
      shot('tarpets-checkout', 'Demo ödeme', 'Demo checkout'),
      shot('tarpets-orders', 'Sipariş geçmişi', 'Order history'),
      shot('tarpets-profile', 'Profil', 'Profile'),
      shot('tarpets-admin', 'Yönetim paneli', 'Admin panel'),
    ],
  },
  {
    id: 'blokza',
    coverCompanion: 1,
    title: 'Blokza',
    category: pair('Bulmaca oyunu', 'Puzzle game'),
    completed: true,
    summary: pair(
      'Blokları yerleştirerek satır ve sütunları temizlediğin, kombolar oluşturup kendi rekorunu geliştirebildiğin bir bulmaca oyunu.',
      'A puzzle game where you place blocks to clear rows and columns, build combos and beat your own best score.',
    ),
    about: pair(
      'Blokları yerleştirerek satır ve sütunları temizlediğin, kombolar oluşturup kendi rekorunu geliştirebildiğin bir bulmaca oyunu. Tarayıcıda çalışır; mobilde dokunarak, masaüstünde fareyle oynanır.',
      'A puzzle game where you place blocks to clear rows and columns, build combos and beat your own best score. It runs in the browser and works with touch on mobile and a mouse on desktop.',
    ),
    features: [
      pair('8×8 oyun alanı', '8×8 board'),
      pair('Kombolar', 'Combos'),
      pair('Açılabilir temalar', 'Unlockable themes'),
      pair('Kişisel rekorlar', 'Personal bests'),
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Firebase'],
    github: 'https://github.com/haticeozates/blokza',
    demo: 'https://block-blast-clone-olive.vercel.app/',
    demoLabel: pair('Oyunu oyna', 'Play the game'),
    shots: [
      shot('blokza-desktop-menu', 'Ana menü', 'Main menu'),
      shot('blokza-mobile-game', 'Oyun ekranı', 'Game board'),
      shot('blokza-mobile-menu', 'Mobil ana menü', 'Mobile main menu'),
    ],
  },
];

export async function projectsForPage() {
  return projects;
}
