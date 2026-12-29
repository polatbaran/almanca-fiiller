// Kaynak belgedeki yazım ve anlamlar. Her satır: mastar | 2. hal | 3. hal | Türkçe anlamlar (ilki kartta büyük yazılır)
// "/" kabul edilen diğer doğru biçimleri ayırır; ekranda ilk biçim gösterilir.
const FIILLER = `
anfangen|fing an|hat angefangen|başlamak
anrufen|rief an|hat angerufen|aramak, telefon etmek
anziehen|zog an|hat angezogen|giyinmek
backen|backte/buk|hat gebacken|kızartmak, fırında pişirmek
befehlen|befahl|hat befohlen|emretmek, buyurmak
beginnen|begann|hat begonnen|başlamak
beißen|biß/biss|hat gebissen|ısırmak, dişlemek, sokmak
bekommen|bekam|hat bekommen|almak, elde etmek, edinmek
bergen|barg|hat geborgen|çıkarmak, kurtarmak
betrügen|betrog|hat betrogen|aldatmak, dolandırmak, hile yapmak
bewegen|bewog|hat bewogen|hareket etmek, kıpırdamak, hareket ettirmek
biegen|bog|hat gebogen/ist gebogen|eğmek, bükmek
bieten|bot|hat geboten|tedarik etme, müsaade etme, sunma
binden|band|hat gebunden|bağlamak, sarmak, ciltlemek
bitten|bat|hat gebeten|dava açmak, rica etmek, sormak
blasen|blies|hat geblasen|üflemek, esmek, üfleyerek çalmak
braten|briet|hat gebraten|kızartmak
brechen|brach|hat gebrochen/ist gebrochen|yarmak, güvenliği kırmak, kesmek, kırmak
brennen|brannte|hat gebrannt|yanmak, yakmak, tutuşmak
bringen|brachte|hat gebracht|getirmek
denken|dachte|hat gedacht|düşünmek
dreschen|drosch|hat gedroschen|harman dövmek
dürfen|durfte|hat gedurft|bir şey yapmaya izinli olmak
einladen|lud ein|hat eingeladen|davet etmek, çağırmak
empfangen|empfing|hat empfangen|almak, karşılamak, teslim almak
empfehlen|empfahl|hat empfohlen|tavsiye etmek, salık vermek
empfinden|empfand|hat empfunden|hissetmek, duymak
erlesen|erlas|hat erlesen|nefis, seçkin, enfes
erklimmen|erklomm|hat erklommen|tırmanmak, çıkmak, tepeye ulaşmak
essen|aß|hat gegessen|yemek yemek
fangen|fing|hat gefangen|kapmak, yakalamak
fechten|focht|hat gefochten|eskrim yapmak, kılıçla kesmek
fernsehen|sah fern|hat ferngesehen|televizyon seyretmek
finden|fand|hat gefunden|bulmak
flechten|flocht|hat geflochten|örmek, örgü örmek
fressen|fraß|hat gefressen|yutmak, yemek yemek, silip süpürmek
frieren|fror|hat gefroren/ist gefroren|üşümek, donmak, dondurmak
gären|gor/gärte|hat gegoren/ist gegoren/hat gegärt/ist gegärt|mayalanmak, heyecanlanmak, ekşitmek
gebären|gebar|hat geboren|doğurmak
geben|gab|hat gegeben|vermek, bahşetmek
gefallen|gefiel|hat gefallen|hoşuna gitmek, hoşlanmak, beğenmek
gelten|galt|hat gegolten|geçerli olmak, sayılmak
genießen|genoß/genoss|hat genossen|keyfini/tadını çıkarmak, zevk duymak
gewinnen|gewann|hat gewonnen|kazanmak
gießen|goß/goss|hat gegossen|sulamak, dökülmek, akmak, akıtmak
gleichen|glich|hat geglichen|andırmak, benzemek
glimmen|glomm/glimmte|hat geglommen/hat geglimmt|alevsiz yanmak, için için yanmak
graben|grub|hat gegraben|eşmek, kazmak
greifen|griff|hat gegriffen|yakalamak, ele geçirmek, tutmak, kavramak
haben|hatte|hat gehabt|sahip olmak
halten|hielt|hat gehalten|tutmak, durmak
hängen|hing|hat gehangen/ist gehangen|asmak
heben|hob|hat gehoben|yukarı kaldırmak, yükseltmek
heißen|hieß|hat geheißen|isim vermek, demek
helfen|half|hat geholfen|yardım etmek
kennen|kannte|hat gekannt|tanımak, bilmek
klingen|klang|hat geklungen|(zil) çalmak, çınlatmak, çalmak
kneifen|kniff|hat gekniffen|çimdik atmak, çimdiklemek
können|konnte|hat gekonnt|yapabilmek, edebilmek, bilmek, başarmak
laden|lud|hat geladen|yüklemek, şarj etmek, doldurmak
wissen|wußte/wusste|hat gewußt/hat gewusst|bilmek
wollen|wollte|hat gewollt|istemek
zeihen|zieh|hat geziehen|suçlamak
ziehen|zog|hat gezogen|çekmek, demlenmek
zwingen|zwang|hat gezwungen|zorlamak
aufstehen|stand auf|ist aufgestanden|kalkmak
aussteigen|stieg aus|ist ausgestiegen|çıkmak, inmek
bersten|barst|ist geborsten|patlamak, çatlamak, yarılmak
bleiben|blieb|ist geblieben|kalmak, durmak
bleichen|blich/bleichte|ist geblichen/ist gebleicht/hat gebleicht|beyazlatmak, aklamak, ağartmak, ağarmak
dringen|drang|ist gedrungen|içine işlemek, girmek, nüfuz etmek
einsteigen|stieg ein|ist eingestiegen|binmek
erschrecken|erschrack/erschrak|ist erschrocken|üç buçuk atmak, ürkütmek, korkutmak
fahren|fuhr|ist gefahren/hat gefahren|araçla gitmek, araç sürmek
fallen|fiel|ist gefallen|düşmek, kesmek, düşüvermek, savaşta ölmek
fliegen|flog|ist geflogen/hat geflogen|uçmak
fliehen|floh|ist geflohen|kaçmak, tüymek
fließen|floß/floss|ist geflossen|akmak
gedeihen|gedieh|ist gediehen|büyümek, gelişmek
gehen|ging|ist gegangen|gitmek
gelingen|gelang|ist gelungen|başarmak
genesen|genas|ist genesen|iyileşmek
geschehen|geschah|ist geschehen|olmak
gleiten|glitt|ist geglitten|kaymak
kommen|kam|ist gekommen|gelmek
kriechen|kroch|ist gekrochen|sürünmek
laufen|lief|ist gelaufen|koşar adım yürümek, oynamak, çalıştırmak
tragen|trug|hat getragen|götürmek, giymek, nakletmek, taşımak
treffen|traf|hat getroffen|görüşmek, buluşmak
treiben|trieb|hat getrieben|çalışmak, işletmek, sürmek
treten|trat|hat getreten/ist getreten|yürümek, tekmelemek, tepmek
triefen|troff/triefte|hat getroffen/hat getrieft/ist getroffen/ist getrieft|damlamak, akmak
trinken|trank|hat getrunken|içmek
trügen|trog|hat getrogen|yanıltmak, aldatmak
tun|tat|hat getan|yapmak, etmek, koymak, yerleştirmek
verbieten|verbot|hat verboten|yasaklamak, men etmek
verbinden|verband|hat verbunden|bağlamak, ilişkilendirmek, birleştirmek
verbringen|verbrachte|hat verbracht|geçmek, geçirmek
verderben|verdarb|hat verdorben/ist verdorben|mahvetmek, bozmak, çürümek, berbat etmek
verdrießen|verdroß/verdross|hat verdrossen|canını sıkmak
vergessen|vergaß|hat vergessen|unutmak, göz ardı etmek
vergleichen|verglich|hat verglichen|kıyaslamak, mukayese etmek, karşılaştırmak
verlassen|verließ|hat verlassen|terk etmek, boşamak, bırakmak, çıkmak
verlieren|verlor|hat verloren|kaybetmek, yitirmek
versprechen|versprach|hat versprochen|söz vermek
verstehen|verstand|hat verstanden|anlamak, kavramak
vorschlagen|schlug vor|hat vorgeschlagen|dövmek, önermek
verzeihen|verzieh|hat verziehen|özür dilemek, önermek
wägen|wog/wägte|hat gewogen/hat gewägt|tartmak, dengelemek
waschen|wusch|hat gewaschen|yıkamak
weben|wob/webte|hat gewoben/hat gewebt|dokumak, örmek
weisen|wies|hat gewiesen|göstermek, işaret etmek
wenden|wandte/wendete|hat gewandt/hat gewendet|tercüme etmek, çevirmek
werben|warb|hat geworben|tanıtım yapmak, reklam yapmak
werfen|warf|hat geworfen|atmak, fırlatmak
wiegen|wog|hat gewogen|tartmak
winden|wand|hat gewunden|burmak
schieben|schob|hat geschoben|itmek
schießen|schoß/schoss|hat geschossen|vurmak
schlafen|schlief|hat geschlafen|uyumak
schlagen|schlug|hat geschlagen|vurmak, dövmek, tokat atmak, çarpmak
schleifen|schliff|hat geschliffen|cilalamak, bilemek, parlatmak, yontmak
schließen|schloß/schloss|hat geschlossen|kilitlemek, kapatmak, sonuç çıkarmak
schlingen|schlang|hat geschlungen|düğümlemek, ilmek atmak
schmeißen|schmiß/schmiss|hat geschmissen|atmak
schnauben|schnob/schnaubte|hat geschnoben/hat geschnaubt|ateş püskürtmek, öfkelenmek
schneiden|schnitt|hat geschnitten|doğramak, kesmek
schreiben|schrieb|hat geschrieben|yazmak
schreien|schrie|hat geschrien/hat geschrieen|bağırmak, feryat etmek
schweigen|schwieg|hat geschwiegen|susmak
schwören|schwor|hat geschworen|yemin etmek, ant içmek
sehen|sah|hat gesehen|görmek, bakmak
senden|sandte/sendete|hat gesandt/hat gesendet|iletmek, yollamak, göndermek, salmak
singen|sang|hat gesungen|şarkı söylemek
sinnen|sann|hat gesonnen|düşünmek
sitzen|saß|hat gesessen/ist gesessen|oturmak
sollen|sollte|hat gesollt|lazım olmak, gerekli olmak
speien|spie|hat gespien/hat gespieen|püskürmek, tükürmek, kusmak
spinnen|spann|hat gesponnen|bükmek, saçmalamak
sprechen|sprach|hat gesprochen|konuşmak
stichen/stechen|stach|hat gestochen|ısırmak, sokmak
stehen|stand|hat gestanden/ist gestanden|ayakta durmak
stehlen|stahl|hat gestohlen|çarpmak, çalmak, araklamak, aşırmak
stinken|stank|hat gestunken|kötü kokmak
stoßen|stieß|hat gestoßen/ist gestoßen|dürtmek, sarsmak, çarpmak, itmek, toslamak
streichen|strich|hat gestrichen|kaplamak, boyamak, sürmek, silmek, sıvazlamak
streiten|stritt|hat gestritten|savaşmak, kavga etmek, atışmak
lassen|ließ|hat gelassen|bırakmak, razı olmak
leiden|litt|hat gelitten|üzülmek, azap çekmek
leihen|lieh|hat geliehen|ödünç vermek
lesen|las|hat gelesen|okumak
liegen|lag|hat gelegen/ist gelegen|uzanmak, yatmak, durmak, bulunmak
lügen|log|hat gelogen|yalan söylemek
mahlen|mahlte|hat gemahlen|öğütmek, dövmek, çekmek
meiden|mied|hat gemieden|kaçınmak, sakınmak, önlemek
melken|melkte/molk|hat gemolken/hat gemelkt|sağmak
messen|maß|hat gemessen|ölçü almak, ölçmek
mögen|mochte|hat gemocht|sevmek, hoşlanmak, hoşuna gitmek
müssen|mußte/musste|hat gemußt/hat gemusst|zorunda olmak, mecbur olmak
nehmen|nahm|hat genommen|almak
nennen|nannte|hat genannt|isimlendirmek, ad koymak, demek
pfeifen|pfiff|hat gepfiffen|ıslık çalmak
preisen|pries|hat gepriesen|methetmek, övmek
raten|riet|hat geraten|tavsiye etmek, tahmin etmek, öğüt vermek
reiben|rieb|hat gerieben|ovmak, sürtmek, ovuşturmak, rendelemek
reißen|riß/riss|hat gerissen/ist gerissen|kesmek, kopmak, yırtmak
riechen|roch|hat gerochen|kokmak
ringen|rang|hat gerungen|güreşmek
rufen|rief|hat gerufen|bağırmak, seslenmek, çağırmak, aramak
saufen|soff|hat gesoffen|kafayı çekmek, içmek
saugen|sog/saugte|hat gesogen/hat gesaugt|emmek
schaffen|schuf|hat geschaffen|becermek, başarmak, yaratmak, meydana getirmek
schallen|scholl/schallte|hat geschallt|seslenmek, seda vermek
scheinen|schien|hat geschienen|görünmek, ışık saçmak, parlamak, belirmek
scheißen|schiß/schiss|hat geschißen/hat geschissen|sıçmak
schelten|schalt|hat gescholten|azarlamak
scheren|schor|hat geschoren|makaslamak, (makasla) kesmek
mißlingen/misslingen|mißlang/misslang|ist mißlungen/ist misslungen|başaramamak, başarısız olmak
quellen|quoll|ist gequollen|fışkırmak, kaynamak
reiten|ritt|ist geritten/hat geritten|ata binmek
rennen|rannte|ist gerannt|koşmak (yarışmak)
rinnen|rann|ist geronnen|damlamak, akmak
scheiden|schied|ist geschieden/hat geschieden|ayrıştırmak, ayırmak
schleichen|schlich|ist geschlichen|sinsi sinsi dolaşmak, sessizce yaklaşmak
schmelzen|schmolz|ist geschmolzen/hat geschmolzen|eritmek, erimek
schreiten|schritt|ist geschritten|adım atmak
schwellen|schwoll|ist geschwollen|kabarmak, dalga yükselmek
schwimmen|schwamm|ist geschwommen/hat geschwommen|yüzmek
schwinden|schwand|ist geschwunden|dolandırmak
schwingen|schwang|ist geschwungen/hat geschwungen|çalkalamak
sein|war|ist gewesen|olmak
sinken|sank|ist gesunken|batmak, alçalmak, düşmek
sprießen|sproß/spross|ist gesprossen|desteklemek
springen|sprang|ist gesprungen|atlamak, sıçramak
steigen|stieg|ist gestiegen|artmak, yükselmek, çıkmak
sterben|starb|ist gestorben|ölmek
verbleichen|verblich|ist verblichen|solmak, ölmek
wachsen|wuchs|ist gewachsen|mumlamak, büyümek, yetişmek, bitmek
weichen|wich|ist gewichen|baş eğmek, teslim etmek, razı olmak
werden|wurde|ist geworden|olmak
ziehen|zog|ist gezogen|çekmek, demlenmek
`;

