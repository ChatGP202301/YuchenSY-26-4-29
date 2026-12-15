(() => {
  const copy = {"af": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Naam · Maatskappy · Werk e-posadres", "invalid_whatsapp": "Sluit die internasionale belkode in", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Laai die PDF weer af", "network": "Laai die PDF weer af", "setup": "Laai die PDF weer af", "catalog_unavailable": "Laai die PDF weer af", "done": "Jou katalogus aflaai het begin."}, "az": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Ad və soyad · Şirkət · İş e-poçt ünvanı", "invalid_whatsapp": "Beynəlxalq zəng kodunu da daxil et", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ PDF-i yenidən yüklə", "network": "PDF-i yenidən yüklə", "setup": "PDF-i yenidən yüklə", "catalog_unavailable": "PDF-i yenidən yüklə", "done": "Kataloqunuz yüklənir."}, "be": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Імя · Кампанія · Працоўны адрас электроннай пошты", "invalid_whatsapp": "Уключыць міжнародны нумар", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Сцягнуць PDF зноў", "network": "Сцягнуць PDF зноў", "setup": "Сцягнуць PDF зноў", "catalog_unavailable": "Сцягнуць PDF зноў", "done": "Сцягванне каталога пачалося."}, "bg": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Име · Дружество · Служебен имейл адрес", "invalid_whatsapp": "Включете международния код за набиране", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Изтеглете файла отново", "network": "Изтеглете файла отново", "setup": "Изтеглете файла отново", "catalog_unavailable": "Изтеглете файла отново", "done": "Изтеглянето на каталога ви започна."}, "bn": {"sending": "…", "fetching": "PDF …", "invalid_submission": "নাম · কোম্পানি · কর্মস্থলের ই-মেইল ঠিকানা", "invalid_whatsapp": "আন্তর্জাতিক ডায়ালিং কোড অন্তর্ভুক্ত করো", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ PDF পুনরায় ডাউনলোড করুন", "network": "PDF পুনরায় ডাউনলোড করুন", "setup": "PDF পুনরায় ডাউনলোড করুন", "catalog_unavailable": "PDF পুনরায় ডাউনলোড করুন", "done": "আপনার ক্যাটালগ ডাউনলোড করা শুরু হয়েছে ।"}, "bs": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Ime i prezime · Kompanija · Poslovna adresa e-pošte", "invalid_whatsapp": "Uključi međunarodni pozivni broj", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Preuzmi PDF ponovo", "network": "Preuzmi PDF ponovo", "setup": "Preuzmi PDF ponovo", "catalog_unavailable": "Preuzmi PDF ponovo", "done": "Preuzimanje kataloga je započelo."}, "cnr": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Ime i prezime · Društvo · poslovna adresa e‑ pošte", "invalid_whatsapp": "Uključi međunarodni kod za biranje", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Preuzmi PDF ponovo", "network": "Preuzmi PDF ponovo", "setup": "Preuzmi PDF ponovo", "catalog_unavailable": "Preuzmi PDF ponovo", "done": "Preuzimanje kataloga je počelo."}, "da": {"sending": "Sender forespørgslen…", "fetching": "Henter kataloget…", "invalid_submission": "Kontrollér oplysningerne og dit samtykke.", "invalid_whatsapp": "Husk landekode", "turnstile": "Gennemfør sikkerhedskontrollen.", "rate_limited": "For mange forsøg. Vent et øjeblik, og prøv igen.", "network": "Kontrollér forbindelsen, og prøv igen.", "setup": "Formularen er midlertidigt utilgængelig.", "catalog_unavailable": "Kataloget er midlertidigt utilgængeligt. Prøv igen senere.", "done": "Download af kataloget er startet."}, "el": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Ονοματεπώνυμο · Εταιρεία · Διεύθυνση ηλεκτρονικού ταχυδρομείου εργασίας", "invalid_whatsapp": "Συμπεριλάβετε τον διεθνή κωδικό κλήσης", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Κατεβάστε ξανά το αρχείο", "network": "Κατεβάστε ξανά το αρχείο", "setup": "Κατεβάστε ξανά το αρχείο", "catalog_unavailable": "Κατεβάστε ξανά το αρχείο", "done": "Η λήψη του καταλόγου σας έχει ξεκινήσει."}, "et": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Nimi · Ettevõte · Töö e-posti aadress", "invalid_whatsapp": "Lisage rahvusvaheline valikukood", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Laadige PDF uuesti alla", "network": "Laadige PDF uuesti alla", "setup": "Laadige PDF uuesti alla", "catalog_unavailable": "Laadige PDF uuesti alla", "done": "Teie kataloogi allalaadimine on alanud."}, "fa": {"sending": "…", "fetching": "PDF …", "invalid_submission": "نام و نام خانوادگی · شرکت · نشانی رایانامۀ کاری", "invalid_whatsapp": "شامل کد تماس بین‌المللی", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ بارگیری مجدد پی‌دی‌اف", "network": "بارگیری مجدد پی‌دی‌اف", "setup": "بارگیری مجدد پی‌دی‌اف", "catalog_unavailable": "بارگیری مجدد پی‌دی‌اف", "done": "بارگیری فهرست شما آغاز شد."}, "ga": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Ainm · Cuideachta · Seoladh ríomhphoist oibre", "invalid_whatsapp": "Cuir an cód diailithe idirnáisiúnta san áireamh", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Íoslódáil an PDF arís", "network": "Íoslódáil an PDF arís", "setup": "Íoslódáil an PDF arís", "catalog_unavailable": "Íoslódáil an PDF arís", "done": "Tá d' íosluchtú catalóige tosaithe."}, "ha": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Suna · Kamfani · Imel na aiki", "invalid_whatsapp": "Haɗa lambar ƙasa", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Sake sauke PDF", "network": "Sake sauke PDF", "setup": "Sake sauke PDF", "catalog_unavailable": "Sake sauke PDF", "done": "An fara sauke kundin."}, "he": {"sending": "…", "fetching": "PDF …", "invalid_submission": "שם מלא · חברה · כתובת דוא״ל בעבודה", "invalid_whatsapp": "כולל את קוד החיוג הבינלאומי", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ הורד את ה- PDF שוב", "network": "הורד את ה- PDF שוב", "setup": "הורד את ה- PDF שוב", "catalog_unavailable": "הורד את ה- PDF שוב", "done": "הורדת הקטלוג שלך החלה."}, "hi": {"sending": "…", "fetching": "PDF …", "invalid_submission": "नाम · कंपनी · कार्य ईमेल पता", "invalid_whatsapp": "अंतर्राष्ट्रीय डायलिंग कोड शामिल करें", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ पीडीएफ फिर से डाउनलोड करें", "network": "पीडीएफ फिर से डाउनलोड करें", "setup": "पीडीएफ फिर से डाउनलोड करें", "catalog_unavailable": "पीडीएफ फिर से डाउनलोड करें", "done": "आपका कैटलॉग डाउनलोड प्रारंभ हो गया है."}, "hr": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Ime i prezime · Tvrtka · Poslovna adresa e-pošte", "invalid_whatsapp": "Uključite međunarodni pozivni broj", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Ponovno preuzmite PDF", "network": "Ponovno preuzmite PDF", "setup": "Ponovno preuzmite PDF", "catalog_unavailable": "Ponovno preuzmite PDF", "done": "Preuzimanje kataloga je započelo."}, "hu": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Név · Társaság · Munkahelyi e-mail cím", "invalid_whatsapp": "A nemzetközi hívókód megadása", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Töltse le újra a PDF-et", "network": "Töltse le újra a PDF-et", "setup": "Töltse le újra a PDF-et", "catalog_unavailable": "Töltse le újra a PDF-et", "done": "A katalógus letöltése megkezdődött."}, "hy": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Անուն · Ընկերություն · Աշխատանքի էլ. փոստ", "invalid_whatsapp": "Տեղադրել միջազգային կոդը", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Ներբեռնել PDF- ը կրկին", "network": "Ներբեռնել PDF- ը կրկին", "setup": "Ներբեռնել PDF- ը կրկին", "catalog_unavailable": "Ներբեռնել PDF- ը կրկին", "done": "Կատալոգի ներբեռնումը սկսվել է։"}, "ka": {"sending": "…", "fetching": "PDF …", "invalid_submission": "სახელი და გვარი · ორგანიზაცია · სამსახურებრივი ელფოსტა", "invalid_whatsapp": "საერთაშორისო კოდის ჩართვა", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ PDF-ის ხელახლა ჩამოტვირთვა", "network": "PDF-ის ხელახლა ჩამოტვირთვა", "setup": "PDF-ის ხელახლა ჩამოტვირთვა", "catalog_unavailable": "PDF-ის ხელახლა ჩამოტვირთვა", "done": "თქვენი კატალოგის ჩამოტვირთვა დაწყებულია."}, "kk": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Аты-жөні · Компания · Жұмыс эл. пошта адресі", "invalid_whatsapp": "Халықаралық нөмірді қосу", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ PDF файлды қайта жүктеп алу", "network": "PDF файлды қайта жүктеп алу", "setup": "PDF файлды қайта жүктеп алу", "catalog_unavailable": "PDF файлды қайта жүктеп алу", "done": "Каталогыңыз жүктеп алынған."}, "ku": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Nav û paşnav · Şirket · E-nameya kar", "invalid_whatsapp": "Koda welêt jî binivîsin", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ PDF careke din daxin", "network": "PDF careke din daxin", "setup": "PDF careke din daxin", "catalog_unavailable": "PDF careke din daxin", "done": "Daxistina katalogê dest pê kir."}, "ky": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Аты-жөнү · Компания · Иш эл. почтасы", "invalid_whatsapp": "Эл аралык телефондук кодду кошуу", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ PDF файлын кайра жүктөп алуу", "network": "PDF файлын кайра жүктөп алуу", "setup": "PDF файлын кайра жүктөп алуу", "catalog_unavailable": "PDF файлын кайра жүктөп алуу", "done": "Каталогунузду жүктөп алуу башталды."}, "lb": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Numm · Firma · Geschäfts-E-Mail-Adress", "invalid_whatsapp": "Internationale Wählcode abezéien", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ PDF nach eng Kéier eroflueden", "network": "PDF nach eng Kéier eroflueden", "setup": "PDF nach eng Kéier eroflueden", "catalog_unavailable": "PDF nach eng Kéier eroflueden", "done": "Äre Katalog-Händler"}, "lt": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Vardas ir pavardė · Bendrovė · Darbo el. pašto adresas", "invalid_whatsapp": "Įtraukti tarptautinį telefono kodą", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Atsisiųskite PDF dar kartą", "network": "Atsisiųskite PDF dar kartą", "setup": "Atsisiųskite PDF dar kartą", "catalog_unavailable": "Atsisiųskite PDF dar kartą", "done": "Katalogo atsisiuntimas prasidėjo."}, "lv": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Vārds un uzvārds · Uzņēmums · Darba e-pasta adrese", "invalid_whatsapp": "Iekļaut starptautisko numuru kodu", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Lejupielādēt PDF vēlreiz", "network": "Lejupielādēt PDF vēlreiz", "setup": "Lejupielādēt PDF vēlreiz", "catalog_unavailable": "Lejupielādēt PDF vēlreiz", "done": "Jūsu kataloga lejupielāde ir sākusies."}, "mk": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Име и презиме · Компанија · Работна е- пошта", "invalid_whatsapp": "Вклучи го меѓународниот код за повикување", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Спушти го PDF-от повторно", "network": "Спушти го PDF-от повторно", "setup": "Спушти го PDF-от повторно", "catalog_unavailable": "Спушти го PDF-от повторно", "done": "Вашиот каталог е симнат."}, "ms": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Nama · Syarikat · Alamat e-mel kerja", "invalid_whatsapp": "Termasuk kod panggilan antarabangsa", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Muat turun PDF lagi", "network": "Muat turun PDF lagi", "setup": "Muat turun PDF lagi", "catalog_unavailable": "Muat turun PDF lagi", "done": "Muat turun katalog anda telah bermula."}, "mt": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Isem · Kumpanija · Indirizz tal-email tax-xogħol", "invalid_whatsapp": "Inkludi l-kodiċi internazzjonali tat-telefon", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Niżżel il-PDF mill-ġdid", "network": "Niżżel il-PDF mill-ġdid", "setup": "Niżżel il-PDF mill-ġdid", "catalog_unavailable": "Niżżel il-PDF mill-ġdid", "done": "Tniżżil tal-katalgu tiegħek beda."}, "no": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Navn · Firma · E-postadresse for arbeid", "invalid_whatsapp": "Ta med den internasjonale retningsnummeret", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Last ned PDF-filen på nytt", "network": "Last ned PDF-filen på nytt", "setup": "Last ned PDF-filen på nytt", "catalog_unavailable": "Last ned PDF-filen på nytt", "done": "Katalogen din er lastet ned."}, "ro": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Nume · Companie · Adresă de e-mail de serviciu", "invalid_whatsapp": "Includeţi codul de apelare internaţional", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Descarcă din nou PDF-ul", "network": "Descarcă din nou PDF-ul", "setup": "Descarcă din nou PDF-ul", "catalog_unavailable": "Descarcă din nou PDF-ul", "done": "Descărcarea catalogului a început."}, "sk": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Meno a priezvisko · Spoločnosť · Pracovná e-mailová adresa", "invalid_whatsapp": "Zahrnúť medzinárodný kód", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Stiahnite si PDF znova", "network": "Stiahnite si PDF znova", "setup": "Stiahnite si PDF znova", "catalog_unavailable": "Stiahnite si PDF znova", "done": "Spustilo sa sťahovanie katalógu."}, "sl": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Ime in priimek · Družba · Službeni e-poštni naslov", "invalid_whatsapp": "Vključite mednarodno klicno kodo", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Ponovno prenesite PDF", "network": "Ponovno prenesite PDF", "setup": "Ponovno prenesite PDF", "catalog_unavailable": "Ponovno prenesite PDF", "done": "Vaš prenos kataloga se je začel."}, "sq": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Emri dhe mbiemri · Kompania · Adresa email në punë", "invalid_whatsapp": "Përfshi kodin ndërkombëtar të telefonatës", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Shkarko", "network": "Shkarko", "setup": "Shkarko", "catalog_unavailable": "Shkarko", "done": "Shkarkimi i katalogut ka filluar."}, "sr": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Име и презиме · Друштво · пословна адреса е‑ поште", "invalid_whatsapp": "Укључи међународни код за бирање", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Преузми PDF поново", "network": "Преузми PDF поново", "setup": "Преузми PDF поново", "catalog_unavailable": "Преузми PDF поново", "done": "Преузимање каталога је почело."}, "sr-me": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Ime i prezime · Društvo · poslovna adresa e‑ pošte", "invalid_whatsapp": "Uključi međunarodni kod za biranje", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Preuzmi PDF ponovo", "network": "Preuzmi PDF ponovo", "setup": "Preuzmi PDF ponovo", "catalog_unavailable": "Preuzmi PDF ponovo", "done": "Preuzimanje kataloga je počelo."}, "sw": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Jina · Kampuni · Anwani ya barua pepe ya kazi", "invalid_whatsapp": "Kujumuisha kimataifa dial code", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Pakua PDF tena", "network": "Pakua PDF tena", "setup": "Pakua PDF tena", "catalog_unavailable": "Pakua PDF tena", "done": "Upakuaji wa katalogi umeanza."}, "ta": {"sending": "…", "fetching": "PDF …", "invalid_submission": "பெயர் · நிறுவனம் · வேலை மின்னஞ்சல் முகவரி", "invalid_whatsapp": "சர்வதேச அழைப்பு குறியீட்டை சேர்", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ PDF ஐ மீண்டும் பதிவிறக்கவும்", "network": "PDF ஐ மீண்டும் பதிவிறக்கவும்", "setup": "PDF ஐ மீண்டும் பதிவிறக்கவும்", "catalog_unavailable": "PDF ஐ மீண்டும் பதிவிறக்கவும்", "done": "உங்கள் அட்டவணை பதிவிறக்கம் தொடங்கியது."}, "tg": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Ному насаб · Корхона · Адреси почтаи электронии корӣ", "invalid_whatsapp": "Рамзи байналмилалии телефонро ворид кунед", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Боркунии дубораи PDF", "network": "Боркунии дубораи PDF", "setup": "Боркунии дубораи PDF", "catalog_unavailable": "Боркунии дубораи PDF", "done": "Боркунии каталог оғоз ёфт."}, "th": {"sending": "…", "fetching": "PDF …", "invalid_submission": "ชื่อและนามสกุล · บริษัท · ที่อยู่อีเมลทำงาน", "invalid_whatsapp": "เพิ่มรหัสโทรระหว่างประเทศ", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ ดาวน์โหลด PDF อีกครั้ง", "network": "ดาวน์โหลด PDF อีกครั้ง", "setup": "ดาวน์โหลด PDF อีกครั้ง", "catalog_unavailable": "ดาวน์โหลด PDF อีกครั้ง", "done": "การดาวน์โหลดแคตตาล็อกของคุณเริ่มขึ้นแล้ว"}, "tk": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Ady we familiýasy · Kompaniýa · Iş e-poçtu adresi", "invalid_whatsapp": "Halkara dial kody goşup", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ PDF'i ýene ýükle", "network": "PDF'i ýene ýükle", "setup": "PDF'i ýene ýükle", "catalog_unavailable": "PDF'i ýene ýükle", "done": "Katalog ýüklenip başlandy."}, "tl": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Pangalan · Kumpanya · Email address sa trabaho", "invalid_whatsapp": "Magsama ng internasyonal na code sa pag-dial", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ I-download muli ang PDF", "network": "I-download muli ang PDF", "setup": "I-download muli ang PDF", "catalog_unavailable": "I-download muli ang PDF", "done": "Ang iyong catalog download ay nagsimula."}, "uk": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Ім’я та прізвище · Компанія · Робоча адреса електронної пошти", "invalid_whatsapp": "Включити міжнародний код", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Звантажити PDF знову", "network": "Звантажити PDF знову", "setup": "Звантажити PDF знову", "catalog_unavailable": "Звантажити PDF знову", "done": "Почалося звантаження вашого каталогу."}, "ur": {"sending": "…", "fetching": "PDF …", "invalid_submission": "نام · کمپنی · کام کا ای میل پتہ", "invalid_whatsapp": "بین الاقوامی ڈائلنگ کوڈ شامل کریں", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ پی ڈی ایف دوبارہ ڈاؤن لوڈ کریں", "network": "پی ڈی ایف دوبارہ ڈاؤن لوڈ کریں", "setup": "پی ڈی ایف دوبارہ ڈاؤن لوڈ کریں", "catalog_unavailable": "پی ڈی ایف دوبارہ ڈاؤن لوڈ کریں", "done": "آپ کا کتلا گ ڈائون لوڈ شروع ہو چکا ہے."}, "zu": {"sending": "…", "fetching": "PDF …", "invalid_submission": "Igama · Inkampani · Idilesi ye-imeyili yomsebenzi", "invalid_whatsapp": "Faka ikhodi yocingo lwamazwe omhlaba", "turnstile": "Cloudflare Turnstile ↻", "rate_limited": "⏳ Landa i-PDF futhi", "network": "Landa i-PDF futhi", "setup": "Landa i-PDF futhi", "catalog_unavailable": "Landa i-PDF futhi", "done": "Ukulanda kwe-catalog yakho kuqalile."}};
  const config = window.YUCHEN_CATALOG_CONFIG || {};
  const form = document.querySelector('[data-catalog-form]');
  if (!form) return;
  const locale = form.dataset.locale || 'en';
  const strings = copy[locale];
  if (!strings || form.dataset.catalogId !== 'laboratory-water-treatment-2026-'+locale || location.pathname.split('/')[1] !== locale) {form.inert=true;return;}
  const interestLabels = {pp:'PP Sediment','gac-udf':'GAC / UDF',cto:'CTO Carbon Block',t33:'T33 Inline',ro:'RO Membrane',uf:'UF Membrane',specialty:'Resin / Specialty Media'};
  const localizedInterestLabels = locale === 'pt'
    ? {pp:'Cartuchos filtrantes para sedimentos (PP)','gac-udf':'GAC / UDF',cto:'Bloco de carvão CTO',t33:'Cartucho T33 em linha',ro:'Membrana RO',uf:'Membrana UF',specialty:'Resinas e meios filtrantes especiais'}
    : interestLabels;
  const laboratoryCatalog = /^laboratory-water-treatment-2026-[a-z]{2,3}(?:-[a-z]{2})?$/.test(form.dataset.catalogId) &&
    form.dataset.catalogId === `laboratory-water-treatment-2026-${locale}`;
  const requestedInterest = new URLSearchParams(location.search).get('interest');
  if (['en', 'pt'].includes(locale) && form.dataset.catalogId === `filter-cartridges-2026-${locale}` && localizedInterestLabels[requestedInterest]) {
    const input = form.querySelector(`input[name="interests"][value="${CSS.escape(requestedInterest)}"]`);
    if (input) input.checked = true;
    const context = document.createElement('p');
    context.dataset.catalogInterestContext = requestedInterest;
    context.className = 'catalog-form-status';
    context.textContent = locale === 'pt'
      ? `Família de produto selecionada: ${localizedInterestLabels[requestedInterest]}. O catálogo completo de cartuchos filtrantes também inclui as restantes famílias listadas.`
      : `Selected product interest: ${localizedInterestLabels[requestedInterest]}. The full Filter Cartridge Catalog also includes the other listed filter families.`;
    form.insertAdjacentElement('beforebegin', context);
  }
  const message = form.querySelector('[data-form-status]');
  const button = form.querySelector('button[type="submit"]');
  const turnstileMount = form.querySelector('[data-turnstile]');
  const retryLink = laboratoryCatalog ? form.querySelector('[data-catalog-retry]') : null;
  let retryUrl;
  let widgetId = null;
  let submissionId = crypto.randomUUID();

  const consent = form.querySelector('.catalog-consent');
  if (consent && !form.querySelector('[data-catalog-data-notice]')) {
    const notice = document.createElement('p');
    notice.dataset.catalogDataNotice = '';
    notice.className = 'catalog-form-status';
    notice.textContent = locale === 'pt'
      ? 'Os dados profissionais de contacto e as informações do projeto que enviar são guardados sem prazo automático de eliminação. O sistema tenta encaminhar os dados por e-mail à equipa comercial da Yuchen Water. Pode pedir a retificação ou eliminação através de expresswater025@gmail.com.'
      : locale === 'ru'
        ? 'Переданные вами деловые контактные данные и сведения о проекте хранятся в закрытом виде без автоматического срока удаления и направляются по электронной почте в отдел продаж Yuchen Water. Вы можете запросить исправление или удаление данных, написав на expresswater025@gmail.com.'
        : 'Your submitted business contact and project information is stored privately without automatic expiry and emailed to Yuchen Water sales. You may request correction or deletion at expresswater025@gmail.com.';
    consent.insertAdjacentElement('afterend', notice);
  }

  const setStatus = (text, state = '') => {
    message.textContent = text;
    message.dataset.state = state;
    message.setAttribute('role', state === 'error' ? 'alert' : 'status');
  };
  const resetStartedAt = () => { form.elements.formStartedAt.value = String(Date.now()); };
  const selectedInterests = () => Array.from(form.querySelectorAll('input[name="interests"]:checked'), input => input.value);
  const plausibleWhatsApp = value => /^\+[0-9][0-9\s().-]{6,24}$/.test(value.trim()) && value.replace(/\D/g, '').length <= 15;
  const firstTouch = () => {
    try { return JSON.parse(sessionStorage.getItem('yuchen_first_touch_v1') || '{}'); }
    catch (error) { return {}; }
  };
  const sourcePage = () => {
    const params = new URLSearchParams(location.search);
    const candidate = params.get('yw_source_page') || params.get('source_page') || location.pathname;
    try {
      const resolved = new URL(candidate, location.origin);
      if (resolved.origin === location.origin && !/[@\\]/.test(resolved.pathname)) return location.origin + resolved.pathname.slice(0, 240);
    } catch (error) { /* Use the current public catalog page. */ }
    return location.origin + location.pathname;
  };
  const configured = Boolean(config.apiBase && config.turnstileSiteKey && !String(config.turnstileSiteKey).startsWith('REPLACE_'));

  const renderTurnstile = () => {
    if (!window.turnstile || widgetId !== null || !turnstileMount) return false;
    widgetId = window.turnstile.render(turnstileMount, {
      sitekey: config.turnstileSiteKey,
      action: 'oem_catalog_download',
      size: 'flexible',
      callback: () => {
        if (message.dataset.state === 'error' && message.textContent === strings.turnstile) setStatus('');
      }
    });
    return true;
  };

  resetStartedAt();
  if (!configured) {
    button.disabled = true;
    setStatus(strings.setup, 'setup');
  } else if (!renderTurnstile()) {
    const poll = window.setInterval(() => {
      if (renderTurnstile()) window.clearInterval(poll);
    }, 250);
    window.setTimeout(() => window.clearInterval(poll), 60000);
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!configured) return setStatus(strings.setup, 'error');
    if (!form.checkValidity() || (!laboratoryCatalog && !selectedInterests().length)) {
      form.reportValidity();
      return setStatus(strings.invalid_submission, 'error');
    }
    const whatsapp = form.elements.whatsapp;
    if (whatsapp && (whatsapp.required || whatsapp.value.trim()) && !plausibleWhatsApp(whatsapp.value)) {
      form.elements.whatsapp.setCustomValidity(strings.invalid_whatsapp);
      form.elements.whatsapp.reportValidity();
      form.elements.whatsapp.setCustomValidity('');
      return setStatus(strings.invalid_whatsapp, 'error');
    }
    const widgetToken = widgetId === null || !window.turnstile ? '' : window.turnstile.getResponse(widgetId);
    const turnstileToken = widgetToken || form.querySelector('input[name="cf-turnstile-response"]')?.value || '';
    if (!turnstileToken) {
      renderTurnstile();
      turnstileMount?.scrollIntoView({ block: 'center' });
      return setStatus(strings.turnstile, 'error');
    }

    const data = new FormData(form);
    const params = new URLSearchParams(location.search);
    const attribution = firstTouch();
    const payload = {
      submissionId,
      catalogId: form.dataset.catalogId,
      locale,
      sourcePage: sourcePage(),
      firstLandingPage: attribution.landingPage || location.pathname,
      referrerDomain: attribution.referrerDomain || '',
      name: data.get('name'),
      company: data.get('company'),
      companyWebsite: data.get('companyWebsite'),
      specificProduct: data.get('specificProduct'),
      email: data.get('email'),
      whatsapp: data.get('whatsapp'),
      country: data.get('country'),
      buyerType: data.get('buyerType'),
      interests: selectedInterests(),
      estimatedQuantity: data.get('estimatedQuantity'),
      message: window.YuchenJourney ? window.YuchenJourney.message(data.get('message')) : data.get('message'),
      consent: data.get('consent') === 'yes',
      website: data.get('website'),
      formStartedAt: Number(data.get('formStartedAt')),
      turnstileToken,
      utmSource: params.get('utm_source') || attribution.utmSource || '',
      utmMedium: params.get('utm_medium') || attribution.utmMedium || '',
      utmCampaign: params.get('utm_campaign') || attribution.utmCampaign || '',
      utmTerm: params.get('utm_term') || attribution.utmTerm || '',
      utmContent: params.get('utm_content') || attribution.utmContent || ''
    };

    button.disabled = true;
    setStatus(strings.sending, 'progress');
    try {
      const response = await fetch(`${config.apiBase}/v1/catalog/oem-products/download`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/pdf' },
        body: JSON.stringify(payload),
        cache: 'no-store'
      });
      if (!response.ok) {
        const problem = await response.json().catch(() => ({}));
        throw new Error(problem.code || 'network');
      }
      setStatus(strings.fetching, 'progress');
      const contentType = String(response.headers.get('content-type') || '').toLowerCase();
      const receipt = response.headers.get('x-catalog-receipt') || '';
      const blob = await response.blob();
      if (!(response.headers.get('content-disposition') || '').endsWith('filename="Yuchen_Laboratory_Water_Treatment_Catalog_2026_'+locale+'.pdf"')) throw new Error('catalog_unavailable');
      if (!contentType.includes('application/pdf') || !blob.size || !receipt) throw new Error('catalog_unavailable');

      const expectedHashes = {"af": "c6abcbba214e83188d781d8f61247cca4eee401b2237af140b7590fc6aa58a7c", "az": "a379b25fcc1016515755693e33c0cc91a52be27e870fb618cb55bcabde504333", "be": "f9f9db86264447cd53653e89a0ef47eb6441a03b9849ac7c3773a4585eac8199", "bg": "1e5c88609498c06e95f902b26304d0ee2b3fb4243e34d9567bf8e2242383607d", "bn": "6d4efa1685b51a5986e865e9cb44f71985e3b4a7467051a7ab00e62b05ffd6ad", "bs": "f479e9213a0ea57869cf8eb2ed21deb193feb73e7f03a1a746e8af5506664464", "cnr": "7b8d65e4b00b7c996c28351760bce82240b37c5575233f240044cb0c68f54e1d", "da": "150219a461259b8508952a6737f18a92bd9e7ff58457b518aad00a8abcd45b92", "el": "1ebfc9ac6c208f146e6245212dc2ff75b3cdd73d597132a64d5fe913deae3fe2", "et": "411e004306ce7051c69105980a20be68e6196671d650f48f5fb2200ab2957bef", "fa": "2e6a7c8bbb3f83567f93a3ece7803a7876bb277972c1e4b343acbfdfb61c17cb", "ga": "2cc445726f96f6960312530181cbe73be8dc8063792ecde8259bc69da328541a", "ha": "2ecaff84c1f14fe2d77e03f7db555e7965c7da582a71fb0a841d0d45dfa0dcc8", "he": "be0d51a85436f4bf61b24cc8b8930bf8ca0f5f3b8fbf2624d4eb8c15f2d984a3", "hi": "08e172777288320facfae7efa2ceed0c6fb112f50cd006aa8aee1e39c06bf4b7", "hr": "200f6c3124d10420242f80b305732e4a709e7e9c4b8ee7242b7024c0050d465a", "hu": "8b4e60c61d85f2e392e126645504f422be26c05f4a2402fd2180b31488098929", "hy": "560308070f2548ba63132e67e27aba26542d5fb8d960d0b672f6954cf2c510a0", "ka": "4d518b287856247410f20260157061ff233c762710bf877916067c41e46986a6", "kk": "b5d3e804291ba7222f75f1793191af5ba42748e48c9193d407dcd54abc640bd1", "ku": "ce52adc45c8cd6c487268b313bc7fe36e0e134bded29a256ad9829d1e1ed6ecc", "ky": "3bd1c5a4b331b5256c29a147e2400666679d575b99949f7bfa65d3fbf955b975", "lb": "1861c8bc115843e6cf5d65069bc19372977fff0bb7bc348bb45b69f3040d2d22", "lt": "fab3efa15c41997ab41df30690fec6bc435877b852004cf223d68f09eb0773be", "lv": "6d9588770276d185f525a67c5541e087fbf4a76d32a1dad90f6e2c2c97ec6a1c", "mk": "6e6d801c59d7241422287af91f8d8b5eb54f5451f194a221d87679028e15ea4d", "ms": "7dc7412a315c872c11249e731dc7b088ef38e4dde296f999abc081f6c5a1e2b9", "mt": "b9a1cf9fb053501bf07b8b45627c63bf9e2557872b9a489fd90ba7ae577bb71c", "no": "ee67f1005d847719dc61f3ce8e39d745f5b77c592030d0cffe627fe8bd2f64a6", "ro": "f90bda73caee61198ea5b351e663d6404faea6d85fd718c7a816d4ed5dff7d33", "sk": "1821832c0830e3558d1fd1486da37b0fd1692959c1d95b2d05538d5ea1b4804d", "sl": "bc1a65695ee782291d0fdc5a584abc5f44eb2063a03763110e3fc7eb46ea6e97", "sq": "b2ac013cbdec561c4b43707be53ab6fbbd50198cdcbcbb7c6fbdf566097d162b", "sr": "72e435b124f0c2fdf7d329fdc2a44eb801f0be44d89e70a264827ab5e23c0cf2", "sr-me": "195f2964c478fe07c25cc862f21904ea7c769c95f72e1ad5e8abc98b4ad7a8da", "sw": "76df46e0b24345e7a6bf16be32673ea6e7b6983cd188817832776e6783ad552a", "ta": "198ab57dc2c4cbeb177ce077a80241294eafc5b12b95f1909d02e79e0a0d8f04", "tg": "cf1c0400d677a3bb51abbe8d0785151c3c5e5d220c9f0c50afaec4d5d28c1c1d", "th": "8f6db385101d92440100e6b577d459e1174532d27d11832046842e6447081e34", "tk": "b11d2c4b64aba707ab93555501bff6174cc0d49a3bacdebaf5672ff3cd96c62b", "tl": "9ff962e3e43e3a6bccd079985682ca577534e294c438f9b6bdb18561d2ae0193", "uk": "a41bf365377f35877b2c3ba4cc5b4aab3c8b984ce020d5ecb64aa56d2d581d7a", "ur": "5b84f3d881e55dc3df8bbfa5b27bf68be80a98a212ac41ff2966cd7357b973aa", "zu": "69285d7855fd38b82c780102ae6c289a4267617709c06ad6dbc3643dff37b7ae"};
      const digest = await crypto.subtle.digest('SHA-256', await blob.arrayBuffer());
      const actualHash = Array.from(new Uint8Array(digest), n=>n.toString(16).padStart(2,'0')).join('');
      if (actualHash !== expectedHashes[locale]) throw new Error('catalog_unavailable');
      document.dispatchEvent(new CustomEvent('yuchen:catalog-submit-success', {
        detail: {
          submissionId,
          resourceId: laboratoryCatalog ? form.dataset.catalogId : 'filter',
          ctaLocation: laboratoryCatalog ? 'laboratory_catalog_form' : 'filter_catalog_form'
        }
      }));
      document.dispatchEvent(new CustomEvent('yuchen:catalog-pdf-verified', {
        detail: {
          submissionId,
          resourceId: laboratoryCatalog ? form.dataset.catalogId : 'filter',
          ctaLocation: laboratoryCatalog ? 'laboratory_catalog_form' : 'filter_catalog_form'
        }
      }));
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = form.dataset.downloadFilename || (laboratoryCatalog
        ? `Yuchen_Laboratory_Water_Treatment_Catalog_2026_${locale}.pdf`
        : 'Yuchen_Water_OEM_Product_Catalog_2026.pdf');
      document.body.appendChild(link);
      link.click();
      document.dispatchEvent(new CustomEvent('yuchen:catalog-download-started', {
        detail: {
          submissionId,
          resourceId: laboratoryCatalog ? form.dataset.catalogId : 'filter',
          ctaLocation: laboratoryCatalog ? 'laboratory_catalog_form' : 'filter_catalog_form'
        }
      }));

      link.remove();
      if (retryLink) {
        if (retryUrl) URL.revokeObjectURL(retryUrl);
        retryUrl = objectUrl;
        retryLink.href = objectUrl;
        retryLink.download = link.download;
        retryLink.hidden = false;
      } else {
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
      }
      const receiptPayload = { submissionId, catalogId: form.dataset.catalogId, receipt };
      if (window.YuchenDownloadReceipts) window.YuchenDownloadReceipts.report({ apiBase: config.apiBase, payload: receiptPayload });
      else fetch(`${config.apiBase}/v1/catalog/download-events`, { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify(receiptPayload), cache:'no-store', keepalive:true }).catch(() => {});
      document.dispatchEvent(new CustomEvent('yuchen:catalog-download-complete', {
        detail: {
          submissionId,
          resourceId: laboratoryCatalog ? form.dataset.catalogId : 'filter',
          ctaLocation: laboratoryCatalog ? 'laboratory_catalog_form' : 'filter_catalog_form'
        }
      }));
      setStatus(laboratoryCatalog && form.dataset.downloadSuccess || strings.done, 'success');
      form.reset();
      submissionId = crypto.randomUUID();
      resetStartedAt();
      if (widgetId !== null && window.turnstile) window.turnstile.reset(widgetId);
    } catch (error) {
      setStatus(strings[error.message] || strings.network, 'error');
      if (widgetId !== null && window.turnstile) window.turnstile.reset(widgetId);
    } finally {
      button.disabled = false;
    }
  });
})();
