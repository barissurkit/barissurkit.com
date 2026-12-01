(() => {
  "use strict";
  const root = document.documentElement;
  const readStorage = (key, fallback) => { try { return localStorage.getItem(key) || fallback; } catch { return fallback; } };
  const writeStorage = (key, value) => { try { localStorage.setItem(key, value); } catch { /* Storage can be disabled. */ } };
  const language = readStorage("portfolio-language", "en") === "tr" ? "tr" : "en";
  const themeButton = document.querySelector("[data-theme-toggle]");
  const languageButton = document.querySelector("[data-language-toggle]");
  const menuButton = document.querySelector("[data-menu]");
  const nav = document.querySelector(".nav");
  const themeColor = document.querySelector("[data-theme-color]");
  const tr = {
    "meta.homeTitle":"Barış Sürkit — Yazılım, Yapay Zekâ ve Veri", "meta.homeDescription":"Barış Sürkit yazılım geliştirici, Bilgisayar Mühendisliği öğrencisi ve AppNava’da veri stajyeri. Yazılım, yapay zekâ ve veri projelerini inceleyin.", "meta.projectsTitle":"Projeler — Barış Sürkit", "meta.projectsDescription":"Barış Sürkit'in seçili yazılım, yapay zekâ ve veri projeleri.", "meta.caseTitle":"AI Search Engine — Vaka Çalışması", "meta.caseDescription":"AI Search Engine: kaynakları incelenebilir kılan araştırma çalışma alanı vaka çalışması.", "meta.devlensTitle":"DevLens — Vaka Çalışması", "meta.devlensDescription":"DevLens’in herkese açık GitHub depo verilerinden açıklanabilir puanlar, paylaşılabilir raporlar ve isteğe bağlı yapay zekâ önerileri üretme süreci.", "meta.404Title":"Sayfa bulunamadı — Barış Sürkit",
    "nav.about":"Hakkımda", "nav.journey":"Yolculuk", "nav.projects":"Projeler", "nav.stack":"Teknolojiler", "nav.allProjects":"Tüm işler", "nav.contact":"İletişim",
    "hero.role":"AppNava’da Veri Stajyeri · Yazılım Geliştirici",
    "hero.intro":"Full-stack uygulamalar, yapay zekâ araştırma araçları ve veri analizi projeleri geliştiriyorum.",
    "hero.education":"Bilgisayar Mühendisliği · Trakya Üniversitesi",
    "featured.label":"01 / ÖNE ÇIKAN PROJE",
    "featured.case":"Vaka çalışmasını oku",
    "devlens.featureEvidence":"Herkese açık depo verilerine dayanan kural tabanlı puanlama",
    "devlens.featureReports":"Paylaşılabilir sonuçlar ve yazdırılabilir raporlar",
    "devlens.featureAI":"İsteğe bağlı yapay zekâ yorumu ve sonraki proje önerileri",
    "other.label":"02 / DİĞER ÇALIŞMALAR",
    "other.title":"Diğer seçili projeler",
    "other.link":"Tüm projeleri gör",
    "portfolio.title":"Kişisel Portfolyo",
    "about.label":"03 / HAKKIMDA", "about.title":"Hakkımda", "about.copy":"Trakya Üniversitesi Bilgisayar Mühendisliği öğrencisiyim ve AppNava’da veri stajyeri olarak çalışıyorum. GitHub portfolyo analizi, kaynakları incelenebilir bir araştırma aracı ve müşteri kaybı analizi üzerinde çalıştım. Unisoft Digital Signage Group’ta canlıda kullanılan bir React ve TypeScript uygulamasına katkı sağladım.", "about.cvEn":"CV (EN) ↓", "about.cvTr":"CV (TR) ↓",
    "journey.label":"04 / YOLCULUK",
    "journey.title":"Deneyim, eğitim ve sertifikalar",
    "journey.dataInternDate":"Kas 2026 – Devam ediyor",
    "journey.dataInternTitle":"Veri Stajyeri",
    "journey.dataInternCopy":"Veri analizi ve veriye dayalı problem çözme odaklı staj.",
    "journey.gdgDate":"Eki 2024 – Eyl 2026",
    "journey.gdgTitle":"Organizasyon Takım Lideri",
    "journey.internDate":"Ağustos 2026",
    "journey.internTitle":"Yazılım Stajyeri",
    "journey.internCopy":"Bir şablon editörüne katmanlı SVG içe aktarma özelliği ekledim. React ve TypeScript hata düzeltmelerine, yerelleştirmeye ve teknik dokümantasyona katkı sağladım.",
    "journey.eduDate":"Eyl 2024 – Tem 2028",
    "journey.eduTitle":"Bilgisayar Mühendisliği Lisans",
    "journey.eduCopy":"Trakya Üniversitesi · Beklenen mezuniyet Temmuz 2028",
    "journey.agentsDate":"Eylül 2026",
    "journey.credential":"Sertifikayı gör",
    "journey.dataTraining":"Veri Bilimi ve Makine Öğrenmesi Bootcamp’i",
    "journey.networkTraining":"Bilgisayar Ağları Bootcamp’i",
    "stack.label":"05 / TEKNOLOJİLER", "stack.title":"Kullandığım teknolojiler", "stack.lang":"Diller", "stack.backend":"Web ve Backend", "stack.ai":"Yapay Zekâ ve Veri", "stack.databases":"Veritabanları", "stack.graphics":"Grafik ve Tarayıcı API'leri", "stack.tools":"Araçlar ve Platformlar",
    "contact.label":"06 / İLETİŞİM", "contact.title":"İletişime geçelim.", "contact.copy":"Yazılım, yapay zekâ, veri ve gerçek dünya mühendislik çalışmaları hakkında konuşmak için bana ulaşabilirsiniz.", "contact.email":"E-posta ↗", "footer.role":"Yazılım · Yapay Zekâ · Veri", "footer.top":"Başa dön ↑", "footer.home":"Ana sayfaya dön ↑",
    "projects.title":"Projeler",
    "projects.intro":"Yazılım, yapay zekâ ve veri alanlarından seçili projeler.",
    "projects.case":"Vaka çalışması",
    "projects.live":"Canlı demo",
    "projects.source":"Kaynak kodu",
    "projects.article":"Medium’da oku",
    "projects.devlensLabel":"GELİŞTİRİCİ ARAÇLARI",
    "projects.devlensDescription":"Herkese açık GitHub depolarındaki verilere dayanarak açıklanabilir portfolyo puanları ve öncelik sırasına göre iyileştirme adımları sunan bir geliştirici aracı.",
    "projects.aiLabel":"YAPAY ZEKÂ ARAŞTIRMASI",
    "projects.aiDescription":"Canlı web aramasını ve yüklenen belgeleri bir arada kullanabilen, yanıtları akış halinde sunan ve her yanıtın kaynaklarını gösteren bir yapay zekâ araştırma uygulaması.",
    "projects.budgetLabel":"WEB UYGULAMASI",
    "projects.budgetDescription":"Gelir ve giderleri kategorilere göre takip etmeyi, işlemlerde arama yapmayı ve günlük özetleri görmeyi sağlayan, PostgreSQL tabanlı bir kişisel bütçe uygulaması.",
    "projects.churnLabel":"VERİ BİLİMİ VE MAKİNE ÖĞRENMESİ",
    "projects.churnDescription":"IBM Telco veri setindeki 7.043 müşteri kaydını inceleyen ve lojistik regresyon modelini çoğunluk sınıfını tahmin eden bir temel modelle karşılaştıran çalışma.",
    "projects.impostraLabel":"ÇOK OYUNCULU OYUN",
    "projects.impostraDescription":"İki ila 14 kişilik, gizli rollere dayalı bir Java oyunu. JavaFX istemcisiyle oynanır, gece hamlelerini ve gündüz oylamalarını KryoNet sunucusu yönetir.",
    "projects.portfolioLabel":"WEB TASARIMI VE GELİŞTİRME",
    "projects.portfolioDescription":"Proje vaka çalışmaları, dil ve tema seçenekleri ile indirilebilir özgeçmişler içeren iki dilli portfolyo.",
    "case.kicker":"VAKA ÇALIŞMASI / YAPAY ZEKÂ ARAŞTIRMASI", "case.lede":"Canlı web ve seçili belgelerde araştırma yapmayı, ardından her yanıtın dayandığı kaynakları incelemeyi sağlayan kaynak odaklı bir çalışma alanı.", "case.overview":"GENEL BAKIŞ", "case.overviewTitle":"Araştırma ve kaynaklar aynı yerde.", "case.overviewCopy":"AI Search Engine, Tavily üzerinden canlı web retrieval ile seçili PDF, TXT, Markdown ve DOCX belgelerini tek bir konuşmada birleştiriyor. Yanıtlar aşamalı olarak stream edilirken her mesajın kaynak listesi korunuyor.", "case.arch":"MİMARİ", "case.archTitle":"Tek yanıt modeli, iki farklı kanıt yaşam döngüsü.", "case.frontend":"Frontend", "case.frontendCopy":"React/Vite; çalışma alanını, IndexedDB'de tutulan yerel geçmişi, deep linkleri ve streaming render sürecini yönetiyor.", "case.backend":"Backend", "case.backendCopy":"FastAPI; arama, yanıt üretimi, streaming, belge yükleme, silme ve orkestrasyon işlemlerini yönetiyor.", "case.web":"Web kanıtı", "case.webCopy":"Tavily araması → fetch/extract → chunk → istek kapsamlı Qdrant retrieval → cleanup.", "case.file":"Dosya kanıtı", "case.fileCopy":"Seçili konuşma belgeleri çıkarılır, kalıcı olarak indekslenir ve yalnızca ilgili kapsam içinde retrieve edilir.", "case.generation":"Üretim", "case.generationCopy":"Kaynakları içeren context, Ollama sağlayıcısına aktarılır; yanıt ve kaynaklar birlikte döner.", "case.sources":"Kaynak çalışma alanı", "case.sourcesCopy":"Her mesaja ait Web ve Dosya kaynakları masaüstünde panel, mobilde drawer üzerinden incelenebilir.", "case.decisions":"TEKNİK KARARLAR", "case.scoped":"Kapsam kontrollü retrieval", "case.scopedCopy":"Web kaynakları her istek için geçicidir; belge chunk'ları ise cleanup yapılana kadar seçili konuşmaya bağlı kalır.", "case.citations":"Arayüzün parçası olan citation'lar", "case.citationsCopy":"Metin içindeki citation işaretleri korunmuş kaynak listelerine bağlanarak dayanakları incelemeyi kolaylaştırır.", "case.streaming":"Varsayılan olarak streaming", "case.streamingCopy":"POST + fetch ve ReadableStream üzerinden SSE parsing kullanılarak ilerleme bilgisi ve yanıt parçaları geldikçe render edilir.", "case.evaluation":"Dürüst değerlendirme", "case.evaluationCopy":"Deterministik offline quality gate 29/29 PASS sonucunu veriyor. Citation metrikleri olgusal doğruluk iddiası değil, yapısal regresyon kontrolüdür.", "case.try":"CANLI SÜRÜM", "case.tryTitle":"Uygulamayı inceleyin.", "case.tryCopy":"Production ortamında frontend Vercel'de, FastAPI backend ise Render'da çalışıyor. Ücretsiz backend, bir süre kullanılmadığında geç açılabilir.", "case.open":"Canlı demoyu aç ↗", "case.all":"Tüm projeler ↑",
    "devlens.kicker":"VAKA ÇALIŞMASI / GELİŞTİRİCİ ARAÇLARI",
    "devlens.lede":"Bir GitHub kullanıcı adı girerek herkese açık depoların hangi yetkinlikleri gösterdiğini, portfolyo puanının nasıl hesaplandığını ve hangi adımlarla iyileştirilebileceğini inceleyin.",
    "devlens.open":"Canlı demoyu aç",
    "devlens.overviewTitle":"Portfolyo puanından depo verilerine",
    "devlens.overviewCopy":"Her bulgu README, testler, CI iş akışı veya lisans gibi herkese açık bir depo verisine dayanır. Sonuçta önceliklendirilmiş bir eylem planı, paylaşılabilir profil sayfası ve yazdırılabilir rapor bulunur.",
    "devlens.overviewCaption":"Örnek verilerle portfolyo özeti",
    "devlens.evidenceCaption":"Örnek verilerle depo bulguları ve puan dökümü",
    "devlens.arch":"MİMARİ",
    "devlens.archTitle":"Kural tabanlı puanlama ve isteğe bağlı yapay zekâ yorumu",
    "devlens.archCopy":"Next.js arayüzü, FastAPI’den gelen analiz ilerlemesini anlık gösterir. Sunucu, herkese açık GitHub verilerini sürümlenmiş kurallarla değerlendirir ve uyumlu sonuçları PostgreSQL’de saklar. OpenRouter veya Gemini bulguları açıklayabilir ve bir sonraki proje için öneri sunabilir. Yapay zekâ sağlayıcısı hata verirse analiz ve puan erişilebilir kalır.",
    "devlens.workspaceTitle":"GitHub bağlantılı çalışma alanı",
    "devlens.workspaceCopy":"Herkese açık profilleri oturum açmadan analiz edebilirsiniz. GitHub ile giriş yaptığınızda puan geçmişinizi görebilir, profilleri kaydedebilir ve eylem planınıza dönebilirsiniz.",
    "devlens.example":"DevLens raporumu gör",
    "notfound.kicker":"404 / BULUNAMADI", "notfound.title":"Bu sayfa bulunamadı.", "notfound.copy":"Aradığınız sayfa kaldırılmış veya başka bir adrese taşınmış olabilir.", "notfound.back":"Ana sayfaya dön →", "alt.ai":"Akış halindeki yanıtı, atıfları ve kaynak panelini gösteren AI Search Engine ekranı", "alt.budget":"BütçeDostum giriş ekranı", "alt.churn":"Sözleşme türüne göre müşteri kaybı oranlarını karşılaştıran sütun grafik", "alt.portfolio":"Barış Sürkit’in kişisel portfolyo sitesi",
    "alt.devlens":"Portfolyo puanını ve depo verilerini gösteren DevLens sonuç ekranı",
    "alt.devlensEvidence":"Bulguları ve puanlama ölçütlerini gösteren DevLens depo ayrıntıları",
    "alt.impostra":"Altı örnek oyuncu ve gizli rol kartıyla Impostra gece turu",
  };
  const applyLanguage = () => {
    const isTurkish = language === "tr";
    root.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((el) => { if (isTurkish && tr[el.dataset.i18n]) el.textContent = tr[el.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-content]").forEach((el) => { if (isTurkish && tr[el.dataset.i18nContent]) el.content = tr[el.dataset.i18nContent]; });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => { if (isTurkish && tr[el.dataset.i18nAlt]) el.alt = tr[el.dataset.i18nAlt]; });
    const titleKey = document.querySelector("title[data-i18n]")?.dataset.i18n;
    if (isTurkish && titleKey && tr[titleKey]) document.title = tr[titleKey];
    if (isTurkish && document.querySelector("title[data-page-title='meta.title']")) document.title = tr["meta.homeTitle"];
    if (nav) nav.setAttribute("aria-label", isTurkish ? "Ana navigasyon" : "Main navigation");
    if (menuButton) menuButton.textContent = isTurkish ? "Menü" : "Menu";
    const skip = document.querySelector(".skip-link"); if (skip) skip.textContent = isTurkish ? "İçeriğe geç" : "Skip to content";
    const isDark = root.dataset.theme === "dark";
    if (themeButton) themeButton.setAttribute("aria-label", isTurkish ? (isDark ? "Açık temaya geç" : "Koyu temaya geç") : (isDark ? "Switch to light theme" : "Switch to dark theme"));
    const themeIcon = document.querySelector("[data-theme-icon]"); if (themeIcon) themeIcon.textContent = isDark ? "☀" : "☾";
    if (languageButton) { languageButton.textContent = isTurkish ? "EN" : "TR"; languageButton.lang = isTurkish ? "en" : "tr"; languageButton.setAttribute("aria-label", isTurkish ? "Switch to English" : "Switch to Turkish"); }
  };
  themeButton?.addEventListener("click", () => { const theme = root.dataset.theme === "dark" ? "light" : "dark"; root.dataset.theme = theme; writeStorage("portfolio-theme", theme); if (themeColor) themeColor.content = theme === "dark" ? "#101419" : "#f7f8f9"; applyLanguage(); });
  languageButton?.addEventListener("click", () => { writeStorage("portfolio-language", language === "en" ? "tr" : "en"); location.reload(); });
  menuButton?.addEventListener("click", () => { const open = nav?.classList.toggle("open") || false; menuButton.setAttribute("aria-expanded", String(open)); });
  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => { nav.classList.remove("open"); menuButton?.setAttribute("aria-expanded", "false"); }));
  applyLanguage();
})();
