import { Bulletin } from "./types";

export const PRESET_BULLETINS: Bulletin[] = [
  {
    date: "07.07.2026",
    gazetteTitle: "Giyilebilir Sağlık Teknolojileri ve Kişisel Verilerin İşlenmesi Yönetmeliği",
    gazetteSummary: "Sağlık Bakanlığı ile KVKK'nın ortaklaşa hazırladığı ve bugün Resmî Gazete'de yayımlanan yönetmelikle, akıllı saat, sağlık bileklikleri ve giyilebilir medikal cihazların topladığı biyometrik verilerin işlenmesi ve saklanması kuralları netleşti. Yargıtay'ın biyometrik veri hırsızlığına yönelik ağır ceza kararı emsal oluştururken, Rekabet Kurumu'nun online sağlık platformlarına dair soruşturması sonuçlandı.",
    gazetteDetails: {
      kanun: {
        status: "empty",
        title: "Kanun Yayımlanmamıştır",
        summary: "Bugün Resmi Gazete'de yayımlanmış yeni bir Kanun bulunmamaktadır."
      },
      kararname: {
        status: "published",
        title: "Cumhurbaşkanlığı Kararnamesi No: 145 - Sağlık Teknolojileri Enstitüsü Kurulması",
        summary: "Biyoteknoloji, medikal cihazlar ve yapay zeka destekli teşhis yazılımlarının Ar-Ge çalışmalarını yürütmek üzere Sağlık Bakanlığı'na bağlı 'Sağlık Teknolojileri Enstitüsü' kuruldu."
      },
      yonetmelikTuzuk: {
        status: "published",
        title: "Giyilebilir Sağlık Cihazları ve Akıllı Sensörlerin Veri Güvenliği Yönetmeliği",
        summary: "Tüketicilere yönelik satılan akıllı saat ve bilekliklerin topladığı kalp ritmi, uyku düzeni ve kandaki oksijen seviyesi gibi hassas nitelikli kişisel sağlık verilerinin yurt dışına aktarılmasına sıkı sınırlar getirildi."
      },
      tebligKarar: {
        status: "published",
        title: "TÜBİTAK Sağlıkta Dijital Dönüşüm Projeleri Çağrısı",
        summary: "Sağlık sektöründe yapay zeka tabanlı erken teşhis, uzaktan hasta takibi ve robotik cerrahi teknolojileri geliştirecek konsorsiyumlara 10 milyon TL'ye kadar destek verileceği açıklandı."
      },
      yargitay: {
        status: "published",
        title: "Yargıtay 12. Ceza Dairesi Emsal Kararı - E. 2026/1412, K. 2026/2205",
        summary: "Yargıtay, bir kullanıcının akıllı saatindeki hassas sağlık verilerini izinsiz olarak ele geçirip sigorta prim oranlarını etkilemek amacıyla kullanan şirketin yöneticilerine 'Kişisel Verileri Hukuka Aykırı Olarak Yayma' suçundan en üst sınırdan ceza verdi."
      },
      kvkk: {
        status: "published",
        title: "KVKK Giyilebilir Cihaz Üreticilerine Yönelik İdari Tedbir Kararı",
        summary: "KVKK, kullanıcıların açık rızasını alırken 'sağlık verilerinin pazarlama amacıyla işlenmesi' seçeneğini zorunlu tutan veya diğer hizmetlerin sunumunu buna bağlayan giyilebilir cihaz üreticilerine idari yaptırım uygulanacağını bildirdi."
      },
      rekabet: {
        status: "published",
        title: "Rekabet Kurulu Online Sağlık ve Randevu Platformları Soruşturma Sonucu",
        summary: "Özel hastane randevularını ve hekim takvimlerini tekelleştirerek diğer sağlık platformlarının pazara girmesini engelleyen dijital platforma yönelik rekabet soruşturması idari para cezasıyla sonuçlandı."
      }
    },
    news: [
      {
        id: "n-07-1",
        title: "ASELSAN ve Hacettepe Üniversitesi, Yapay Zeka Destekli Yerli Solunum Cihazını Tanıttı",
        summary: "Yerli yapay zeka destekli solunum cihazı, hastanın solunum ritmini analiz ederek kişiselleştirilmiş destek sağlıyor.",
        content: `ASELSAN ve Hacettepe Üniversitesi iş birliğiyle geliştirilen yeni nesil yerli solunum cihazı, yapay zeka entegrasyonuyla dünyada bir ilke imza attı. Yoğun bakımdaki hastaların akciğer kapasitelerini ve anlık solunum dirençlerini milisaniyeler içinde ölçen algoritma, hastanın yorulmasını engelleyecek şekilde otomatik hava basıncı ayarlaması yapıyor.\n\nSağlık Bakanlığı onay süreçleri tamamlanan cihazın ilk prototipleri, solunum yetmezliği çeken hastaların iyileşme sürelerini %22 oranında azalttığını kanıtladı. Cihazın tamamen yerli çipler ve yazılım altyapısıyla geliştirildiği, bu sayede yurt dışı bağımlılığını tamamen ortadan kaldırdığı bildirildi.`
      },
      {
        id: "n-07-2",
        title: "Türk Girişimi 'NabızAI' Geliştirdiği Akıllı Kalp Ritim Sensörü İçin FDA Onayı Aldı",
        summary: "NabızAI, giyilebilir medikal teknolojiler alanında küresel düzeyde büyük bir başarıya imza atarak Amerika'dan FDA onayı almayı başardı.",
        content: `Hacettepe Teknokent bünyesinde faaliyet gösteren 'NabızAI' isimli medikal teknoloji start-up'ı, ürettiği ultra ince akıllı kalp ritim sensörü için Amerikan Gıda ve İlaç Dairesi (FDA) onayını aldı. Bu onay, yerli bir giyilebilir medikal yazılımın küresel pazara açılması adına tarihi bir dönüm noktası olarak kabul ediliyor.\n\nSensör, hastaların göğsüne yapıştırılan esnek bir yama şeklinde tasarlanmış olup, yapay zeka algoritmalarıyla aritmi riskini 3 gün önceden tahmin edebiliyor. Girişimin CEO'su, elde edilen yatırımla birlikte önümüzdeki aydan itibaren ABD genelindeki 40 hastanede pilot uygulamaya başlayacaklarını duyurdu.`
      },
      {
        id: "n-07-3",
        title: "Sağlık Bakanlığı, Yapay Zeka Destekli Erken Teşhis Sistemini Aile Sağlığı Merkezlerine Taşıyor",
        summary: "Yapay zeka asistanları, Türkiye genelindeki tüm aile hekimlerinin birinci basamak tanı süreçlerinde karar destek asistanı olarak görev yapacak.",
        content: `Sağlık Bakanlığı Bilgi Sistemleri Genel Müdürlüğü, 'Sağlıkta Yapay Zeka' hamlesi kapsamında yeni bir e-Nabız modülünü hayata geçirdi. Aile Sağlığı Merkezleri'ndeki (ASM) hekimlerin kullanımına sunulan sistem; laboratuvar sonuçları, röntgen filmleri ve kronik hasta geçmişlerini arka planda tarayarak erken aşamadaki riskleri hekime uyarı olarak sunuyor.\n\nÖzellikle akciğer nodülleri, erken evre diyabetik retinopati ve kardiyovasküler risk faktörleri konusunda hekimleri yönlendiren asistan sistem, tamamen KVKK standartlarına uygun şekilde, hasta verilerini dışarıya çıkarmadan çalışıyor. Bakanlık, uygulamanın yıl sonuna kadar 81 ilin tamamında aktifleşeceğini belirtti.`
      }
    ],
    tool: {
      name: "NabızCheck AI",
      description: "Giyilebilir cihazlarınızdan veya tıbbi raporlarınızdan gelen verileri analiz ederek potansiyel kardiyovasküler riskleri ve sağlıklı yaşam önerilerini raporlayan yerli medikal AI asistanı.",
      url: "https://nabizcheck.ai",
      category: "Kişisel Sağlık ve Analiz"
    }
  },
  {
    date: "06.07.2026",
    gazetteTitle: "Ulusal Uzay Programı Teşvikleri ve Siber Savunma Stratejisi",
    gazetteSummary: "Bugünkü Resmî Gazete'de, uzay teknolojileri alanında faaliyet gösteren yerli girişimlere yönelik yeni bir vergi teşviki kanunu yayımlandı. Savunma Sanayii Başkanlığı'nın 'Yapay Zeka Destekli Siber Savunma Altyapı Yönetmeliği' ile kritik altyapılarda milli yazılım kullanımı zorunlu hale getirilirken, Rekabet Kurumu'nun bulut bilişim pazarına yönelik pazar payı sınırlaması kararı dikkat çekti.",
    gazetteDetails: {
      kanun: {
        status: "published",
        title: "7595 Sayılı Uzay Teknolojileri ve Uydu Sistemleri Yatırımlarının Teşviki Kanunu",
        summary: "Türkiye Uzay Ajansı (TUA) koordinasyonunda, uzay ve uydu teknolojileri geliştiren şirketlerin Ar-Ge personeline %100 gelir vergisi stopaj desteği ve uzay sanayiinde kullanılacak ithal bileşenlerde gümrük vergisi muafiyeti sağlandı."
      },
      kararname: {
        status: "published",
        title: "Cumhurbaşkanlığı Kararnamesi No: 144 - Siber Güvenlik Acil Müdahale Başkanlığı",
        summary: "Bilgi Teknolojileri ve İletişim Kurumu bünyesinde 'Siber Güvenlik Acil Müdahale Başkanlığı' adıyla yeni bir birim kuruldu. Birim, ulusal ölçekli siber saldırılarda kriz masasını koordine edecek."
      },
      yonetmelikTuzuk: {
        status: "published",
        title: "Kritik Kamu Altyapılarında Siber Savunma ve Yapay Zeka Entegrasyon Yönetmeliği",
        summary: "Enerji, su, ulaşım ve haberleşme sektörlerindeki kritik sistemlerde AI destekli siber tehdit algılama yazılımlarının kullanılması ve bu yazılımların yerlilik oranının en az %60 olması zorunluluğu getirildi."
      },
      tebligKarar: {
        status: "empty",
        title: "Tebliğ Yayımlanmamıştır",
        summary: "Bugün Resmi Gazete'de teknoloji veya savunma sanayiine dair yeni bir tebliğ yayımlanmamıştır."
      },
      yargitay: {
        status: "empty",
        title: "Yargıtay Emsal Kararı Bulunmamaktadır",
        summary: "Bilişim veya siber suçlar alanında yeni bir Yargıtay emsal kararı bugün yayımlanmamıştır."
      },
      kvkk: {
        status: "published",
        title: "KVKK Bulut Bilişim Veri Güvenliği Rehberi",
        summary: "Kurumların kamu bulutu (public cloud) kullanırken almaları gereken idari ve teknik tedbirleri detaylandıran, sınır ötesi veri transferlerinde güvenli ülkeler listesini güncelleyen yeni rehber yayınlandı."
      },
      rekabet: {
        status: "published",
        title: "Rekabet Kurulu Bulut Hizmetleri Pazar Araştırması Kararı",
        summary: "Büyük ölçekli küresel bulut sağlayıcılarının pazar gücünü kötüye kullanmasını engellemek, yerli bulut sağlayıcılarının rekabet şansını artırmak amacıyla başlatılan sektörel inceleme tamamlanarak yeni kurallar açıklandı."
      }
    },
    news: [
      {
        id: "n-06-1",
        title: "Türkiye'nin İlk Alçak İrtifa Haberleşme Uydusu 'GökTürk-3' Yörüngeye Başarıyla Fırlatıldı",
        summary: "Haberleşme uydusu GökTürk-3, Türkiye'nin uydu tabanlı veri aktarım hızını artıracak ve yerli internet erişimini güçlendirecek.",
        content: `Türkiye'nin tamamen yerli mühendislik imkanlarıyla tasarlanıp üretilen ilk alçak yörünge (LEO) haberleşme uydusu GökTürk-3, dün gece planlanan saatte fırlatıldı ve yörüngesine başarıyla yerleşti. Uydu, kesintisiz ve yüksek hızlı internet erişimini en ücra köşelere bile ulaştırmayı hedefliyor.\n\nSistem, afet durumlarında baz istasyonlarının devre dışı kalması halinde alternatif bir siber omurga görevi görecek. Uydunun tüm kontrol sistemleri, yapay zeka tabanlı otonom yörünge koruma yazılımlarıyla donatıldı.`
      },
      {
        id: "n-06-2",
        title: "Yerli Siber Güvenlik Girişimi 'KalkanAI' 4 Milyon Dolar Yatırım Aldı",
        summary: "Yapay zeka destekli tehdit algılama çözümleri sunan KalkanAI, Avrupa pazarında genişlemek için yeni yatırım turunu tamamladı.",
        content: `Milli siber güvenlik çözümleri geliştiren 'KalkanAI', yapay zeka destekli dinamik güvenlik duvarı ve sıfır güven (Zero Trust) mimarisi üzerine kurulu yazılımlarıyla büyük beğeni topladı. Girişim, İngiltere ve Hollanda merkezli fonların katılımıyla 4 milyon dolarlık Seri A öncesi yatırım aldı.\n\nKalkanAI CEO'su, yatırımın büyük kısmını Avrupa'daki satış ofislerini genişletmek ve bulut tabanlı tehdit analiz modellerini geliştirmek için harcayacaklarını duyurdu.`
      },
      {
        id: "n-06-3",
        title: "Kritik Sanayi Altyapılarında 'MilliKalkan' Yapay Zeka Siber Savunma Sistemi Devreye Alındı",
        summary: "Enerji ve doğalgaz dağıtım hatlarında siber saldırıları önceden sezen milli yapay zeka yazılımı ilk meyvelerini verdi.",
        content: `Enerji ve Tabii Kaynaklar Bakanlığı ile Savunma Sanayii Başkanlığı'nın ortak projesi olan 'MilliKalkan', Türkiye'nin ana doğalgaz ve elektrik iletim hatlarındaki endüstriyel kontrol sistemlerini (SCADA) siber tehditlere karşı korumaya başladı. Sistem, ağ trafiğindeki olağandışı anomali ve sızma girişimlerini yapay zeka asistanıyla anında yakalayıp durduruyor.\n\nİlk test aşamasında sisteme yönelik 12 binden fazla simüle edilmiş saldırıyı sıfır hata ile bertaraf eden MilliKalkan, yakın zamanda diğer kritik kamu tesislerinde de zorunlu kılınacak.`
      }
    ],
    tool: {
      name: "KalkanAudit AI",
      description: "Uygulamalarınızın bulut altyapısını ve API bağlantılarını siber güvenlik açıkları ile KVKK veri sızıntılarına karşı saniyeler içinde analiz eden yerli güvenlik tarayıcısı.",
      url: "https://kalkanaudit.ai",
      category: "Siber Güvenlik ve Bulut Uyum"
    }
  },
  {
    date: "05.07.2026",
    gazetteTitle: "Kripto Varlıklar, Akıllı Sözleşmeler ve Dijital Vergi Entegrasyonu",
    gazetteSummary: "Yayımlanan 7591 sayılı kanun ile kripto varlıkların saklama kuruluşları ve akıllı sözleşmelerin hukuki geçerliliği konusunda kritik düzenlemeler yürürlüğe girdi. Gelir İdaresi Başkanlığı'nın yeni tebliği ile dijital cüzdan işlemlerinde vergilendirme esasları netleştirilirken, Yargıtay'ın blokzincir kayıtlarının delil niteliğine dair yeni kararı emsal oluşturdu.",
    gazetteDetails: {
      kanun: {
        status: "published",
        title: "7591 Sayılı Kripto Varlık ve Akıllı Sözleşme Kanunu",
        summary: "Kripto varlık saklama hizmeti sunan kuruluşların sermaye yeterliliği, lisanslama şartları ve akıllı sözleşmelerin (Smart Contracts) borçlar hukuku kapsamında geçerliliği yasal güvenceye kavuşturuldu. Türkiye'de ilk defa blokzincir üzerindeki kodlar, tarafların önceden mutabık kaldığı bir sözleşme türü olarak kabul edildi."
      },
      kararname: {
        status: "empty",
        title: "Kararname Yayımlanmamıştır",
        summary: "Bugün teknoloji odaklı yeni bir Cumhurbaşkanlığı Kararnamesi yayımlanmamıştır."
      },
      yonetmelikTuzuk: {
        status: "published",
        title: "Kripto Varlık Alım Satım Platformlarının Faaliyet Esasları Yönetmeliği",
        summary: "SPK tarafından yayımlanan yönetmelikle, kripto borsalarının siber güvenlik denetimi, kullanıcı varlıklarının soğuk cüzdanlarda saklanma oranları (%75 zorunlu) ve bağımsız denetim kriterleri belirlendi."
      },
      tebligKarar: {
        status: "published",
        title: "Gelir İdaresi Başkanlığı Dijital Varlık Vergisi Uygulama Tebliği",
        summary: "Kripto varlık işlemlerinden elde edilen kazançların vergilendirilmesinde stopaj oranları ve beyanname usullerini açıklayan tebliğ Resmi Gazete'de yayımlandı."
      },
      yargitay: {
        status: "published",
        title: "Yargıtay Hukuk Genel Kurulu Emsal Kararı - E. 2026/1105, K. 2026/1984",
        summary: "Blokzincir (Blockchain) üzerindeki zaman damgalı verilerin ve transfer kayıtlarının, Hukuk Muhakemeleri Kanunu uyarınca kesin delil başlangıcı sayılması gerektiğine ve taraflar arasında bağlayıcı olduğuna karar verildi."
      },
      kvkk: {
        status: "published",
        title: "KVKK Dağıtık Defter Teknolojileri ve Unutulma Hakkı Duyurusu",
        summary: "KVKK, blokzincir yapılarında kişisel verilerin saklanmasının 'Unutulma Hakkı' çerçevesinde değerlendirilmesine dair rehber yayınladı. Zincir üzerinde kişisel veri tutulması yasaklandı; sadece tek yönlü özet (hash) verilerin tutulabileceği vurgulandı."
      },
      rekabet: {
        status: "empty",
        title: "Rekabet Kurumu Kararı Bulunmamaktadır",
        summary: "Kripto veya blokzincir pazarına yönelik yeni bir rekabet soruşturması kararı açıklanmamıştır."
      }
    },
    news: [
      {
        id: "n-05-1",
        title: "BTK ve TÜBİTAK, Yerli Blokzincir Altyapısı 'UlakZincir' Protokolünü Tanıttı",
        summary: "Kamu işlemlerinin ve akıllı sözleşmelerin güvenle çalıştırılacağı milli blokzincir altyapısı UlakZincir duyuruldu.",
        content: `Bilgi Teknolojileri ve İletişim Kurumu (BTK) ile TÜBİTAK ortaklığında yürütülen 'UlakZincir' projesi resmi lansmanını gerçekleştirdi. Kamu hizmetlerinin daha şeffaf, güvenli ve dağıtık bir yapıda sunulmasını hedefleyen bu ağ, tapu sicilleri, diploma doğrulamaları ve dijital kimlik entegrasyonu için temel altyapıyı oluşturacak.\n\nSistemin dışarıdan manipüle edilemez yapısı ve Türk mühendislerince yazılmış konsensüs protokolü, siber güvenliğimizi üst düzeye taşıyacak.`
      },
      {
        id: "n-05-2",
        title: "Yerli Girişim 'AkıllıKontrat.io' 2 Milyon Dolar Yatırım Alarak Faaliyete Başladı",
        summary: "Şirketlerin sözleşmelerini hukuka uygun akıllı kontratlara dönüştüren yerli girişim ilk yatırım turunu kapattı.",
        content: `Yeni Kripto Yasası'nın sunduğu hukuki güvenceden yararlanan 'AkıllıKontrat.io' girişimi, şirketlerin standart PDF sözleşmelerini blokzincir üzerinde otomatik çalışan akıllı kontrat kodlarına dönüştürüyor. Girişim, yerli ve yabancı melek yatırımcılardan 2 milyon dolar tohum yatırım aldı.\n\nAkıllıKontrat.io kurucusu, Türk Ticaret Kanunu ve Borçlar Kanunu kurallarının sisteme önceden kodlandığını, böylece usul veya şekil şartı eksikliklerinden doğan geçersizlik durumlarının en baştan engellendiğini belirtti.`
      },
      {
        id: "n-05-3",
        title: "Dijital Türk Lirası Faz-2 Testlerinde Akıllı Sözleşme Entegrasyonu Başarıyla Tamamlandı",
        summary: "Merkez Bankası, dijital para biriminin programlanabilir ödeme testlerini başarıyla gerçekleştirdiğini bildirdi.",
        content: `Türkiye Cumhuriyet Merkez Bankası (TCMB) öncülüğünde yürütülen Dijital Türk Lirası çalışmalarında ikinci aşama tamamlandı. Son testlerde, programlanabilir ödemeler ve akıllı sözleşme entegrasyonu başarıyla test edildi.\n\nBu teknoloji sayesinde, örneğin bir e-ticaret siparişi teslim edildiğinde veya bir gayrimenkul satışı tapuda tescillendiğinde, ödemeler herhangi bir aracıya gerek kalmaksızın otomatik olarak ve saniyeler içinde tamamlanabiliyor. Faz-3 çalışmalarının genişletilmiş pilot kullanıcı gruplarıyla devam edeceği açıklandı.`
      }
    ],
    tool: {
      name: "UlakCheck AI",
      description: "Akıllı sözleşmelerinizi (Smart Contracts) siber güvenlik açıkları ve Türk Borçlar Kanunu uyumluluğu açısından tarayan, otomatik rapor hazırlayan yerli denetim aracı.",
      url: "https://ulakcheck.ai",
      category: "Blokzincir ve Sözleşme Denetimi"
    }
  },
  {
    date: "04.07.2026",
    gazetteTitle: "Yapay Zeka Telif ve Fikri Mülkiyet Düzenlemesi",
    gazetteSummary: "Resmî Gazete'de yayımlanan 7492 sayılı Cumhurbaşkanlığı Kararnamesi ile üretken yapay zeka modellerinin eğitiminde kullanılan veri setlerinin telif hakları hususunda yeni esaslar belirlendi. Kararname uyarınca, telif hakkı sahiplerine yapay zeka modellerinden opt-out (hariç kalma) hakkı tanınırken, adil kullanım kapsamı yeniden tanımlandı. Yargıtay Hukuk Genel Kurulu'nun son kararına atıfta bulunulan yönetmelikle, AI tarafından üretilen eserlerin tescil edilebilirlik sınırları kesinleştirildi.",
    gazetteDetails: {
      kanun: {
        status: "published",
        title: "7582 Sayılı Dijital Dönüşüm ve Ulusal Yapay Zeka Teşvik Kanunu",
        summary: "Türkiye'nin yapay zeka alanında kendi kendine yetebilmesini hedefleyen tarihi kanun Resmi Gazete'de yürürlüğe girdi! Yerli dil modelleri geliştiren girişimlere %100 kurumlar vergisi muafiyeti, süper bilgisayar işlemci ithalatında gümrük vergisi muafiyeti ve milli güvenlik kriterlerine uyumlu sistemlere öncelikli kamu alımı garantisi getirildi. Bu kanun, Türkiye'yi bölgenin yapay zeka üssü haline getirecek devrim niteliğinde bir adımdır."
      },
      kararname: {
        status: "published",
        title: "Cumhurbaşkanlığı Kararnamesi No: 142 - Milli Yapay Zeka Güvenlik Direktörlüğü Kuruluşu",
        summary: "Cumhurbaşkanlığı bünyesinde doğrudan Cumhurbaşkanına bağlı 'Milli Yapay Zeka Güvenlik Direktörlüğü' kuruldu. Direktörlük, kritik altyapılarda kullanılan algoritmaların ulusal güvenlik denetimini yapacak, siber savunmada yapay zeka entegrasyonunu yönetecek ve her yıl Ulusal Yapay Zeka Stratejik Raporu'nu hazırlayacak."
      },
      yonetmelikTuzuk: {
        status: "published",
        title: "Yapay Zeka Destekli Otonom Sistemlerin Tescil ve Güvenlik Sorumluluğu Yönetmeliği",
        summary: "Ulaştırma ve Sanayi Bakanlığı tarafından ortaklaşa hazırlanan yönetmelikle, otonom teslimat araçları, endüstriyel robotlar ve insansız hava araçlarının algoritmik kusurlarından kaynaklanan kazalarda sorumluluk dağılımı netleştirildi."
      },
      tebligKarar: {
        status: "published",
        title: "Girişim Sermayesi Yatırım Fonları Tebliği (III-52.1.b) Değişikliği",
        summary: "SPK tarafından yayımlanan tebliğ değişikliğiyle, girişim sermayesi fonlarının en az %15'ini yapay zeka ve derin teknoloji girişimlerine yatırma zorunluluğu getirildi."
      },
      yargitay: {
        status: "published",
        title: "Yargıtay 11. Hukuk Dairesi Emsal Kararı - E. 2026/1024, K. 2026/1842",
        summary: "Yapay zeka asistanları tarafından otomatik olarak oluşturulan ve onaylanan sözleşmelerin geçerliliğine dair emsal karar verildi: 'Kullanıcının önceden onayladığı parametreler dahilinde yapay zeka tarafından irade beyanı oluşturulması halinde, sözleşme tarafları bağlar ve hukuki sorumluluk yapay zekayı kullanan gerçek veya tüzel kişiye aittir.'"
      },
      kvkk: {
        status: "published",
        title: "KVKK Büyük Dil Modelleri Veri İşleme Tebliği",
        summary: "KVKK, büyük dil modellerinin eğitimi için Türkçe veri setlerinin taranmasını açık rızadan muaf tutan 'meşru menfaat' istisnasını daralttı ve veri güvenliği kriterlerini sıkılaştırdı."
      },
      rekabet: {
        status: "published",
        title: "Rekabet Kurumu Yapay Zeka Pazar Araştırması",
        summary: "Rekabet Kurumu, dijital platformların yapay zeka algoritmalarıyla fiyat birliği (algoritmik kartel) oluşturmasını engelleyici yeni denetim rehberini ve pazar araştırması raporunu yayımladı."
      }
    },
    news: [
      {
        id: "n1-1",
        title: "TÜBİTAK BİLGEM, Türkçe Büyük Dil Modeli 'Yazgan'ın Açık Kaynak Sürümünü Yayınladı",
        summary: "Türkiye'nin tamamen yerli verilerle eğitilen ilk büyük Türkçe dil modeli Yazgan, araştırmacıların ve yerel girişimlerin kullanımına sunuldu. 35 milyar parametreye sahip olan model, Türkçe dil yapısı, deyimleri ve hukuki literatürü anlama konusunda rakipsiz skorlar elde etti.",
        content: `TÜBİTAK BİLGEM bünyesinde geliştirilen "Yazgan" isimli Türkçe Büyük Dil Modeli, Türkçe doğal dil işleme süreçlerinde devrim niteliğinde bir adım olarak nitelendiriliyor. Yerli mühendisler tarafından derlenen 1 trilyon kelimelik Türkçe veri kümesiyle eğitilen model, akademik ve ticari araştırmalar için tamamen ücretsiz ve açık kaynak olarak yayınlandı.

Modelin en güçlü yönü, Türk hukuk sistema, tıp literatürü ve resmi yazışma kurallarına olan benzersiz adaptasyonudur. Yapılan kıyaslama testlerinde Yazgan, genel amaçlı küresel modelleri Türkçe anlama, özetleme ve hukuki metin analizi konularında geride bırakmayı başardı.

Bu gelişme, Türkiye'deki start-up'ların ve finans kuruluşlarının verilerini yurt dışına çıkarmadan, kendi sunucularında yüksek güvenlikli yapay zeka çözümleri geliştirmesinin önünü açıyor. TÜBİTAK, modelin daha hafif mobil sürümlerinin de yakında duyurulacağını belirtti.`
      },
      {
        id: "n1-2",
        title: "Kişisel Verileri Koruma Kurumu (KVKK), Yapay Zeka Geliştiricileri İçin Yeni Rehber Yayınladı",
        summary: "KVKK, yapay zeka sistemlerinde veri işleme ilkelerine dair kapsamlı bir tebliğ hazırlayarak yürürlüğe koydu. Yeni rehber, özellikle sentetik veri üretimi ve kullanıcı girdilerinin model eğitiminde saklanmasına sert sınırlar getiriyor.",
        content: `Kişisel Verileri Koruma Kurumu (KVKK), son dönemde yaygınlaşan üretken yapay zeka sistemlerinin kişisel verileri ihlal etmesini önlemek amacıyla beklenen Yapay Zeka Veri İşleme İlkeleri Rehberi'ni yayımladı. Resmi Gazete'de de duyurulan tebliğ, Türkiye'deki tüm yapay zeka geliştiricilerini bağlıyor.

Rehbere göre, kullanıcıların chat arayüzlerine girdikleri kişisel veriler, açık rıza alınmadan hiçbir yapay zeka modelinin eğitiminde kullanılamayacak. Ayrıca, veri gizleme (anonymization) süreçlerinde geleneksel yöntemlerin yetersiz kaldığı belirtilerek, yapay zekaya özel diferansiyel gizlilik (differential privacy) standartları zorunlu kılındı.

Sektör temsilcileri, bu rehberin uyum süreçlerini zorlaştırabileceğini ancak yerli yapay zeka ekosisteminde kullanıcı güvenini artırarak uzun vadede çok daha sağlıklı bir büyüme sağlayacağını öngörüyor. Kurallara uymayan şirketlere uygulanacak idari para cezaları da güncellendi.`
      },
      {
        id: "n1-3",
        title: "AB Yapay Zeka Yasası (AI Act) Resmi Olarak Yürürlüğe Girdi: Yerli İhracatçıları Neler Bekliyor?",
        summary: "Avrupa Birliği'nin sınır ötesi etkiye sahip yeni AI Act düzenlemesi, AB ülkelerine ihracat yapan Türk teknoloji şirketleri için de zorunlu hale geldi. Yüksek riskli yapay zeka kategorisine giren uygulamalar için katı denetimler ve sertifikasyon süreçleri başlıyor.",
        content: `Avrupa Birliği'nin dünya genelinde standart belirleyici nitelikteki mevzuatı AI Act (Yapay Zeka Yasası), geçiş sürecinin tamamlanmasıyla resmi olarak tam kapsamlı uygulanmaya başlandı. Düzenleme sadece AB merkezli şirketleri değil, AB pazarına servis sunan tüm küresel ve Türk teknoloji girişimlerini de kapsıyor.

Sistemleri risk seviyelerine göre ayıran yasada, özellikle insan kaynakları, kredi skorlama, biyometrik tanımlama ve kritik altyapılarda kullanılan yapay zekalar 'Yüksek Riskli' olarak sınıflandırıldı. Türk yazılım ihracatçılarının AB pazarına ürün sunabilmesi için bağımsız denetimlerden geçmesi ve CE uygunluk işareti alması zorunlu tutuluyor.

Yazılım Sanayicileri Derneği (YASAD), Türk şirketlerinin bu yeni mevzuat duvarına çarpmaması için acil danışmanlık masaları kurduklarını açıkladı. Yapay zekaya dayalı ihracat yapan firmalarımızın veri yönetişimi ve şeffaflık raporlamalarını en baştan AI Act uyumlu tasarlamaları hayati önem taşıyor.`
      }
    ],
    tool: {
      name: "TarihAsistanı AI",
      description: "Türk tarih arşivlerini ve Osmanlıca belgeleri tarayarak günümüz Türkçesine çeviren, dönemin olaylarını sosyo-ekonomik bağlamıyla analiz eden, Türk yapay zeka girişimi tarafından geliştirilmiş son derece hassas bir dil modeli.",
      url: "https://tarihasistani.ai",
      category: "Eğitim ve Kültürel Analiz"
    }
  },
  {
    date: "03.07.2026",
    gazetteTitle: "Kamuda Yapay Zeka Kullanımı ve Etik İlkeler Genelgesi",
    gazetteSummary: "T.C. Cumhurbaşkanlığı Dijital Dönüşüm Ofisi tarafından hazırlanan ve Resmi Gazete'de yayımlanan yeni genelge ile kamuda yapay zeka kullanım standartları yürürlüğe girdi. Genelgeye göre kamu kurumlarında kullanılacak tüm karar destek sistemlerinin 'açıklanabilir yapay zeka' (XAI) mimarisine sahip olması şart koşuldu. Kararlarda vatandaş aleyhine oluşabilecek algoritmik yanlılıkların önüne geçilmesi hedefleniyor.",
    gazetteDetails: {
      kanun: {
        status: "empty",
        title: "Kanun Yayımlanmamıştır",
        summary: "Bugün Resmi Gazete'de yayımlanmış yeni bir Kanun bulunmamaktadır."
      },
      kararname: {
        status: "empty",
        title: "Cumhurbaşkanlığı Kararnamesi Yayımlanmamıştır",
        summary: "Bugün Resmi Gazete'de yapay zeka veya teknoloji odaklı yeni bir Cumhurbaşkanlığı Kararnamesi yayımlanmamıştır."
      },
      yonetmelikTuzuk: {
        status: "published",
        title: "Kamu Kurum ve Kuruluşlarında Açıklanabilir Yapay Zeka (XAI) Kullanım Yönetmeliği",
        summary: "Kamu hizmetlerinin dijitalleşmesinde kullanılan algoritmik karar sistemlerinin kararlarını insan denetçilere gerekçelendirmesini zorunlu kılan yönetmelik yürürlüğe girdi."
      },
      tebligKarar: {
        status: "published",
        title: "TÜBİTAK Sanayi Doktora Programı Yapay Zeka Destek Tebliği",
        summary: "Sanayi ve Teknoloji Bakanlığı, yapay zeka alanında doktora yapan öğrencilerin istihdamını %80 oranında hibe ile destekleyen yeni tebliği yayımladı."
      },
      yargitay: {
        status: "empty",
        title: "Yargıtay Emsal Kararı Yayımlanmamıştır",
        summary: "Bugün yapay zeka, fikri mülkiyet veya bilişim hukuku alanında yeni bir Yargıtay emsal kararı yayımlanmamıştır."
      },
      kvkk: {
        status: "published",
        title: "KVKK Büyük Dil Modelleri (LLM) İçin Şeffaflık ve Anonimleştirme İlke Kararı",
        summary: "Kişisel Verileri Koruma Kurulu, yapay zeka modellerinin veri kazıma (scraping) yöntemleriyle kişisel verileri işlemesini kısıtlayan ve veri sahiplerine silme talebi hakkı getiren ilke kararını duyurdu."
      },
      rekabet: {
        status: "empty",
        title: "Rekabet Kurumu Kararı Bulunmamaktadır",
        summary: "Bugün Rekabet Kurumu tarafından yayımlanmış yapay zeka odaklı yeni bir kurul kararı veya duyuru bulunmamaktadır."
      }
    },
    news: [
      {
        id: "n2-1",
        title: "Yerli Girişim 'HukukGPT' Barolar Birliği Onaylı Sürümünü Tanıttı",
        summary: "Türk hukuk literatürü, kanunlar ve emsal kararlar üzerinde eğitilen yerli yapay zeka asistanı HukukGPT, avukatların dava dosyası hazırlama sürelerini %70 oranında kısaltmayı başardı. Sistem sadece baro kartına sahip doğrulanmış hukukçulara açıldı.",
        content: `Türkiye'nin hukuk alanındaki en iddialı yapay zeka projesi olan 'HukukGPT', Türkiye Barolar Birliği (TBB) ile yapılan iş birliği protokolünün ardından avukatların kullanımına açıldı. Sistem, Türkiye'deki tüm yürürlükteki kanunlar, yönetmelikler ve milyonlarca Yargıtay emsal kararını anlık olarak tarayabiliyor.

Geliştirici ekip, sistemin kesinlikle avukatın yerine karar vermediğini, aksine bir davadaki risk analizlerini, gözden kaçabilecek usul hatalarını ve en güçlü emsal kararları saniyeler içinde raporlayan bir karar destek asistanı olduğunu vurguluyor.

Güvenlik standartları gereği, sisteme yüklenen hiçbir dava dilekçesi veya müvekkil bilgisi modelin genel eğitiminde kullanılmıyor ve tamamen izole bulut sunucularında şifreli olarak tutuluyor. HukukGPT'nin yakın zamanda adliye entegrasyonları için de test edileceği belirtildi.`
      },
      {
        id: "n2-2",
        title: "Türkiye Yapay Zeka İnisiyatifi (TRAI), 2026 Girişimler Haritasını Açıkladı",
        summary: "Yayınlanan yeni haritaya göre Türkiye'deki aktif yapay zeka girişimi sayısı geçen yıla göre %45 artarak 420'ye ulaştı. Doğal dil işleme ve görüntü analizi en çok dikey barındıran alanlar oldu.",
        content: `Türkiye Yapay Zeka İnisiyatifi (TRAI), her yıl geleneksel olarak hazırladığı Türkiye Yapay Zeka Girişimleri Haritası'nın 2026 yılı versiyonunu kamuoyuyla paylaştı. Harita, yerli teknoloji ekosisteminin yapay zeka odaklı dönüşümünü gözler önüne seriyor.

Bu yıl haritaya eklenen 130 yeni girişimle birlikte toplam sayı 420'ye yükseldi. En büyük büyüme üretken yapay zeka, müşteri analitiği ve tarımsal yapay zeka dikeylerinde gözlendi. İstanbul ve Ankara, girişimlerin %85'ine ev sahipliği yapmaya devam ediyor.

Yayınlanan raporda, yerli yapay zeka girişimlerinin küresel yatırım alma oranlarının da arttığı, özellikle Orta Doğu ve Doğu Avrupa pazarlarına yönelik ciddi bir yazılım ihracatı potansiyeli oluştuğu belirtildi. En büyük engel ise nitelikli yapay zeka mühendisi kaynağındaki küresel rekabet olarak öne çıkıyor.`
      },
      {
        id: "n2-3",
        title: "TÜBİTAK ULAKBİM, Yapay Zeka Süper Bilgisayar Altyapısını İki Katına Çıkarıyor",
        summary: "Ulusal akademik yapay zeka araştırmalarını desteklemek amacıyla kurulan 'TRUBA' süper bilgisayar kümesine yeni nesil Tensor işlemciler eklendi. Bu yatırım yerli LLM çalışmalarını hızlandıracak.",
        content: `TÜBİTAK Ulusal Akademik Ağ ve Bilgi Merkezi (ULAKBİM), Türkiye'nin en güçlü hesaplama altyapısı olan TRUBA (Türk Ulusal Bilimsel Hesaplama Gridi) bünyesindeki yapay zeka süper bilgisayar kümesini ciddi bir yatırımlarla genişlettiğini duyurdu.

Yeni eklenen GPU üniteleriyle hesaplama kapasitesi saniyede petaflop seviyelerine ulaştı. Bu genişleme, özellikle büyük dil modelleri eğitmek isteyen yerli üniversiteler ve TÜBİTAK ekipleri için kritik bir darboğazı ortadan kaldırıyor.

Süper bilgisayar altyapısı, sadece devlet projelerine değil, yenilikçi yapay zeka fikri olan ve TRUBA komitesi tarafından onaylanan teknoloji start-up'larına da ücretsiz hesaplama süresi (compute credits) olarak tahsis edilecek.`
      }
    ],
    tool: {
      name: "MedikalRapor AI",
      description: "Hekimlerin laboratuvar sonuçları, radyolojik görüntüler ve epikriz raporlarını yükleyerek saniyeler içinde Türkçe özet tanı olasılıkları ve tedavi alternatifleri almasını sağlayan, Sağlık Bakanlığı onaylı medikal yapay zeka aracı.",
      url: "https://medikalrapor.ai",
      category: "Sağlık ve Tanı Destek"
    }
  },
  {
    date: "02.07.2026",
    gazetteTitle: "Yapay Zeka Destekli Otonom Cihazların Güvenlik Sorumluluğu Yönetmeliği",
    gazetteSummary: "Ulaştırma ve Altyapı Bakanlığı tarafından yürürlüğe konan yeni yönetmelikle, otonom teslimat robotları ve sürücüsüz araçların karıştığı kazalarda hukuki sorumluluğun paydaşlar arasındaki dağılımı yasal zemine oturtuldu. Yönetmelik, otonom sürüş sistemini geliştiren yazılım üreticisine ve işletmeci firmaya kademeli kusur oranları öngörüyor.",
    gazetteDetails: {
      kanun: {
        status: "empty",
        title: "Kanun Yayımlanmamıştır",
        summary: "Bugün Resmi Gazete'de yayımlanmış yeni bir Kanun bulunmamaktadır."
      },
      kararname: {
        status: "published",
        title: "Cumhurbaşkanlığı Kararnamesi No: 141 - Ulusal Kuantum ve Yapay Zeka Strateji Belgesi",
        summary: "Türkiye'nin 2026-2030 kuantum hesaplama ve yapay zeka yol haritasını çizen strateji belgesi Resmi Gazete'de yayımlanarak yürürlüğe girdi."
      },
      yonetmelikTuzuk: {
        status: "published",
        title: "Bilişim Sektöründe Yüksek Riskli Yapay Zeka Yazılımlarının Sertifikasyon Yönetmeliği",
        summary: "Sağlık, finans ve savunma gibi yüksek riskli alanlarda yapay zeka tabanlı yazılım üreten firmaların bağımsız akredite kurumlardan denetim geçirmesini zorunlu kılan yönetmelik yayınlandı."
      },
      tebligKarar: {
        status: "published",
        title: "Kosgeb KOBİ-GEL Yapay Zeka Entegrasyon Destek Kararı",
        summary: "Cumhurbaşkanı Kararı ile KOBİ'lerin iş süreçlerine yapay zeka entegre etmesini desteklemek amacıyla işletme başına 1.5 milyon TL'ye kadar hibe kredisi sağlanmasına karar verildi."
      },
      yargitay: {
        status: "published",
        title: "Yargıtay 4. Hukuk Dairesi - Yapay Zeka Görsel Üretimi Telif Kararı",
        summary: "Yargıtay, bir reklam ajansının yapay zeka kullanarak ürettiği görsel tasarımların özgünlük ve yaratıcı insan emeği taşımaması gerekçesiyle FSEK kapsamında telif hakkı korumasından yararlanamayacağına karar verdi."
      },
      kvkk: {
        status: "empty",
        title: "KVKK Duyurusu Bulunmamaktadır",
        summary: "Bugün Kişisel Verileri Koruma Kurumu (KVKK) tarafından yayımlanmış yeni bir veri ihlali veya kurul kararı bulunmamaktadır."
      },
      rekabet: {
        status: "published",
        title: "Rekabet Kurumu - Yapay Zeka Destekli Dinamik Fiyatlandırma Kararı",
        summary: "Rekabet Kurumu, online perakende platformlarının yapay zeka algoritmalarıyla anlık fiyat koordinasyonu kurarak tüketicileri zarara uğratması nedeniyle soruşturma açıldığını duyurdu."
      }
    },
    news: [
      {
        id: "n3-1",
        title: "Yerli Tarım Yapay Zekası 'HasatAI' Çiftçilere Ücretsiz Sunulmaya Başladı",
        summary: "Drone görüntüleri ve meteorolojik verileri harmanlayan HasatAI, tarlalardaki rekolte düşüşünü ve hastalık riskini yapay zekayla önceden tahmin ediyor. Tarım ve Orman Bakanlığı iş birliğiyle tüm üreticilerin kullanımına açıldı.",
        content: `Türk mühendisler tarafından geliştirilen yerli agritech girişimi 'HasatAI', geleneksel tarım yöntemlerini yapay zeka ile modernize ediyor. Sistem, tarlalar üzerinden çekilen drone fotoğraflarını ve uydu verilerini derin öğrenme modelleriyle analiz ederek rekolte tahmini yapıyor.

HasatAI'ın en dikkat çekici özelliği, tarladaki zararlı böcek veya yaprak hastalıklarını erken aşamada tespit edip çiftçinin cep telefonuna nokta atışı konum ve ilaçlama önerisi göndermesidir. Bu sayede kimyasal ilaç kullanımı %40 oranında azaltılabiliyor.

Tarım ve Orman Bakanlığı ile yapılan iş birliği çerçevesinde, e-Devlet entegrasyonu tamamlanan HasatAI, Çiftçi Kayıt Sistemi'ne (ÇKS) kayıtlı tüm üreticilere ücretsiz olarak sunuluyor. İlk testlerde mısır ve buğday tarlalarında %15 verim artışı sağlandı.`
      },
      {
        id: "n3-2",
        title: "Yükseköğretim Kurulu (YÖK), Üniversitelerde Yapay Zeka Lisans Programlarını Genişletiyor",
        summary: "YÖK Başkanı, 2026-2027 akademik yılından itibaren 15 devlet üniversitesinde daha 'Yapay Zeka Mühendisliği' ve 'Yapay Zeka ve Veri Analitiği' bölümlerinin açılacağını müjdeledi.",
        content: `YÖK, küresel teknoloji trendlerine uyum sağlamak ve Türkiye'nin yapay zeka alanındaki nitelikli insan gücü açığını kapatmak amacıyla radikal bir karar aldı. Önümüzdeki akademik yıldan itibaren yapay zeka odaklı lisans ve önlisans programları Türkiye geneline yayılıyor.

Açıklamaya göre, köklü devlet üniversitelerinin yanı sıra Anadolu'daki çeşitli tematik üniversitelerde de Yapay Zeka Mühendisliği bölümleri kurulacak. Ayrıca meslek yüksekokullarında 'Yapay Zeka Operatörlüğü' gibi pratik becerilere odaklanan 2 yıllık programlar açılacak.

Müfredatlar, savunma sanayii ve teknoparklardaki öncü şirketlerin katılımıyla tamamen endüstri odaklı olarak güncellendi. Öğrenciler son sınıflarını doğrudan teknoloji firmalarında uygulamalı staj yaparak tamamlayacaklar.`
      },
      {
        id: "n3-3",
        title: "Türk Yapay Zeka Girişimi 'SesliAsistan' 5 Milyon Dolar Yatırım Aldı",
        summary: "Türkçe ses sentezleme ve çağrı merkezi otomasyonu alanında uzmanlaşan SesliAsistan, İngiltere merkezli bir risk sermayesi fonundan aldığı tohum yatırımla Avrupa pazarına açılıyor.",
        content: `Türkiye'nin ses teknolojileri alanındaki gururu 'SesliAsistan', uluslararası arenada ses getiren bir yatırıma imza attı. Şirket, geliştirdiği benzersiz doğal Türkçe konuşma sentezi ve insan hissi veren çağrı merkezi botlarıyla 5 milyon dolar değerleme üzerinden yatırım aldı.

SesliAsistan'ın teknolojisi, Türkçenin karmaşık fonetik yapısını ve tonlamalarını neredeyse mükemmel bir doğallıkla taklit edebiliyor. Şirket, bu yatırımla birlikte Türkçe modelini geliştirmeyi sürdürürken, Almanca, Fransızca ve İspanyolca dillerine de açılacak.

Girişimin kurucusu, sesli asistan pazarının küresel ölçekte milyarlarca dolarlık bir büyüklüğe ulaştığını belirterek, Türkiye'den çıkan bir derin teknoloji şirketinin de bu pazarda öncü olabileceğini kanıtlamak istediklerini ifade etti.`
      }
    ],
    tool: {
      name: "TasarımKutusu AI",
      description: "Türk KOBİ'lerinin sosyal medya görsellerini, afişlerini ve reklam metinlerini yerel kültürel trendlere ve sektörel şablonlara göre saniyeler içinde otomatik hazırlayan yerli tasarım asistanı.",
      url: "https://tasarimkutusu.ai",
      category: "Tasarım ve Pazarlama"
    }
  }
];
