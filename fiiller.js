// Her satır: mastar | 2. hal | 3. hal | Türkçe anlamlar (ilki kartta büyük yazılır)
// "/" kabul edilen diğer doğru biçimleri ayırır; ekranda ilk biçim gösterilir.
const FIILLER = `
anfangen|fing an|hat angefangen|başlamak
anrufen|rief an|hat angerufen|telefon etmek, aramak
anziehen|zog an|hat angezogen|giymek, giydirmek
backen|backte/buk|hat gebacken|fırında pişirmek
befehlen|befahl|hat befohlen|emretmek, buyurmak
beginnen|begann|hat begonnen|başlamak
beißen|biss|hat gebissen|ısırmak, dişlemek
bekommen|bekam|hat bekommen|almak, elde etmek, edinmek
bergen|barg|hat geborgen|kurtarmak, çıkarmak
betrügen|betrog|hat betrogen|dolandırmak, aldatmak, hile yapmak
bewegen|bewog|hat bewogen|sevk etmek, ikna etmek (bir şey yapmaya)
biegen|bog|hat gebogen/ist gebogen|bükmek, eğmek, (köşeyi) dönmek
bieten|bot|hat geboten|sunmak, teklif etmek
binden|band|hat gebunden|bağlamak, ciltlemek
bitten|bat|hat gebeten|rica etmek
blasen|blies|hat geblasen|üflemek, üfleyerek çalmak
braten|briet|hat gebraten|kızartmak
brechen|brach|hat gebrochen/ist gebrochen|kırmak, kırılmak
brennen|brannte|hat gebrannt|yanmak
bringen|brachte|hat gebracht|getirmek
denken|dachte|hat gedacht|düşünmek
dreschen|drosch|hat gedroschen|harman dövmek
dürfen|durfte|hat gedurft|izinli olmak, -ebilmek (izin)
einladen|lud ein|hat eingeladen|davet etmek, çağırmak
empfangen|empfing|hat empfangen|karşılamak, teslim almak, kabul etmek
empfehlen|empfahl|hat empfohlen|tavsiye etmek, salık vermek
empfinden|empfand|hat empfunden|hissetmek, duymak
erlesen|erlas|hat erlesen|özenle seçmek
erklimmen|erklomm|hat erklommen|tırmanmak, zirveye ulaşmak
essen|aß|hat gegessen|yemek yemek
fangen|fing|hat gefangen|yakalamak, kapmak
fechten|focht|hat gefochten|eskrim yapmak
fernsehen|sah fern|hat ferngesehen|televizyon seyretmek
finden|fand|hat gefunden|bulmak
flechten|flocht|hat geflochten|örmek (saç, sepet)
fressen|fraß|hat gefressen|(hayvan) yemek, silip süpürmek
frieren|fror|hat gefroren/ist gefroren|üşümek, donmak
gären|gor/gärte|hat gegoren/ist gegoren/hat gegärt/ist gegärt|mayalanmak, ekşimek
gebären|gebar|hat geboren|doğurmak
geben|gab|hat gegeben|vermek
gefallen|gefiel|hat gefallen|hoşuna gitmek, beğenmek
gelten|galt|hat gegolten|geçerli olmak, sayılmak
genießen|genoss|hat genossen|tadını çıkarmak, zevk almak
gewinnen|gewann|hat gewonnen|kazanmak
gießen|goss|hat gegossen|dökmek, (çiçek) sulamak
gleichen|glich|hat geglichen|benzemek, andırmak
glimmen|glomm/glimmte|hat geglommen/hat geglimmt|için için yanmak, alevsiz yanmak
graben|grub|hat gegraben|kazmak, eşmek
greifen|griff|hat gegriffen|kavramak, tutmak, yakalamak
haben|hatte|hat gehabt|sahip olmak
halten|hielt|hat gehalten|tutmak, durmak
hängen|hing|hat gehangen/ist gehangen|asılı olmak
heben|hob|hat gehoben|kaldırmak, yükseltmek
heißen|hieß|hat geheißen|adı olmak, demek
helfen|half|hat geholfen|yardım etmek
kennen|kannte|hat gekannt|tanımak, bilmek
klingen|klang|hat geklungen|çınlamak, kulağa ... gelmek
kneifen|kniff|hat gekniffen|çimdiklemek, çimdik atmak
können|konnte|hat gekonnt|yapabilmek, -ebilmek (yetenek)
laden|lud|hat geladen|yüklemek, şarj etmek
wissen|wusste|hat gewusst|bilmek
wollen|wollte|hat gewollt|istemek
zeihen|zieh|hat geziehen|suçlamak
ziehen|zog|hat gezogen|çekmek
zwingen|zwang|hat gezwungen|zorlamak
aufstehen|stand auf|ist aufgestanden|ayağa kalkmak, kalkmak
aussteigen|stieg aus|ist ausgestiegen|(araçtan) inmek
bersten|barst|ist geborsten|patlamak, çatlamak, yarılmak
bleiben|blieb|ist geblieben|kalmak
bleichen|blich/bleichte|ist geblichen/ist gebleicht/hat gebleicht|ağarmak, rengi açılmak
dringen|drang|ist gedrungen|içine işlemek, nüfuz etmek
einsteigen|stieg ein|ist eingestiegen|(araca) binmek
erschrecken|erschrak|ist erschrocken|irkilmek, korkmak, ürkmek
fahren|fuhr|ist gefahren/hat gefahren|araçla gitmek, araç sürmek
fallen|fiel|ist gefallen|düşmek, savaşta ölmek
fliegen|flog|ist geflogen/hat geflogen|uçmak
fliehen|floh|ist geflohen|kaçmak, tüymek
fließen|floss|ist geflossen|akmak
gedeihen|gedieh|ist gediehen|gelişmek, iyi büyümek
gehen|ging|ist gegangen|gitmek
gelingen|gelang|ist gelungen|(iş) başarılı olmak, başarmak
genesen|genas|ist genesen|iyileşmek
geschehen|geschah|ist geschehen|meydana gelmek, olmak
gleiten|glitt|ist geglitten|kaymak, süzülmek
kommen|kam|ist gekommen|gelmek
kriechen|kroch|ist gekrochen|sürünmek
laufen|lief|ist gelaufen|koşmak, yürümek
tragen|trug|hat getragen|taşımak, (kıyafet) giymek
treffen|traf|hat getroffen|buluşmak, görüşmek
treiben|trieb|hat getrieben|sürmek, (spor, iş) yapmak
treten|trat|hat getreten/ist getreten|tekmelemek, tepmek, basmak
triefen|troff/triefte|hat getroffen/hat getrieft/ist getroffen/ist getrieft|sırılsıklam olup damlamak
trinken|trank|hat getrunken|içmek
trügen|trog|hat getrogen|yanıltmak, aldatmak
tun|tat|hat getan|yapmak, etmek
verbieten|verbot|hat verboten|yasaklamak
verbinden|verband|hat verbunden|birleştirmek, bağlamak, ilişkilendirmek
verbringen|verbrachte|hat verbracht|(vakit) geçirmek
verderben|verdarb|hat verdorben/ist verdorben|bozmak, bozulmak, berbat etmek
verdrießen|verdross|hat verdrossen|canını sıkmak
vergessen|vergaß|hat vergessen|unutmak
vergleichen|verglich|hat verglichen|karşılaştırmak, kıyaslamak
verlassen|verließ|hat verlassen|terk etmek, bırakmak
verlieren|verlor|hat verloren|kaybetmek, yitirmek
versprechen|versprach|hat versprochen|söz vermek
verstehen|verstand|hat verstanden|anlamak, kavramak
vorschlagen|schlug vor|hat vorgeschlagen|önermek
verzeihen|verzieh|hat verziehen|affetmek
wägen|wog/wägte|hat gewogen/hat gewägt|tartmak, ölçüp biçmek
waschen|wusch|hat gewaschen|yıkamak
weben|wob/webte|hat gewoben/hat gewebt|(kumaş) dokumak
weisen|wies|hat gewiesen|göstermek, işaret etmek
wenden|wandte/wendete|hat gewandt/hat gewendet|çevirmek, döndürmek
werben|warb|hat geworben|reklam yapmak, tanıtım yapmak
werfen|warf|hat geworfen|atmak, fırlatmak
wiegen|wog|hat gewogen|tartmak
winden|wand|hat gewunden|burmak, dolamak
schieben|schob|hat geschoben|itmek, kaydırmak
schießen|schoss|hat geschossen|ateş etmek, vurmak
schlafen|schlief|hat geschlafen|uyumak
schlagen|schlug|hat geschlagen|vurmak, dövmek, çarpmak
schleifen|schliff|hat geschliffen|bilemek, cilalamak, yontmak
schließen|schloss|hat geschlossen|kapatmak, sonuç çıkarmak
schlingen|schlang|hat geschlungen|düğümlemek, dolamak, ilmek atmak
schmeißen|schmiss|hat geschmissen|atmak (günlük dilde)
schnauben|schnob/schnaubte|hat geschnoben/hat geschnaubt|burnundan solumak, öfkelenmek
schneiden|schnitt|hat geschnitten|kesmek, doğramak
schreiben|schrieb|hat geschrieben|yazmak
schreien|schrie|hat geschrien/hat geschrieen|bağırmak, feryat etmek
schweigen|schwieg|hat geschwiegen|susmak
schwören|schwor|hat geschworen|yemin etmek, ant içmek
sehen|sah|hat gesehen|görmek
senden|sandte/sendete|hat gesandt/hat gesendet|göndermek, yollamak, iletmek
singen|sang|hat gesungen|şarkı söylemek
sinnen|sann|hat gesonnen|derin düşünmek, düşüncelere dalmak
sitzen|saß|hat gesessen/ist gesessen|oturmak
sollen|sollte|hat gesollt|gerekmek, -meli (başkasının isteği)
speien|spie|hat gespien/hat gespieen|tükürmek, kusmak, püskürtmek
spinnen|spann|hat gesponnen|(iplik) eğirmek, saçmalamak
sprechen|sprach|hat gesprochen|konuşmak
stechen|stach|hat gestochen|(arı) sokmak, batırmak
stehen|stand|hat gestanden/ist gestanden|ayakta durmak
stehlen|stahl|hat gestohlen|çalmak, aşırmak
stinken|stank|hat gestunken|kötü kokmak
stoßen|stieß|hat gestoßen/ist gestoßen|dürtmek, itmek, toslamak
streichen|strich|hat gestrichen|boyamak, sürmek, sıvazlamak
streiten|stritt|hat gestritten|kavga etmek, tartışmak
lassen|ließ|hat gelassen|bırakmak, izin vermek
leiden|litt|hat gelitten|acı çekmek, azap çekmek
leihen|lieh|hat geliehen|ödünç vermek
lesen|las|hat gelesen|okumak
liegen|lag|hat gelegen/ist gelegen|yatmak, uzanmak, bulunmak
lügen|log|hat gelogen|yalan söylemek
mahlen|mahlte|hat gemahlen|öğütmek, (kahve) çekmek
meiden|mied|hat gemieden|kaçınmak, sakınmak
melken|melkte/molk|hat gemolken/hat gemelkt|(süt) sağmak
messen|maß|hat gemessen|ölçmek
mögen|mochte|hat gemocht|hoşlanmak, sevmek
müssen|musste|hat gemusst|zorunda olmak, mecbur olmak
nehmen|nahm|hat genommen|almak
nennen|nannte|hat genannt|isimlendirmek, ad koymak, demek
pfeifen|pfiff|hat gepfiffen|ıslık çalmak
preisen|pries|hat gepriesen|övmek, methetmek
raten|riet|hat geraten|tahmin etmek, öğüt vermek
reiben|rieb|hat gerieben|ovmak, sürtmek, rendelemek
reißen|riss|hat gerissen/ist gerissen|yırtmak, koparmak, kopmak
riechen|roch|hat gerochen|kokmak, koklamak
ringen|rang|hat gerungen|güreşmek
rufen|rief|hat gerufen|seslenmek, çağırmak
saufen|soff|hat gesoffen|kafayı çekmek, (hayvan) içmek
saugen|sog/saugte|hat gesogen/hat gesaugt|emmek
schaffen|schuf|hat geschaffen|yaratmak, meydana getirmek
schallen|scholl/schallte|hat geschallt|yankılanmak, ses vermek
scheinen|schien|hat geschienen|parlamak, ışık saçmak, görünmek
scheißen|schiss|hat geschissen|sıçmak
schelten|schalt|hat gescholten|azarlamak
scheren|schor|hat geschoren|kırkmak, (makasla) kesmek
misslingen|misslang|ist misslungen|başarısız olmak
quellen|quoll|ist gequollen|fışkırmak, kaynayıp çıkmak
reiten|ritt|ist geritten/hat geritten|ata binmek
rennen|rannte|ist gerannt|koşmak (hızla), yarışmak
rinnen|rann|ist geronnen|süzülerek akmak, damlamak
scheiden|schied|ist geschieden/hat geschieden|ayrılmak, ayırmak
schleichen|schlich|ist geschlichen|sinsice yaklaşmak, sessizce dolaşmak
schmelzen|schmolz|ist geschmolzen/hat geschmolzen|erimek, eritmek
schreiten|schritt|ist geschritten|adım atmak
schwellen|schwoll|ist geschwollen|şişmek, kabarmak
schwimmen|schwamm|ist geschwommen/hat geschwommen|yüzmek
schwinden|schwand|ist geschwunden|azalmak, kaybolmak
schwingen|schwang|hat geschwungen/ist geschwungen|sallanmak, sallamak
sein|war|ist gewesen|olmak (bir halde bulunmak)
sinken|sank|ist gesunken|batmak, alçalmak
sprießen|spross|ist gesprossen|filizlenmek
springen|sprang|ist gesprungen|atlamak, sıçramak
steigen|stieg|ist gestiegen|yükselmek, artmak, çıkmak
sterben|starb|ist gestorben|ölmek
verbleichen|verblich|ist verblichen|solmak
wachsen|wuchs|ist gewachsen|büyümek, yetişmek
weichen|wich|ist gewichen|geri çekilmek, boyun eğmek
werden|wurde|ist geworden|olmak (-e dönüşmek)
ziehen|zog|ist gezogen|(başka yere) taşınmak
`;