// Kartta gösterilmeyen ama Türkçe cevap olarak doğru sayılan karşılıklar
const ESANLAM = `
anrufen|telefonla aramak, telefon açmak
anziehen|giymek, giydirmek, üstünü giymek
backen|pişirmek, fırınlamak
befehlen|emir vermek
bekommen|teslim almak
betrügen|kandırmak
bewegen|sevk etmek, ikna etmek, yöneltmek, teşvik etmek
biegen|dönmek, kıvırmak
bieten|sunmak, teklif etmek, vermek, önermek, tedarik etmek, müsaade etmek
bitten|istemek
braten|tavada kızartmak, kavurmak
brechen|kırılmak, bozmak
denken|sanmak, zannetmek
dürfen|izinli olmak, -ebilmek, izni olmak, izin verilmek, yapabilmek, edebilmek
empfangen|kabul etmek, ağırlamak
empfehlen|önermek
empfinden|duyumsamak
erlesen|özenle seçmek, seçmek
erklimmen|zirveye ulaşmak
essen|yemek
fangen|tutmak
fernsehen|televizyon izlemek, tv izlemek, tv seyretmek, televizyona bakmak
fressen|yemek
gären|ekşimek, fermente olmak
gelten|geçmek, geçerli sayılmak
genießen|tadını çıkarmak, zevk almak, keyfini çıkarmak, keyif almak, tadına varmak
gießen|dökmek
gleichen|aynı olmak
graben|kazı yapmak
greifen|uzanmak
halten|elde tutmak, tutunmak
hängen|asılı olmak, sarkmak, asılmak
heben|kaldırmak
heißen|adı olmak, isimlendirilmek, adlandırılmak, isminde olmak, ismi olmak, anlamına gelmek
kennen|tanıyor olmak
klingen|çınlamak, kulağa ... gelmek, ses çıkarmak, tınlamak
können|-ebilmek, muktedir olmak
laden|yükletmek
wollen|arzu etmek
ziehen|taşınmak
zwingen|mecbur etmek, mecbur bırakmak, zorunda bırakmak
aufstehen|ayağa kalkmak, uyanmak, yataktan kalkmak
aussteigen|araçtan inmek
bleichen|rengi açılmak, beyazlamak, solmak
dringen|sızmak
einsteigen|girmek
erschrecken|irkilmek, korkmak, ürkmek, korkuya kapılmak
fahren|sürmek, gitmek, araba sürmek, araba kullanmak, araç kullanmak
fließen|dökülmek
gedeihen|iyi büyümek, serpilmek
gelingen|başarılı olmak, başarıya ulaşmak, başarılmak
genesen|sağlığına kavuşmak
geschehen|meydana gelmek, gerçekleşmek, vuku bulmak
gleiten|süzülmek
kriechen|emeklemek
laufen|koşmak, yürümek
tragen|üzerinde taşımak
treffen|rastlamak, karşılaşmak, isabet etmek
treiben|yapmak, sürüklemek
treten|basmak, ayak basmak, tekme atmak, adım atmak
triefen|sırılsıklam olup damlamak
trügen|kandırmak
verbringen|zaman geçirmek
verderben|bozulmak
verdrießen|can sıkmak, canı sıkılmak, kızdırmak
vergessen|aklından çıkmak
verlassen|ayrılmak
vorschlagen|öneri sunmak, öneride bulunmak, teklif etmek
verzeihen|affetmek, bağışlamak
wägen|ölçüp biçmek
waschen|çamaşır yıkamak
wenden|döndürmek, tersine çevirmek
werben|reklamını yapmak, tanıtmak
winden|dolamak, sarmak
schieben|kaydırmak, sürmek
schießen|ateş etmek, silah atmak, şut çekmek, şut atmak
schleifen|zımparalamak, taşlamak
schließen|bitirmek
schlingen|dolamak, sarmak
schmeißen|fırlatmak
schnauben|burnundan solumak, solumak, burnunu çekmek
schreien|çığlık atmak, haykırmak
schweigen|sessiz kalmak, sessiz olmak
sehen|izlemek
singen|söylemek
sinnen|derin düşünmek, düşüncelere dalmak, kafa yormak
sollen|gerekmek, -meli, -malı
speien|püskürtmek
spinnen|eğirmek, delirmek, iplik bükmek, kafayı yemek
stichen|batırmak, delmek, bıçaklamak, saplamak, iğnelemek
stehen|durmak, dikilmek
stehlen|hırsızlık yapmak
stinken|pis kokmak, kokmak, leş gibi kokmak
streichen|okşamak, üstünü çizmek, badana yapmak
streiten|tartışmak, çekişmek, münakaşa etmek
lassen|izin vermek
leiden|acı çekmek, çekmek
leihen|ödünç almak, borç vermek
meiden|uzak durmak
mögen|beğenmek
müssen|mecburiyetinde olmak, -malı, -meli, gerekmek
nennen|adlandırmak, isim vermek, isim koymak
raten|bilmece çözmek
reißen|koparmak, yırtılmak
riechen|koklamak
saufen|çok içmek, içki içmek
schaffen|oluşturmak
schallen|yankılanmak, ses vermek, çınlamak, ses çıkarmak
scheinen|gibi görünmek
schelten|paylamak
scheren|kırkmak, kesmek, tıraş etmek
quellen|kaynayıp çıkmak, kabarmak
reiten|at binmek, at sürmek
rennen|koşmak, yarışmak
rinnen|süzülerek akmak, sızmak
scheiden|ayrılmak, boşanmak
schleichen|sinsice yaklaşmak, sessizce dolaşmak
schreiten|yürümek, adımlamak
schwellen|şişmek
schwinden|azalmak, kaybolmak, yok olmak, eksilmek
schwingen|sallanmak, sallamak, salınmak, savurmak
sprießen|filizlenmek, yeşermek, tomurcuklanmak, çimlenmek
springen|zıplamak
steigen|tırmanmak
sterben|vefat etmek
wachsen|gelişmek
weichen|geri çekilmek, boyun eğmek, çekilmek, yol vermek, teslim olmak
werden|dönüşmek, haline gelmek
`;