// Kartta gösterilmeyen ama Türkçe cevap olarak doğru sayılan eş anlamlılar
const ESANLAM = `
anrufen|telefonla aramak, telefon açmak
anziehen|giyinmek, üstünü giymek
backen|pişirmek, kızartmak, fırınlamak
befehlen|emir vermek
beißen|sokmak
bekommen|edinmek, elde etmek, teslim almak
betrügen|kandırmak
bewegen|yöneltmek, teşvik etmek
biegen|kıvırmak, dönmek
bieten|vermek, önermek
binden|sarmak
bitten|istemek
blasen|esmek
braten|tavada kızartmak, kavurmak
brechen|kesmek, yarmak, bozmak
brennen|yakmak, tutuşmak
denken|sanmak, zannetmek
dürfen|izni olmak, izin verilmek, yapabilmek, edebilmek, bir şey yapmaya izinli olmak
einladen|davet etmek
empfangen|almak, ağırlamak
empfehlen|önermek
empfinden|duyumsamak
erlesen|seçmek
erklimmen|çıkmak, tepeye ulaşmak
essen|yemek
fangen|tutmak
fernsehen|televizyon izlemek, tv izlemek, tv seyretmek, televizyona bakmak
flechten|örgü örmek
fressen|yutmak, yemek yemek
frieren|dondurmak
gären|ekşitmek, fermente olmak
geben|bahşetmek
gefallen|hoşlanmak, hoşuna gitmek
gelten|geçmek, geçerli sayılmak
genießen|keyfini çıkarmak, zevk duymak, keyif almak, tadına varmak
gleichen|aynı olmak
graben|kazı yapmak
greifen|ele geçirmek, uzanmak
halten|elde tutmak, tutunmak
hängen|asmak, sarkmak, asılmak
heben|yukarı kaldırmak
heißen|isimlendirilmek, adlandırılmak, isim vermek, isminde olmak, ismi olmak, anlamına gelmek
kennen|tanıyor olmak
klingen|çalmak, ses çıkarmak, tınlamak, çınlatmak
können|edebilmek, bilmek, muktedir olmak
laden|doldurmak, yükletmek
wollen|arzu etmek
zwingen|mecbur etmek, mecbur bırakmak, zorunda bırakmak
aufstehen|uyanmak, yataktan kalkmak
aussteigen|çıkmak, araçtan inmek
bersten|yarılmak
bleiben|durmak
bleichen|beyazlamak, beyazlatmak, ağartmak, solmak
dringen|girmek, sızmak
einsteigen|girmek
erschrecken|korkuya kapılmak
fahren|sürmek, gitmek, araba sürmek, araba kullanmak, araç kullanmak
fließen|dökülmek
gedeihen|büyümek, serpilmek
gelingen|başarıya ulaşmak, başarılmak
genesen|sağlığına kavuşmak
geschehen|gerçekleşmek, vuku bulmak
kriechen|emeklemek
tragen|götürmek, nakletmek, üzerinde taşımak
treffen|rastlamak, karşılaşmak, isabet etmek
treiben|işletmek, sürüklemek
treten|ayak basmak, tekme atmak, adım atmak
triefen|damlamak, akmak
trügen|kandırmak
tun|koymak
verbieten|men etmek
verbringen|zaman geçirmek
verderben|çürümek, mahvetmek
verdrießen|can sıkmak, canı sıkılmak, kızdırmak
vergessen|aklından çıkmak
vergleichen|mukayese etmek
verlassen|ayrılmak, çıkmak
vorschlagen|öneri sunmak, öneride bulunmak, teklif etmek
verzeihen|bağışlamak
wägen|dengelemek
waschen|çamaşır yıkamak
weben|örmek
wenden|tersine çevirmek
werben|reklamını yapmak, tanıtmak
winden|sarmak
schieben|sürmek
schießen|silah atmak, şut çekmek, şut atmak
schlagen|tokat atmak
schleifen|parlatmak, zımparalamak, taşlamak
schließen|kilitlemek, bitirmek
schlingen|sarmak
schmeißen|fırlatmak
schnauben|solumak, burnunu çekmek
schreien|çığlık atmak, haykırmak
schweigen|sessiz kalmak, sessiz olmak
sehen|bakmak, izlemek
singen|söylemek
sinnen|düşünmek, kafa yormak
sollen|gerekli olmak, lazım olmak, -malı
spinnen|bükmek, delirmek, iplik bükmek, kafayı yemek
stechen|ısırmak, delmek, bıçaklamak, saplamak, iğnelemek
stehen|durmak, dikilmek
stehlen|araklamak, hırsızlık yapmak
stinken|pis kokmak, kokmak, leş gibi kokmak
stoßen|çarpmak, sarsmak
streichen|silmek, okşamak, üstünü çizmek, badana yapmak
streiten|atışmak, savaşmak, çekişmek, münakaşa etmek
lassen|razı olmak
leiden|üzülmek, çekmek
leihen|ödünç almak, borç vermek
liegen|durmak
meiden|uzak durmak
messen|ölçü almak
mögen|beğenmek, hoşuna gitmek
müssen|mecburiyetinde olmak, -malı, -meli, gerekmek
nennen|adlandırmak, isim vermek, isim koymak
raten|tavsiye etmek, bilmece çözmek
reiben|ovuşturmak
reißen|kesmek, yırtılmak
rufen|bağırmak, aramak
saufen|çok içmek, içki içmek, içmek
schaffen|oluşturmak
schallen|seslenmek, çınlamak, ses çıkarmak
scheinen|belirmek, gibi görünmek
schelten|paylamak
scheren|makaslamak, tıraş etmek
misslingen|başaramamak
quellen|kaynamak, kabarmak
reiten|at binmek, at sürmek
rinnen|akmak, sızmak
scheiden|ayrıştırmak, boşanmak
schleichen|sinsi sinsi dolaşmak, sessizce yaklaşmak
schreiten|yürümek, adımlamak
schwinden|yok olmak, eksilmek
schwingen|çalkalamak, salınmak, savurmak
sinken|düşmek
sprießen|yeşermek, tomurcuklanmak, çimlenmek
springen|zıplamak
steigen|tırmanmak
sterben|vefat etmek
wachsen|gelişmek
weichen|çekilmek, yol vermek, teslim olmak
werden|dönüşmek, haline gelmek
`;
