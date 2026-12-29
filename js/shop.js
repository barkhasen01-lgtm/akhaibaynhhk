// =====================================================================
//  Ахай Баян ХХК - site logic
//  What you are most likely to edit sits at the top: CONFIG and the product lists.
// =====================================================================

// ---------- Configuration ----------
const CONFIG = {
    // Where orders and callback requests are delivered.
    // Paste the URL of a form service that accepts JSON (Formspree, Web3Forms, FormSubmit, your own server ...).
    // While this is empty NOTHING is sent automatically: the visitor is offered a pre-filled e-mail and your phone
    // numbers instead, and is told plainly that the request has not been sent yet.
    // FormSubmit (free): the first request sends an "Activate Form" e-mail to EMAIL; click it once and orders arrive there.
    FORM_ENDPOINT: 'https://formsubmit.co/ajax/ahaibayan.hhk@gmail.com',
    EMAIL: 'ahaibayan.hhk@gmail.com',
    PHONES: [
        { tel: '99108627', label: '9910-8627' },
        { tel: '99042363', label: '9904-2363' }
    ],
    TIMEZONE: 'Asia/Ulaanbaatar',

    // Shops / pick-up points. Add or remove entries freely: the contact section, footer, top bar, FAQ,
    // checkout "pick-up" list, order e-mail and search-engine data are all generated from this list.
    //   address : shown to visitors and written into every order
    //   area    : extra line under the address (leave '' to hide)
    //   hours   : { open, close, label } or null when the hours are not known (the page then says "ask by phone")
    //   mapQuery: text searched on Google Maps by the "Газрын зураг" button
    LOCATIONS: [
        {
            id: 'margad',
            name: 'Маргад дэлгүүр',
            short: 'Маргад дэлгүүр',
            address: '100 айл, Маргад дэлгүүр',
            area: 'Улаанбаатар хот, СБД',
            city: 'Улаанбаатар',
            note: '100 айлын барилгын материалын худалдааны төв орчим',
            mapQuery: 'Маргад дэлгүүр 100 айл Улаанбаатар',
            hours: { open: '09:30', close: '19:00', label: 'Өдөр бүр' }
        },
        {
            // >>> Please confirm the exact market name, district, phone and opening hours. <<<
            id: 'big',
            name: 'BIG market',
            short: 'BIG market, 89-р лангуу',
            address: 'BIG market, 89-р лангуу',
            area: '',
            city: '',
            note: '',
            mapQuery: 'BIG market Улаанбаатар',
            hours: null
        }
    ],

    // Company details for the footer and the policy pages. A field left as '' is simply not shown.
    // Fill in the real numbers from your registration certificate: nothing is made up here.
    COMPANY: {
        legalName: 'Ахай Баян ХХК',
        legalForm: 'Хязгаарлагдмал хариуцлагатай компани',
        registryNo: '',   // Улсын бүртгэлийн дугаар
        regNo: '',        // Регистрийн дугаар
        vatNo: ''         // НӨАТ төлөгчийн дугаар (хэрэв байгаа бол)
    },
    // Shown at the bottom of the policy pages. Change it when you edit the texts in POLICIES below.
    POLICIES_UPDATED: '2026.12.29',

    // The electric boiler list and the ТЭН (heating element) list below are SAMPLE data.
    // While these are true the matching section shows a notice. Set each one to false after you have
    // replaced the models and prices with the ones you really sell.
    ELECTRIC_IS_SAMPLE_DATA: true,
    HEATERS_ARE_SAMPLE_DATA: true,
    // The bearing list is SAMPLE data too: it names the common kinds, not your stock. Set to false once it matches what you sell.
    BEARINGS_ARE_SAMPLE_DATA: true,

    // The product pictures are files in the images/ folder.
    // Set this to false to go back to the drawings, e.g. if a manufacturer asks you to stop using its pictures.
    SHOW_MANUFACTURER_PHOTOS: true,

    // Customer reviews ("Хэрэглэгчдийн сэтгэгдэл"). Hidden until they are real: show reviews and star
    // ratings only from real customers who agreed to it (names, districts, models and numbers exactly as
    // they said them). Replace the three example reviews in the #testimonials block, then set this to true.
    SHOW_TESTIMONIALS: false
};

// ---------- Product data ----------
// Karakan solid-fuel boilers (original data, unchanged).
const PRODUCTS = [
    {
        id: 'karakan-80',
        name: 'Каракан 80м²',
        area: 80,
        category: 'small',
        badge: 'Хамгийн хэмнэлттэй',
        powerKw: '8 кВт',
        weightKg: '78 кг',
        flueDiameter: '115 мм',
        waterVolume: '28 л',
        steelThickness: '3 мм',
        dimensions: '590 × 380 × 680 мм',
        price: 1800000,
        shortDesc: 'Жижиг амины орон сууц, хашааны байшинд зориулсан усан цамцтай зуух.',
        fullDesc: '80м² хүртэлх талбайтай байшинг хурдан халаах чадалтай, авсаархан хэмжээтэй, түлшний зарцуулалт багатай Сибирийн стандарт загвар.'
    },
    {
        id: 'karakan-100',
        name: 'Каракан 100м²',
        area: 100,
        category: 'small',
        badge: 'Эрэлттэй загвар',
        powerKw: '10 кВт',
        weightKg: '88 кг',
        flueDiameter: '115 мм',
        waterVolume: '34 л',
        steelThickness: '3 мм',
        dimensions: '630 × 400 × 720 мм',
        price: 2000000,
        shortDesc: 'Дунд хэмжээний байшинд зориулсан ОХУ-ын Сибирийн сонгодог загвар.',
        fullDesc: '100м² талбайтай орон сууц, зуслангийн байшинд хамгийн тохиромжтой. Цахилгаан ТЭН холбох боломжтой, 5 жилийн баталгаатай.'
    },
    {
        id: 'karakan-120',
        name: 'Каракан 120м²',
        area: 120,
        category: 'medium',
        badge: 'Шилдэг борлуулалт',
        powerKw: '12 кВт',
        weightKg: '102 кг',
        flueDiameter: '130 мм',
        waterVolume: '40 л',
        steelThickness: '3.5 мм',
        dimensions: '670 × 420 × 760 мм',
        price: 2100000,
        shortDesc: 'Өргөн талбайг найдвартай, жигд дулаацуулах өндөр ашигт үйлийн чадалтай.',
        fullDesc: 'Хүчитгэсэн усан цамц болон нэмэлт дулаан солилцуур хоолойтой тул 120м² хүртэлх талбайг өвлийн ид хүйтэнд ч дулаан байлгана.'
    },
    {
        id: 'karakan-140',
        name: 'Каракан 140м²',
        area: 140,
        category: 'medium',
        badge: 'Хүчитгэсэн хийц',
        powerKw: '14 кВт',
        weightKg: '115 кг',
        flueDiameter: '130 мм',
        waterVolume: '46 л',
        steelThickness: '3.5 мм',
        dimensions: '710 × 440 × 800 мм',
        price: 2200000,
        shortDesc: 'Томхон амины орон сууц, 2 давхар байшин, албан тасалгаанд тохиромжтой.',
        fullDesc: 'Том галлагааны хөндийтэй тул урт мод болон их хэмжээний нүүрс багтаана. Нэг галлалтаар удаан хугацаанд дулаанаа хадгална.'
    },
    {
        id: 'karakan-160',
        name: 'Каракан 160м²',
        area: 160,
        category: 'large',
        badge: 'Өндөр хүчин чадал',
        powerKw: '16 кВт',
        weightKg: '132 кг',
        flueDiameter: '150 мм',
        waterVolume: '54 л',
        steelThickness: '4 мм',
        dimensions: '760 × 460 × 840 мм',
        price: 2500000,
        shortDesc: '4мм зузаан ган хийцтэй, удаан хугацаанд гал барих өндөр хүчин чадалтай.',
        fullDesc: '160м² хүртэлх том байшин, дэлгүүр, үйлчилгээний талбайд зориулсан 4мм зузаан ган их биетэй, хүнд даацын ширмэн ултай загвар.'
    },
    {
        id: 'karakan-200',
        name: 'Каракан 200м²',
        area: 200,
        category: 'large',
        badge: 'Хамгийн хүчирхэг',
        powerKw: '20 кВт',
        weightKg: '155 кг',
        flueDiameter: '150 мм',
        waterVolume: '65 л',
        steelThickness: '4 мм',
        dimensions: '820 × 490 × 900 мм',
        price: 2800000,
        shortDesc: 'Хамгийн том загвар. Том орон сууц, ажлын байр, гарааш үйлдвэрлэлд.',
        fullDesc: '200м² хүртэлх талбайг бүрэн халаах дээд зэргийн хүчин чадалтай. Олон салаа радиаторын системийг хурдан эргэлтээр халаана.'
    }
].map(p => ({ type: 'karakan', stock: 'in', ...p }));

// Electric boilers (цахилгаан зуух).
// >>> SAMPLE DATA - replace with the models you really sell. <<<
//   kw / voltage / phases : technical data (area is derived: about 10 m2 per kW)
//   price                 : number in MNT, or null to show "Үнийг лавлана уу" and offer a quote request
const ELECTRIC_PRODUCTS = [
    { id: 'electric-6',  kw: 6,  voltage: 220, phases: 1, badge: '220 В · 1 фаз', price: null, shortDesc: 'Жижиг байшин, гарааш, ажлын өрөөнд тохиромжтой цахилгаан зуух.' },
    { id: 'electric-9',  kw: 9,  voltage: 380, phases: 3, badge: '380 В · 3 фаз', price: null, shortDesc: 'Дунд хэмжээний амины орон сууцанд тохиромжтой цахилгаан зуух.' },
    { id: 'electric-12', kw: 12, voltage: 380, phases: 3, badge: '380 В · 3 фаз', price: null, shortDesc: 'Том амины орон сууц, албан тасалгаанд тохиромжтой цахилгаан зуух.' },
    { id: 'electric-15', kw: 15, voltage: 380, phases: 3, badge: '380 В · 3 фаз', price: null, shortDesc: 'Хоёр давхар байшин, дэлгүүр, үйлчилгээний талбайд тохиромжтой.' },
    { id: 'electric-18', kw: 18, voltage: 380, phases: 3, badge: '380 В · 3 фаз', price: null, shortDesc: 'Том талбайтай байшин, үйлчилгээний байранд тохиромжтой.' },
    { id: 'electric-24', kw: 24, voltage: 380, phases: 3, badge: '380 В · 3 фаз', price: null, shortDesc: 'Хамгийн их чадалтай загвар. Том талбай, ажлын байранд.' }
].map(p => ({
    type: 'electric',
    stock: 'ask',
    name: `Цахилгаан зуух «Сангай» ${p.kw} кВт`,
    area: p.kw * 10,
    powerKw: `${p.kw} кВт`,
    fullDesc: `ЭВПМ «Сангай» цувралын ${p.kw} кВт чадалтай цахилгаан зуух. Ойролцоогоор ${p.kw * 10} м² хүртэлх талбайг халаана (дулаалга сайтай бол). Түлш, үнс, утаагүй ажиллана.`,
    ...p
}));

// Replacement heating elements (халаалтын ТЭН) for the ЭВПМ «Сангай» electric boilers.
// The sizes are taken from the manufacturer's own list of ТЭНБ-П elements (3; 4.8; 6; 7.5; 9; 12 кВт).
// 7.5 кВт is left out only so that the cards and the "can't find it?" card fill the grid evenly; add it if you sell it.
// >>> SAMPLE DATA - keep only the elements you really sell and fill in the prices. <<<
//   kw    : element power (shown as "N кВт")
//   price : number in MNT, or null to show "Үнийг лавлана уу" and offer a quote request
// Voltage, thread/flange type and length are NOT invented here: the page tells the visitor to match them
// against the old element and to ask by phone or e-mail.
const HEATER_PRODUCTS = [
    { id: 'ten-3',   kw: 3,   price: null },
    { id: 'ten-4-8', kw: 4.8, price: null },
    { id: 'ten-6',   kw: 6,   price: null },
    { id: 'ten-9',   kw: 9,   price: null },
    { id: 'ten-12',  kw: 12,  price: null }
].map(p => ({
    type: 'heater',
    stock: 'ask',
    badge: 'Сольж тавих',
    name: `Халаалтын ТЭН ${p.kw} кВт`,
    powerKw: `${p.kw} кВт`,
    shortDesc: `ЭВПМ «Сангай» цахилгаан зууханд зориулсан ${p.kw}\u00A0кВт-ын ТЭН (ТЭНБ-П). Шатсан, гэмтсэн ТЭН-ийг солиход.`,
    fullDesc: `${p.kw}\u00A0кВт-ын ТЭНБ-П маркийн халаалтын ТЭН. ЭВПМ «Сангай» цахилгаан зуухны шатсан, гэмтсэн ТЭН-ийг сольж тавихад зориулагдсан. Өөр зуухны ТЭН-д тохирох эсэхийг болон хүчдэл, холболтын төрөл, уртыг хуучин ТЭН-тэйгээ тулгаж, захиалахын өмнө манай мэргэжилтнээс лавлана уу.`,
    ...p
}));

// Bearings (подшипник / холхивч), all common kinds.
// >>> SAMPLE DATA - keep the kinds you really sell, add sizes and prices. <<<
//   series : the standard number range printed on the bearing (international ISO numbering)
//   price  : number in MNT, or null to show "Үнийг лавлана уу" and offer a quote request
const BEARING_PRODUCTS = [
    { id: 'bearing-ball', kind: 'ball', name: 'Бөмбөлгөн подшипник', series: '6000, 6200, 6300, 6800, 6900', badge: 'Хамгийн түгээмэл', use: 'Цахилгаан мотор, усны насос, сэнс, дугуй, гэр ахуйн техник', shortDesc: 'Хамгийн өргөн хэрэглэгддэг, хурдан эргэлтэд тохиромжтой. Битүү (2RS, ZZ) болон задгай төрөл.' },
    { id: 'bearing-tapered', kind: 'tapered', name: 'Конус подшипник', series: '30200, 30300, 32000, 32200', badge: 'Машин, техник', use: 'Машины дугуйн ступиц, хурдны хайрцаг, хойд гүүр', shortDesc: 'Хэвтээ болон тэнхлэгийн ачааллыг зэрэг даана. Автомашин, хөдөө аж ахуйн техникт.' },
    { id: 'bearing-roller', kind: 'roller', name: 'Цилиндр роликтой подшипник', series: 'NU, NJ, NUP, N', badge: 'Хүнд ачаалал', use: 'Том мотор, редуктор, насос, үйлдвэрийн тоног төхөөрөмж', shortDesc: 'Их хэмжээний хэвтээ ачаалал даах өнхрүүштэй. Хүнд ажиллагаатай машинд.' },
    { id: 'bearing-spherical', kind: 'spherical', name: 'Өөрөө тэгшлэх подшипник', series: '1200, 2200 · 22200, 22300', badge: 'Тэнхлэг хазайсан үед', use: 'Конвейер, бутлуур, сэнс, хөдөө аж ахуйн машин', shortDesc: 'Тэнхлэг бага зэрэг хазайсан ч хэвийн ажиллана. Бөмбөлгөн болон бөмбөрцөг роликтой.' },
    { id: 'bearing-needle', kind: 'needle', name: 'Зүүт подшипник', series: 'NK, HK, NA, K', badge: 'Нарийн зай', use: 'Карданы загалмай, хурдны хайрцаг, мотоцикл, багаж', shortDesc: 'Нимгэн урт зүүнүүдтэй тул бага зайд их ачаалал даана.' },
    { id: 'bearing-thrust', kind: 'thrust', name: 'Түлхэлтийн подшипник', series: '51100, 51200, 51300', badge: 'Босоо ачаалал', use: 'Жолооны механизм, эргэдэг ширээ, домкрат, кран', shortDesc: 'Тэнхлэгийн дагуух (босоо) түлхэх ачааллыг даана.' },
    { id: 'bearing-angular', kind: 'angular', name: 'Өнцгийн холбоостой подшипник', series: '7200, 7300, 3200', badge: 'Нарийвчлал', use: 'Насос, станок, шпиндель, редуктор', shortDesc: 'Хурдан эргэлт ба хосолсон ачаалалд, хосоор нь суулгадаг.' },
    { id: 'bearing-housed', kind: 'housed', name: 'Корпустай подшипник', series: 'UCP, UCF, UCFL, UCT', badge: 'Бэлэн суурьтай', use: 'Конвейер, хөдөө аж ахуйн машин, сэнс, тээрэм', shortDesc: 'Ширмэн корпустаа суусан, боолтоор шууд бэхэлдэг бэлэн угсралт.' }
].map(p => ({
    type: 'bearing',
    stock: 'ask',
    price: null,
    powerKw: p.series,
    fullDesc: `${p.shortDesc} Хэрэглээ: ${p.use}. Хэмжээ (дотор, гадна диаметр, өргөн), брэнд, бэлэн байдлыг утсаар лавлана уу. Хуучин подшипник дээрх дугаарыг хэлэхэд хангалттай.`,
    ...p
}));

// Cast iron underground fire hydrants, and the column used with them.
// One card per size, like the boilers.
//   height : in metres
//   price  : number in MNT, or null to show "Үнийг лавлана уу" and offer a quote request
// Body diameter and pressure (see specRows) are the usual figures for underground hydrants of the GOST 8220-85 type.
const HYDRANT_PRODUCTS = [
    { height: 0.5,  price: null },
    { height: 0.75, price: null },
    { height: 1,    price: null },
    { height: 1.5,  price: null },
    { height: 2,    price: null },
    { height: 2.5,  price: null },
    // The column (колонка КПА) that is screwed onto the hydrant to take water. Material, weight and price: ask.
    {
        id: 'hydrant-column', kind: 'column', price: null,
        badge: 'Гидрантад холбоно',
        name: 'Гидрантын багана',
        powerKw: '2 гаралттай',
        shortDesc: 'Газар доорх гидрантын толгойд эргүүлж холбоод ус авдаг багана. Хоёр гаралт, гаралт бүр хаалттай, дээд талдаа гидрантыг нээх түлхүүртэй.',
        fullDesc: 'Газар доорх гидрантын толгойд эргүүлж холбоод, дээд түлхүүрээр нь гидрантыг нээж ус авдаг багана (колонка). Галын хоолой холбох хоёр гаралттай, гаралт бүр тусдаа хаалттай. Даралт нь энэ төрлийн ердийн үзүүлэлт тул захиалахын өмнө яг авах загварынхаа материал, жин, холболтын хэмжээ, бэлэн байдлыг манай ажилтнаас лавлана уу.'
    }
].map(p => ({
    type: 'hydrant',
    kind: 'hydrant',
    id: 'hydrant-' + String(p.height).replace('.', '-'),
    photoId: p.kind ? p.id : 'hydrant-cast-iron', // all sizes share one photo
    stock: 'ask',
    badge: 'Газар доорх',
    name: `Галын гидрант ${p.height} м`,
    powerKw: `Өндөр ${p.height} м`,
    shortDesc: `${p.height} метр өндөр, ширмэн их биетэй, зэвэнд тэсвэртэй гидрант. Усан хангамжийн худагт босоо суурилуулна.`,
    fullDesc: 'Усан хангамжийн шугамын худагт, гидрантын суурь дээр босоо суурилуулдаг ширмэн их биетэй, зэвэнд тэсвэртэй гидрант. Гал унтраах үед дээр нь гидрантын багана холбож ус авна. Өндрийг худгийн гүнд тааруулж сонгоно. Дотор голч, даралт нь энэ төрлийн ердийн үзүүлэлт тул захиалахын өмнө яг авах загварынхаа үзүүлэлт, гэрчилгээ, бэлэн байдлыг манай ажилтнаас лавлана уу.',
    ...p
}));

// Bearings are switched off for now. To show them again: add ...BEARING_PRODUCTS here, restore the #bearings section,
// its menu links and the select optgroup, and call renderBearings() on load.
const SHOW_BEARINGS = false;
const ALL_PRODUCTS = [...PRODUCTS, ...ELECTRIC_PRODUCTS, ...HEATER_PRODUCTS, ...HYDRANT_PRODUCTS, ...(SHOW_BEARINGS ? BEARING_PRODUCTS : [])];
const findProduct = (id) => ALL_PRODUCTS.find(p => p.id === id);

// ---------- Product photos ----------
// The pictures are files in the images/ folder. Each photo carries a link back to its source.
//   PHOTOS[id] : which picture belongs to which product (ids as in the product lists above);
//                `photo` is the file name in images/ without ".webp".
// To use your own picture, put it over the file of the same name in images/ (WebP format).
// If a picture cannot be shown, the drawing takes its place, so the page never shows a broken image.
const PHOTO_SOURCES = {
    sten: { name: 'СТЭН', site: 'sten.ru', url: 'https://sten.ru/catalog/kotly-tverdotoplivnye/karakan/' },
    umt: { name: 'Урал-Микма-Терм', site: 'u-m-t.ru', url: 'https://u-m-t.ru/catalog/evpm-sangay' },
    // Not the manufacturer but another seller: replace with your own photo of the hydrant when you have one
    unfire: { name: 'unfire01.ru', site: 'ПГ-1500', url: 'https://www.unfire01.ru/pozharnyj-magazin/product/chugunnyj_gidrant_H-1500.html', seller: true },
    pulscen: { name: 'pulscen.ru', site: 'гидрантын багана', url: 'https://taganrog.pulscen.ru/price/220104-pozharnyy-gidrant/f:63334_chughunnyi', seller: true }
};
const PHOTOS = {
    // Каракан ТПЭ-3 series: СТЭН (the manufacturer), the matching model from its catalogue
    'karakan-80':  { source: 'sten', photo: 'karakan-8',  model: 'Каракан 8ТПЭ-3' },
    'karakan-100': { source: 'sten', photo: 'karakan-10', model: 'Каракан 10ТПЭ-3' },
    'karakan-120': { source: 'sten', photo: 'karakan-12', model: 'Каракан 12ТПЭ-3' },
    'karakan-140': { source: 'sten', photo: 'karakan-14', model: 'Каракан 14ТПЭ-3' },
    'karakan-160': { source: 'sten', photo: 'karakan-16', model: 'Каракан 16ТПЭ-3' },
    'karakan-200': { source: 'sten', photo: 'karakan-20', model: 'Каракан 20ТПЭ-3' },
    // ЭВПМ «Сангай»: Урал-Микма-Терм (the manufacturer); one photo for the smaller and one for the larger body
    'electric-6':  { source: 'umt', photo: 'sangay-6-12',  model: 'ЭВПМ «Сангай»' },
    'electric-9':  { source: 'umt', photo: 'sangay-6-12',  model: 'ЭВПМ «Сангай»' },
    'electric-12': { source: 'umt', photo: 'sangay-6-12',  model: 'ЭВПМ «Сангай»' },
    'electric-15': { source: 'umt', photo: 'sangay-15-24', model: 'ЭВПМ «Сангай»' },
    'electric-18': { source: 'umt', photo: 'sangay-15-24', model: 'ЭВПМ «Сангай»' },
    'electric-24': { source: 'umt', photo: 'sangay-15-24', model: 'ЭВПМ «Сангай»' },
    // ТЭНБ-П: the heating-element block of the ЭВПМ «Сангай»
    'ten-3':   { source: 'umt', photo: 'tenb-p', model: 'ТЭНБ-П (ЭВПМ «Сангай»-ийн ТЭН)' },
    'ten-4-8': { source: 'umt', photo: 'tenb-p', model: 'ТЭНБ-П (ЭВПМ «Сангай»-ийн ТЭН)' },
    'ten-6':   { source: 'umt', photo: 'tenb-p', model: 'ТЭНБ-П (ЭВПМ «Сангай»-ийн ТЭН)' },
    'ten-9':   { source: 'umt', photo: 'tenb-p', model: 'ТЭНБ-П (ЭВПМ «Сангай»-ийн ТЭН)' },
    'ten-12':  { source: 'umt', photo: 'tenb-p', model: 'ТЭНБ-П (ЭВПМ «Сангай»-ийн ТЭН)' },
    'hydrant-cast-iron': { source: 'unfire', photo: 'hydrant', model: 'Ширмэн галын гидрант' },
    'hydrant-column': { source: 'pulscen', photo: 'hydrant-column', model: 'Гидрантын багана' }
};

// Rough line current: single phase at 220 V, three phase at 380 V (per phase).
function electricAmps(p) {
    return p.phases === 3 ? (p.kw * 1000) / (Math.sqrt(3) * 380) : (p.kw * 1000) / 220;
}

// Full class strings on purpose, so Tailwind can see them.
const THEME = {
    karakan: {
        hoverBorder: 'hover:border-red-500/50',
        chip: 'bg-red-600/20 text-red-400 border-red-500/30',
        price: 'text-red-500',
        buy: 'bg-red-600 hover:bg-red-500 shadow-red-600/20'
    },
    electric: {
        hoverBorder: 'hover:border-sky-500/50',
        chip: 'bg-sky-600/20 text-sky-300 border-sky-500/30',
        price: 'text-sky-400',
        buy: 'bg-sky-700 hover:bg-sky-800 shadow-sky-600/20',
        quote: 'bg-sky-700 hover:bg-sky-800'
    },
    hydrant: {
        hoverBorder: 'hover:border-red-500/50',
        chip: 'bg-red-600/20 text-red-400 border-red-500/30',
        price: 'text-red-400',
        buy: 'bg-red-600 hover:bg-red-500 shadow-red-600/20',
        quote: 'bg-red-600 hover:bg-red-500'
    },
    bearing: {
        hoverBorder: 'bz-hover',
        chip: 'bz-chip',
        price: 'bz-price',
        buy: 'bz-buy',
        quote: 'bz-buy'
    },
    heater: {
        hoverBorder: 'hover:border-amber-500/50',
        chip: 'bg-amber-600/20 text-amber-300 border-amber-500/30',
        price: 'text-amber-400',
        buy: 'bg-amber-700 hover:bg-amber-800 shadow-amber-600/20',
        quote: 'bg-amber-700 hover:bg-amber-800'
    }
};

// ---------- Small helpers ----------
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const formatMNT = (amount) => amount.toLocaleString('en-US') + '₮';
const priceLabel = (p) => (p.price == null ? 'Үнийг лавлана уу' : formatMNT(p.price));

// Mongolian numbers have 8 digits; accept "+976 9910-8627", "9910 8627", "99108627".
function normalizePhone(raw) {
    let digits = String(raw || '').replace(/\D/g, '');
    if (digits.length === 11 && digits.startsWith('976')) digits = digits.slice(3);
    return /^[1-9]\d{7}$/.test(digits) ? digits : null;
}
const formatPhone = (digits) => digits.slice(0, 4) + '-' + digits.slice(4);

// "A", "A болон B", "A, B болон C"
const listJoin = (items) => items.length < 2 ? (items[0] || '') : items.slice(0, -1).join(', ') + ' болон ' + items[items.length - 1];
// A visitor's name as used in a greeting: trimmed and not absurdly long
const greetingName = (name) => { const t = name.trim(); return t.length > 28 ? t.slice(0, 27) + '…' : t; };
const primaryPhone = () => CONFIG.PHONES[0];
const phoneLinksHTML = (cls) => CONFIG.PHONES.map(ph => `<a href="tel:${esc(ph.tel)}" class="${cls}">${esc(ph.label)}</a>`).join(', ');

// ---------- Toasts (all text is escaped) ----------
function showToast(title, message, type = 'success') {
    const container = $('toast-container');
    const toast = document.createElement('div');
    const borderClass = type === 'error' ? 'is-err' : 'border-emerald-500/50';
    const iconHtml = type === 'error'
        ? '<div class="w-8 h-8 rounded-lg is-err-ic flex items-center justify-center shrink-0"><i class="fa-solid fa-circle-exclamation"></i></div>'
        : '<div class="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0"><i class="fa-solid fa-circle-check"></i></div>';

    toast.className = `pointer-events-auto bg-slate-900/95 backdrop-blur-md border ${borderClass} text-white p-4 rounded-2xl shadow-2xl flex items-start gap-3 transition-all duration-300 transform translate-y-2 opacity-0`;
    toast.innerHTML = `
        ${iconHtml}
        <div class="flex-1 min-w-0">
            <div class="font-bold text-sm text-white">${esc(title)}</div>
            <div class="text-xs text-slate-300 mt-0.5">${esc(message)}</div>
        </div>
        <button type="button" aria-label="Хаах" onclick="this.parentElement.remove()" class="text-slate-400 hover:text-white text-xs"><i class="fa-solid fa-xmark"></i></button>
    `;
    container.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
    });

    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
    }, type === 'error' ? 6000 : 3800);
}

// ---------- Overlays: scroll lock, focus handling, inert drawers ----------
const focusStack = [];
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function syncBodyLock() {
    const open = ['specs-modal', 'search-modal', 'receipt-modal', 'policy-modal'].some(id => !$(id).classList.contains('hidden'))
        || !$('cart-overlay').classList.contains('hidden')
        || !$('mobile-menu-overlay').classList.contains('hidden');
    document.body.classList.toggle('overflow-hidden', open);
}
function pushFocus() { focusStack.push(document.activeElement); }
function popFocus() {
    const el = focusStack.pop();
    if (el && typeof el.focus === 'function' && document.contains(el)) el.focus({ preventScroll: true });
}
function focusFirst(container) {
    const target = [...container.querySelectorAll(FOCUSABLE)].find(el => el.offsetParent !== null);
    if (target) target.focus({ preventScroll: true });
}

function showModal(id) {
    const el = $(id);
    if (!el.classList.contains('hidden')) return;
    pushFocus();
    el.classList.remove('hidden');
    el.classList.add('flex');
    syncBodyLock();
    setTimeout(() => focusFirst(el), 30);
}
function hideModal(id) {
    const el = $(id);
    if (el.classList.contains('hidden')) return;
    el.classList.add('hidden');
    el.classList.remove('flex');
    syncBodyLock();
    popFocus();
}
function setDrawer(overlayId, panelId, open) {
    const overlay = $(overlayId);
    const panel = $(panelId);
    if (open === !overlay.classList.contains('hidden')) return;
    if (open) pushFocus();
    overlay.classList.toggle('hidden', !open);
    panel.classList.toggle('translate-x-full', !open);
    panel.toggleAttribute('inert', !open);
    panel.setAttribute('aria-hidden', String(!open));
    if (overlayId === 'mobile-menu-overlay') $('menu-toggle').setAttribute('aria-expanded', String(open));
    syncBodyLock();
    if (open) setTimeout(() => focusFirst(panel), 320); else popFocus();
}

function topOverlayPanel() {
    if (!$('receipt-modal').classList.contains('hidden')) return $('receipt-modal');
    if (!$('policy-modal').classList.contains('hidden')) return $('policy-modal');
    if (!$('specs-modal').classList.contains('hidden')) return $('specs-modal');
    if (!$('search-modal').classList.contains('hidden')) return $('search-modal');
    if (!$('cart-overlay').classList.contains('hidden')) return $('cart-drawer');
    if (!$('mobile-menu-overlay').classList.contains('hidden')) return $('mobile-menu-drawer');
    return null;
}
function closeTopOverlay() {
    const top = topOverlayPanel();
    if (!top) return;
    ({
        'receipt-modal': closeReceiptModal,
        'policy-modal': closePolicy,
        'specs-modal': closeSpecsModal,
        'search-modal': closeSearchModal,
        'cart-drawer': closeCartDrawer,
        'mobile-menu-drawer': closeMobileMenu
    })[top.id]();
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeTopOverlay(); return; }
    if (e.key !== 'Tab') return;
    const panel = topOverlayPanel();
    if (!panel) return;
    const items = [...panel.querySelectorAll(FOCUSABLE)].filter(el => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (!panel.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

// ---------- Product visuals ----------
// Mini Karakan boiler badge for product cards
function getProductBoilerSVG(area) {
    return `
        <svg viewBox="0 0 120 120" class="w-20 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Каракан ${area}м² зуух">
            <rect x="48" y="8" width="24" height="18" rx="2" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
            <rect x="26" y="24" width="68" height="82" rx="8" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <rect x="32" y="30" width="56" height="70" rx="5" fill="#0f172a" stroke="#ea580c" stroke-width="1.2" stroke-opacity="0.6"/>
            <rect x="40" y="38" width="40" height="26" rx="3" fill="#020617" stroke="#475569" stroke-width="1.2"/>
            <path d="M52 60 C50 50, 58 45, 60 40 C64 46, 70 51, 68 60 Z" fill="#f97316"/>
            <path d="M56 60 C55 54, 59 50, 60 47 C62 50, 65 54, 64 60 Z" fill="#fde047"/>
            <rect x="40" y="72" width="40" height="18" rx="3" fill="#1e293b" stroke="#64748b" stroke-width="1.2"/>
            <circle cx="60" cy="81" r="2.5" fill="#94a3b8"/>
            <rect x="32" y="106" width="8" height="8" rx="1" fill="#475569"/>
            <rect x="80" y="106" width="8" height="8" rx="1" fill="#475569"/>
            <text x="60" y="116" text-anchor="middle" fill="#64748b" font-size="8" font-family="Inter, sans-serif" font-weight="700">${area}М²</text>
        </svg>
    `;
}

// Mini electric boiler badge: control display with the power, a bolt, hot (red) and return (blue) pipes
function getElectricBoilerSVG(label) {
    return `
        <svg viewBox="0 0 120 120" class="w-20 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Цахилгаан зуух ${esc(label)}">
            <rect x="30" y="8" width="60" height="90" rx="9" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
            <rect x="37" y="15" width="46" height="24" rx="4" fill="#020617" stroke="#38bdf8" stroke-width="1.2" stroke-opacity="0.7"/>
            <text x="60" y="31.5" text-anchor="middle" fill="#38bdf8" font-size="11" font-family="Inter, sans-serif" font-weight="800">${esc(label)}</text>
            <path d="M63 45 L49 68 H58 L54 88 L72 61 H62 L68 45 Z" fill="#fbbf24"/>
            <circle cx="40" cy="92" r="2.2" fill="#22c55e"/>
            <circle cx="48" cy="92" r="2.2" fill="#38bdf8"/>
            <rect x="40" y="98" width="9" height="12" rx="2" fill="#0284c7" stroke="#7dd3fc" stroke-width="1"/>
            <rect x="71" y="98" width="9" height="12" rx="2" fill="#c2410c" stroke="#fdba74" stroke-width="1"/>
        </svg>
    `;
}

// Mini heating element (ТЭН) badge: flange with two terminals and a hairpin tube with a glowing core
function getHeaterSVG(label) {
    return `
        <svg viewBox="0 0 120 120" class="w-20 h-20 mx-auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Халаалтын ТЭН ${esc(label)}">
            <rect x="6" y="34" width="10" height="7" rx="1.5" fill="#94a3b8"/>
            <rect x="6" y="68" width="10" height="7" rx="1.5" fill="#94a3b8"/>
            <rect x="16" y="22" width="14" height="66" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
            <circle cx="23" cy="30" r="1.8" fill="#94a3b8"/>
            <circle cx="23" cy="80" r="1.8" fill="#94a3b8"/>
            <path d="M30 38 H88 A17 17 0 0 1 88 72 H30" fill="none" stroke="#94a3b8" stroke-width="10" stroke-linecap="round"/>
            <path d="M30 38 H88 A17 17 0 0 1 88 72 H30" fill="none" stroke="#ea580c" stroke-width="5" stroke-linecap="round"/>
            <path d="M30 38 H88 A17 17 0 0 1 88 72 H30" fill="none" stroke="#fde047" stroke-width="1.6" stroke-linecap="round" stroke-opacity="0.8"/>
            <path d="M52 24 q4 -6 0 -12 M66 24 q4 -6 0 -12 M80 24 q4 -6 0 -12" fill="none" stroke="#fb923c" stroke-width="2" stroke-linecap="round" stroke-opacity="0.7"/>
            <text x="60" y="108" text-anchor="middle" fill="#64748b" font-size="10" font-family="Inter, sans-serif" font-weight="700">${esc(label)}</text>
        </svg>
    `;
}

// Underground fire hydrant: threaded head, long cast iron body, valve box and base flange, with the height H marked
function getHydrantSVG() {
    return `
        <svg viewBox="0 0 160 200" class="h-48 mx-auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ширмэн галын гидрантын зураг">
            <g stroke="#94a3b8" stroke-width="2" stroke-linejoin="round">
                <rect x="74" y="8" width="12" height="16" rx="2" fill="#94a3b8"/>
                <rect x="62" y="22" width="36" height="20" rx="3" fill="#475569"/>
                <path d="M62 28 H98 M62 33 H98 M62 38 H98" stroke-width="1.5"/>
                <rect x="52" y="42" width="56" height="10" rx="2" fill="#ea580c"/>
                <rect x="65" y="52" width="30" height="92" fill="#c2410c"/>
                <rect x="56" y="92" width="48" height="8" rx="2" fill="#ea580c"/>
                <path d="M65 144 H95 L104 156 V174 H56 V156 Z" fill="#c2410c"/>
                <rect x="44" y="174" width="72" height="11" rx="2" fill="#475569"/>
            </g>
            <path d="M71 56 V88 M71 104 V142" stroke="#fdba74" stroke-width="3" stroke-linecap="round" stroke-opacity="0.6"/>
            <path d="M132 8 V185 M126 8 H138 M126 185 H138" stroke="#94a3b8" stroke-width="1.5" fill="none"/>
            <text x="146" y="101" text-anchor="middle" fill="#cbd5e1" font-size="13" font-family="Inter, sans-serif" font-weight="700">H</text>
        </svg>
    `;
}

// Hydrant column: T key on top, two outlets with handwheels, threaded ring at the bottom
function getHydrantColumnSVG() {
    return `
        <svg viewBox="0 0 160 200" class="h-48 mx-auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Гидрантын баганын зураг">
            <g stroke="#94a3b8" stroke-width="2" stroke-linejoin="round">
                <rect x="42" y="8" width="76" height="7" rx="3" fill="#475569"/>
                <rect x="77" y="15" width="6" height="34" fill="#94a3b8"/>
                <rect x="36" y="38" width="24" height="5" rx="2" fill="#d9a441"/><rect x="100" y="38" width="24" height="5" rx="2" fill="#d9a441"/>
                <path d="M48 43 V60 M112 43 V60"/>
                <rect x="30" y="58" width="100" height="20" rx="4" fill="#ea580c"/>
                <rect x="22" y="54" width="10" height="28" rx="2" fill="#475569"/><rect x="128" y="54" width="10" height="28" rx="2" fill="#475569"/>
                <rect x="60" y="48" width="40" height="40" rx="6" fill="#ea580c"/>
                <rect x="67" y="88" width="26" height="84" fill="#c2410c"/>
                <rect x="58" y="170" width="44" height="20" rx="3" fill="#475569"/>
            </g>
        </svg>
    `;
}

function productSVG(p) {
    if (p.type === 'electric') return getElectricBoilerSVG(p.powerKw);
    if (p.type === 'heater') return getHeaterSVG(p.powerKw);
    if (p.type === 'hydrant') return p.kind === 'column' ? getHydrantColumnSVG() : getHydrantSVG();
    if (p.type === 'bearing') return getBearingSVG(p.kind);
    return getProductBoilerSVG(p.area);
}

// The manufacturer's photo for a product, or null (no photo known, or photos switched off in CONFIG)
function photoFor(p) {
    const ph = CONFIG.SHOW_MANUFACTURER_PHOTOS ? PHOTOS[p.photoId || p.id] : null;
    const source = ph && PHOTO_SOURCES[ph.source];
    const src = ph && ph.photo && `images/${ph.photo}.webp`;
    if (!source || !src) return null;
    return { key: ph.source, src, alt: source.seller ? `${ph.model} (зураг: ${source.name})` : `${ph.model} (албан ёсны зураг: ${source.name})` };
}

// A product's picture: the manufacturer's photo on a white tile. If the photo cannot be shown (see photoFailed)
// the drawing takes its place, in a box of the same size, so nothing on the page moves.
// The caller passes the height of the picture area as a literal class (h-48, h-56) so Tailwind can see it.
function productVisualHTML(p, heightClass) {
    const photo = photoFor(p);
    if (!photo) return productSVG(p);
    return `
        <div data-photo-scope class="flex items-center justify-center ${heightClass}">
            <img src="${esc(photo.src)}" alt="${esc(photo.alt)}" data-photo-source="${photo.key}" data-product-id="${esc(p.id)}" loading="lazy" decoding="async" onload="photoLoaded(this)" onerror="photoFailed(this)" class="w-full h-full rounded-xl bg-white object-contain p-2">
        </div>`;
}

// onload of a photo: show the credit line of its source in the same part of the page.
// The credit line is 'invisible', not 'hidden': it keeps its space, so the page does not jump when it appears.
function photoLoaded(img) {
    const root = img.closest('section, #specs-modal') || document;
    root.querySelectorAll(`[data-photo-credit="${img.dataset.photoSource}"]`).forEach(el => el.classList.remove('invisible'));
}

// onerror of a photo (damaged picture data, or a browser too old to show WebP): the drawing takes its place
function photoFailed(img) {
    const scope = img.closest('[data-photo-scope]');
    const p = findProduct(img.dataset.productId);
    if (scope && p) scope.innerHTML = `<div class="[&>svg]:w-32 [&>svg]:h-32">${productSVG(p)}</div>`;
}

// "Photo: СТЭН (sten.ru) - the manufacturer's official website", with a link to the source
function photoCreditHTML(key, short = false) {
    const s = PHOTO_SOURCES[key];
    return `<i class="fa-regular fa-image mt-0.5 shrink-0"></i><span>Зураг: <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" class="underline underline-offset-2 hover:text-white">${esc(s.name)} (${esc(s.site)})</a>${s.seller ? '.' : ' — үйлдвэрлэгчийн албан ёсны сайт.'}${short ? '' : ' Бодит хийц, өнгө бага зэрэг ялгаатай байж болно.'}</span>`;
}
// The credit lines under the three catalogue grids are empty placeholders in the page; fill them in
function renderPhotoCredits() {
    document.querySelectorAll('[data-photo-credit]').forEach(el => { el.innerHTML = photoCreditHTML(el.dataset.photoCredit); });
}

// ---------- Catalog rendering ----------
function cardHTML(p) {
    const isElectric = p.type === 'electric';
    const isHeater = p.type === 'heater';
    const isBearing = p.type === 'bearing';
    const priced = p.price != null;
    const isHydrant = p.type === 'hydrant';
    const chipText = p.kind === 'column' ? 'Багана' : isHydrant ? `${p.height} м` : isBearing ? 'Подшипник' : isHeater ? p.powerKw : `${isElectric ? '≈' : ''}${p.area} м² хүртэл`;
    const specs = isHydrant ? [p.powerKw, p.kind === 'column' ? 'Гидрантад' : 'Ширмэн']
        : isBearing ? [p.series]
        : isElectric ? [p.powerKw, `${p.voltage} В`, `~${Math.round(electricAmps(p))} А`]
        : isHeater ? [p.powerKw, 'Усан халаалт']
        : [p.powerKw, p.weightKg, `${p.steelThickness} ган`];
    const stock = p.stock === 'in'
        ? '<span class="pcard-stock in"><i class="fa-solid fa-check"></i>Бэлэн байгаа</span>'
        : '<span class="pcard-stock">Бэлэн эсэхийг лавлана уу</span>';
    const buyButton = priced
        ? `<button type="button" onclick="addToCart('${p.id}')" class="btn btn-main"><i class="fa-solid fa-cart-plus"></i>Сагсанд хийх</button>`
        : `<button type="button" onclick="requestQuote('${p.id}')" class="btn btn-tint">Үнэ лавлах</button>`;

    // The picture opens the details too; the "Дэлгэрэнгүй" button is the one for keyboards and screen readers.
    return `
        <article class="pcard">
            <div class="pcard-pic" onclick="openSpecsModal('${p.id}')">${productVisualHTML(p, 'pcard-photo')}</div>
            <div class="pcard-text">
                <p class="pcard-for"><b>${esc(chipText)}</b><span>${esc(p.badge)}</span></p>
                <h3>${esc(p.name)}</h3>
                <p class="pcard-desc">${esc(p.shortDesc)}</p>
                <p class="pcard-specs">${specs.map(x => `<span>${esc(x)}</span>`).join('')}</p>
            </div>
            <div class="pcard-buy">
                <p class="pcard-price${priced ? '' : ' ask'}">${esc(priceLabel(p))}</p>
                ${stock}
                <div class="pcard-btns">
                    ${buyButton}
                    <button type="button" onclick="openSpecsModal('${p.id}')" class="btn btn-soft">Дэлгэрэнгүй</button>
                </div>
            </div>
        </article>
    `;
}

function renderProducts(filter = 'all') {
    const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
    $('product-grid').innerHTML = filtered.map(cardHTML).join('');
}

function renderElectric() {
    $('electric-grid').innerHTML = ELECTRIC_PRODUCTS.map(cardHTML).join('');
    $('electric-draft-note').classList.toggle('hidden', !CONFIG.ELECTRIC_IS_SAMPLE_DATA);
}

// ТЭН cards + a last "can't find the right one?" card (an <article>, so it is not counted as a product)
function getBearingSVG(kind) {
    const c = 'stroke="#94a3b8" stroke-width="3"';
    const outer = `<circle cx="80" cy="80" r="62" fill="#1e293b" ${c}/><circle cx="80" cy="80" r="47" fill="#0b1120" stroke="#475569" stroke-width="2"/>`;
    const inner = `<circle cx="80" cy="80" r="30" fill="#1e293b" ${c}/><circle cx="80" cy="80" r="18" fill="#020617" stroke="#475569" stroke-width="2"/>`;
    const ring = (n, draw) => Array.from({ length: n }, (_, i) => draw(i * 360 / n)).join('');
    let body;
    if (kind === 'thrust') {
        body = `<rect x="22" y="44" width="116" height="20" rx="4" fill="#1e293b" ${c}/><rect x="22" y="96" width="116" height="20" rx="4" fill="#1e293b" ${c}/>` +
            [40, 64, 96, 120].map(x => `<circle cx="${x}" cy="80" r="11" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>`).join('') + `<rect x="66" y="40" width="28" height="80" fill="#020617"/>`;
    } else if (kind === 'housed') {
        body = `<path d="M14 128 L146 128 L146 116 L124 116 Q132 44 80 22 Q28 44 36 116 L14 116 Z" fill="#334155" ${c}/>` +
            `<circle cx="80" cy="74" r="40" fill="#1e293b" ${c}/><circle cx="80" cy="74" r="20" fill="#020617" stroke="#475569" stroke-width="2"/>` +
            ring(10, a => `<circle cx="${80 + 30 * Math.cos(a * Math.PI / 180)}" cy="${74 + 30 * Math.sin(a * Math.PI / 180)}" r="6" fill="#cbd5e1"/>`) +
            `<circle cx="28" cy="122" r="4" fill="#020617"/><circle cx="132" cy="122" r="4" fill="#020617"/>`;
    } else if (kind === 'tapered') {
        body = `<path d="M30 34 L130 34 L118 126 L42 126 Z" fill="#1e293b" ${c}/>` +
            [0, 1, 2].map(i => `<path d="M${46 + i * 26} 44 L${66 + i * 26} 44 L${62 + i * 24} 116 L${50 + i * 24} 116 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>`).join('') +
            `<rect x="40" y="70" width="80" height="20" fill="#0b1120" opacity=".55"/>`;
    } else {
        const r = kind === 'needle' ? 3.5 : kind === 'roller' || kind === 'spherical' ? 8 : 8.5;
        const n = kind === 'needle' ? 22 : kind === 'roller' ? 12 : kind === 'spherical' ? 13 : 10;
        const el = (a) => {
            const x = 80 + 38.5 * Math.cos(a * Math.PI / 180), y = 80 + 38.5 * Math.sin(a * Math.PI / 180);
            return (kind === 'roller' || kind === 'needle')
                ? `<rect x="${x - r}" y="${y - r * 1.3}" width="${r * 2}" height="${r * 2.6}" rx="2" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5" transform="rotate(${a + 90} ${x} ${y})"/>`
                : `<circle cx="${x}" cy="${y}" r="${r}" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/><circle cx="${x - 2.5}" cy="${y - 2.5}" r="2.4" fill="#fff" opacity=".7"/>`;
        };
        body = outer + ring(n, el) + inner + (kind === 'angular' ? `<path d="M80 18 L80 34 M80 126 L80 142" stroke="#2dd4bf" stroke-width="3"/>` : '');
    }
    return `<svg viewBox="0 0 160 160" class="mx-auto h-40 w-40" role="img" aria-label="Подшипникийн зураг">${body}</svg>`;
}

function renderBearings() {
    const photoMail = buildMailto('Подшипник лавлах',
        'Сайн байна уу!\nХуучин подшипникийнхаа зургийг хавсаргав.\n\nПодшипник дээрх дугаар: \nТоо ширхэг: \nНэр, утас: ');
    $('bearing-grid').innerHTML = BEARING_PRODUCTS.map(cardHTML).join('') + `
        <article class="bg-slate-900/60 border border-dashed border-slate-700 rounded-3xl p-6 flex flex-col justify-between gap-6">
            <div>
                <div class="w-12 h-12 rounded-xl bz-chip flex items-center justify-center text-xl mb-4 border">
                    <i class="fa-solid fa-magnifying-glass"></i>
                </div>
                <h3 class="text-xl font-black text-white mb-2">Хэрэгтэй подшипникоо олохгүй байна уу?</h3>
                <p class="text-slate-300 leading-relaxed">Хуучин подшипник дээр бичсэн дугаарыг (жишээ нь 6205-2RS) хэлэх эсвэл зургийг нь илгээхэд л болно. Бид тохирохыг нь олж өгнө.</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a href="tel:${esc(primaryPhone().tel)}" class="bz-buy text-white font-bold py-3 px-4 rounded-xl transition flex items-center justify-center gap-2">
                    <i class="fa-solid fa-phone"></i><span>${esc(primaryPhone().label)}</span>
                </a>
                <a href="${esc(photoMail)}" class="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-4 rounded-xl transition flex items-center justify-center gap-2">
                    <i class="fa-solid fa-envelope"></i><span>Зураг илгээх</span>
                </a>
            </div>
        </article>
    `;
    $('bearing-draft-note').classList.toggle('hidden', !CONFIG.BEARINGS_ARE_SAMPLE_DATA);
}

function renderHeaters() {
    const photoMail = buildMailto('ТЭН сонгох',
        'Сайн байна уу!\nХуучин ТЭН-ийнхээ зургийг хавсаргав.\n\nЗуухны загвар / чадал (кВт): \nХүчдэл (В): \nНэр, утас: ');
    $('heater-grid').innerHTML = HEATER_PRODUCTS.map(cardHTML).join('') + `
        <article class="bg-slate-900/60 border border-dashed border-slate-700 rounded-3xl p-6 flex flex-col justify-between gap-6">
            <div>
                <div class="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center text-xl mb-4">
                    <i class="fa-solid fa-camera"></i>
                </div>
                <h3 class="text-xl font-black text-white mb-2">Тохирох ТЭН олдохгүй байна уу?</h3>
                <p class="text-slate-400 text-sm leading-relaxed">Хуучин ТЭН-ийнхээ зураг, шошгыг имэйлээр илгээгээрэй эсвэл залгаарай. Тохирох ТЭН-ийг хамт сонгоё.</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a href="tel:${esc(primaryPhone().tel)}" class="bg-amber-700 hover:bg-amber-800 text-white font-bold py-3 px-4 rounded-xl text-sm transition flex items-center justify-center gap-2">
                    <i class="fa-solid fa-phone"></i><span>${esc(primaryPhone().label)}</span>
                </a>
                <a href="${esc(photoMail)}" class="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-4 rounded-xl text-sm transition flex items-center justify-center gap-2">
                    <i class="fa-solid fa-envelope"></i><span>Зураг илгээх</span>
                </a>
            </div>
        </article>
    `;
    $('heater-draft-note').classList.toggle('hidden', !CONFIG.HEATERS_ARE_SAMPLE_DATA);
}

function renderHydrants() {
    $('hydrant-grid').innerHTML = HYDRANT_PRODUCTS.map(cardHTML).join('');
}

// Filter Tab Handler
function filterProducts(category, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('bg-red-600', 'text-white');
        b.classList.add('text-slate-400');
        b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('bg-red-600', 'text-white');
    btn.classList.remove('text-slate-400');
    btn.setAttribute('aria-pressed', 'true');
    renderProducts(category);
}

// Comparison table (Karakan models). The name sits in a <span>, not in a display:flex <td>.
function renderComparisonTable() {
    $('comparison-tbody').innerHTML = PRODUCTS.map(p => `
        <tr class="hover:bg-slate-800/40 transition">
            <td class="py-4 px-5 font-bold text-white">
                <span class="inline-flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-red-500"></span>${esc(p.name)}</span>
            </td>
            <td class="py-4 px-5 text-slate-300 font-semibold">${p.area} м²</td>
            <td class="py-4 px-5 text-amber-400 font-bold">${esc(p.powerKw)}</td>
            <td class="py-4 px-5 text-slate-300">${esc(p.weightKg)}</td>
            <td class="py-4 px-5 text-slate-300">${esc(p.flueDiameter)}</td>
            <td class="py-4 px-5 text-sky-400 font-semibold">${esc(p.waterVolume)}</td>
            <td class="py-4 px-5 font-black text-red-500">${formatMNT(p.price)}</td>
            <td class="py-4 px-5 text-right">
                <button type="button" onclick="addToCart('${p.id}')" class="bg-slate-800 hover:bg-red-600 text-white text-xs font-bold px-3.5 py-2 rounded-lg transition">
                    + Сагсанд
                </button>
            </td>
        </tr>
    `).join('');
}

// Footer list and the contact-form dropdown are generated from the same data
function renderFooterModels() {
    const first = ELECTRIC_PRODUCTS[0];
    const last = ELECTRIC_PRODUCTS[ELECTRIC_PRODUCTS.length - 1];
    $('footer-models').innerHTML = PRODUCTS.map(p => `
        <li><button type="button" onclick="openSpecsModal('${p.id}')" class="hover:text-red-400 transition text-left">${esc(p.name)} — ${formatMNT(p.price)}</button></li>
    `).join('') + `
        <li><a href="tsahilgaan-zuuh.html" class="hover:text-sky-400 transition">Цахилгаан зуух (${first.kw}–${last.kw} кВт) →</a></li>
        <li><a href="ten.html" class="hover:text-amber-400 transition">Халаалтын ТЭН (сэлбэг) →</a></li>
        <li><a href="gidrant.html" class="hover:text-red-400 transition">Галын гидрант, багана →</a></li>
    `;
}

function populateModelSelect() {
    const option = (p) => `<option value="${p.id}">${esc(p.name)} — ${esc(priceLabel(p))}</option>`;
    $('contact-model').innerHTML = `
        <option value="consult">Мэдэхгүй байна — зөвлөгөө авъя</option>
        <optgroup label="Каракан усан цамцтай зуух">${PRODUCTS.map(option).join('')}</optgroup>
        <optgroup label="Цахилгаан зуух">${ELECTRIC_PRODUCTS.map(option).join('')}</optgroup>
        <optgroup label="Халаалтын ТЭН (сэлбэг)">${HEATER_PRODUCTS.map(option).join('')}</optgroup>
        <optgroup label="Галын гидрант, багана">${HYDRANT_PRODUCTS.map(option).join('')}</optgroup>
    `;
}

// ---------- Shops, company details, policies: everything generated from CONFIG ----------
// The contact section: one card per shop
function renderLocations() {
    const grid = $('locations-grid');
    grid.innerHTML = CONFIG.LOCATIONS.map((loc, i) => {
        const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(loc.mapQuery || loc.address);
        const hours = loc.hours
            ? `<p class="text-slate-300 text-sm">${esc(loc.hours.label || 'Өдөр бүр')}: ${esc(loc.hours.open)} – ${esc(loc.hours.close)}</p>
               <p data-open-status="${esc(loc.id)}" class="text-xs mt-1 font-semibold" aria-live="polite"></p>`
            : `<p class="text-slate-300 text-sm text-balance">Ажиллах цагийг утсаар лавлана уу</p>`;
        return `
        <article class="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div>
                <div class="flex items-center gap-3 mb-3">
                    <div class="w-10 h-10 rounded-xl bg-red-600/15 text-red-500 flex items-center justify-center shrink-0">
                        <i class="fa-solid fa-location-dot"></i>
                    </div>
                    <span class="text-[11px] font-bold uppercase tracking-wider text-red-400">${CONFIG.LOCATIONS.length > 1 ? 'Салбар ' + (i + 1) : 'Дэлгүүрийн хаяг'}</span>
                </div>
                <h3 class="font-bold text-white text-base leading-snug">${esc(loc.address)}</h3>
                ${loc.area ? `<p class="text-slate-400 text-xs mt-1">${esc(loc.area)}</p>` : ''}
                ${loc.note ? `<p class="text-slate-400 text-xs mt-1">${esc(loc.note)}</p>` : ''}
                <div class="mt-4 pt-4 border-t border-slate-800 flex items-start gap-2.5">
                    <i class="fa-solid fa-clock text-slate-400 mt-1 text-sm"></i>
                    <div>${hours}</div>
                </div>
            </div>
            <a href="${esc(mapUrl)}" target="_blank" rel="noopener noreferrer" class="bg-slate-800 hover:bg-red-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center justify-center gap-2">
                <i class="fa-solid fa-map-location-dot"></i>
                <span>Газрын зураг дээр харах</span>
                <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
            </a>
        </article>`;
    }).join('');
}

// Short texts that repeat the addresses / phone numbers in the hero, top bar, FAQ ...
function renderInlineContacts() {
    document.querySelectorAll('[data-locations-inline]').forEach(el => { el.textContent = listJoin(CONFIG.LOCATIONS.map(l => l.address)); });
    document.querySelectorAll('[data-locations-short]').forEach(el => { el.textContent = CONFIG.LOCATIONS.map(l => l.short).join(' · '); });
    document.querySelectorAll('[data-phones-inline]').forEach(el => { el.textContent = CONFIG.PHONES.map(ph => ph.label).join(', '); });
}

function renderFooterContact() {
    $('footer-contact').innerHTML = CONFIG.LOCATIONS.map(loc => `
        <li class="flex items-start gap-2.5">
            <i class="fa-solid fa-location-dot text-red-500 mt-1"></i>
            <span>${esc(loc.address)}${loc.area ? ', ' + esc(loc.area) : ''}</span>
        </li>`).join('') + `
        <li class="flex items-center gap-2.5">
            <i class="fa-solid fa-phone text-red-500"></i>
            <span>${phoneLinksHTML('hover:text-white font-semibold')}</span>
        </li>
        <li class="flex items-center gap-2.5">
            <i class="fa-solid fa-envelope text-red-500"></i>
            <a href="mailto:${esc(CONFIG.EMAIL)}" class="hover:text-white break-all">${esc(CONFIG.EMAIL)}</a>
        </li>`;
}

// Legal entity block in the footer. Registration numbers appear only after they are filled in.
function renderCompanyInfo() {
    const c = CONFIG.COMPANY;
    const rows = [
        ['Хуулийн этгээд', c.legalName],
        ['Байгууллагын хэлбэр', c.legalForm],
        ['Улсын бүртгэлийн дугаар', c.registryNo],
        ['Регистрийн дугаар', c.regNo],
        ['НӨАТ-ын дугаар', c.vatNo]
    ].filter(([, value]) => value);
    if (!c.registryNo || !c.regNo) {
        console.info('CONFIG.COMPANY: registryNo (Улсын бүртгэлийн дугаар) and regNo (Регистрийн дугаар) are empty, so the footer does not show them yet. Fill them in from the registration certificate.');
    }
    $('company-info').innerHTML = rows.map(([label, value]) => `
        <div class="flex flex-wrap gap-x-2"><dt class="text-slate-400">${esc(label)}:</dt><dd class="font-semibold text-slate-200">${esc(value)}</dd></div>
    `).join('');
}

// Search-engine data (JSON-LD) is generated here so it can never disagree with CONFIG, the product
// lists or the FAQ on the page. One @graph: the company, each shop, the website, the Karakan price
// list and the FAQ. Lists still marked as SAMPLE data in CONFIG are left out, so search engines are
// never told about models or prices that are not real yet.
function renderStructuredData() {
    const SITE_URL = 'https://akhaibayan.work.gd/';
    const ORG_ID = SITE_URL + '#organization';
    const phones = CONFIG.PHONES.map(ph => '+976' + ph.tel);
    const store = (loc) => ({
        '@type': 'Store',
        '@id': SITE_URL + '#store-' + loc.id,
        name: `${CONFIG.COMPANY.legalName} — ${loc.name}`,
        parentOrganization: { '@id': ORG_ID },
        url: SITE_URL + 'holboo-barih.html',
        telephone: phones[0],
        email: CONFIG.EMAIL,
        currenciesAccepted: 'MNT',
        address: {
            '@type': 'PostalAddress',
            streetAddress: loc.address,
            addressLocality: loc.city || 'Улаанбаатар',
            addressCountry: 'MN'
        },
        hasMap: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(loc.mapQuery || loc.address),
        openingHoursSpecification: loc.hours ? [{
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: loc.hours.open,
            closes: loc.hours.close
        }] : undefined
    });
    const offerLists = [{ name: 'Каракан усан цамцтай нам даралтын зуух', items: PRODUCTS }];
    if (!CONFIG.ELECTRIC_IS_SAMPLE_DATA) offerLists.push({ name: 'Цахилгаан зуух', items: ELECTRIC_PRODUCTS });
    if (!CONFIG.HEATERS_ARE_SAMPLE_DATA) offerLists.push({ name: 'Халаалтын ТЭН', items: HEATER_PRODUCTS });
    const offer = (p) => ({
        '@type': 'Offer',
        price: p.price,
        priceCurrency: 'MNT',
        seller: { '@id': ORG_ID },
        itemOffered: {
            '@type': 'Product',
            name: p.name,
            description: p.shortDesc || undefined,
            category: 'Халаалтын зуух'
        }
    });
    const faq = [...document.querySelectorAll('#faq-accordion > div')].map(item => {
        const q = item.querySelector('button span');
        const a = item.querySelector('.faq-content');
        return q && a ? {
            '@type': 'Question',
            name: q.textContent.trim(),
            acceptedAnswer: { '@type': 'Answer', text: a.textContent.replace(/\s+/g, ' ').trim() }
        } : null;
    }).filter(Boolean);
    const graph = [
        {
            '@type': 'Organization',
            '@id': ORG_ID,
            name: CONFIG.COMPANY.legalName,
            legalName: CONFIG.COMPANY.legalName,
            url: SITE_URL,
            description: 'Каракан усан цамцтай нам даралтын халаалтын зуух, цахилгаан зуух, халаалтын ТЭН-ийн худалдаа.',
            telephone: phones,
            email: CONFIG.EMAIL,
            areaServed: { '@type': 'Country', name: 'Монгол Улс' },
            contactPoint: phones.map(t => ({ '@type': 'ContactPoint', telephone: t, contactType: 'sales', availableLanguage: 'mn' })),
            location: CONFIG.LOCATIONS.map(loc => ({ '@id': SITE_URL + '#store-' + loc.id })),
            hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Бүтээгдэхүүн',
                itemListElement: offerLists.map(list => ({
                    '@type': 'OfferCatalog',
                    name: list.name,
                    itemListElement: list.items.filter(p => typeof p.price === 'number' && p.price > 0).map(offer)
                }))
            }
        },
        ...CONFIG.LOCATIONS.map(store),
        {
            '@type': 'WebSite',
            '@id': SITE_URL + '#website',
            url: SITE_URL,
            name: CONFIG.COMPANY.legalName,
            inLanguage: 'mn',
            publisher: { '@id': ORG_ID }
        }
    ];
    if (faq.length) graph.push({ '@type': 'FAQPage', '@id': SITE_URL + 'asuult.html#faq', inLanguage: 'mn', mainEntity: faq });
    const data = { '@context': 'https://schema.org', '@graph': graph };
    let tag = $('structured-data');
    if (!tag) {
        tag = document.createElement('script');
        tag.type = 'application/ld+json';
        tag.id = 'structured-data';
        document.head.appendChild(tag);
    }
    tag.textContent = JSON.stringify(data);
}

// ---------- Policies (privacy, terms of sale and delivery, warranty) ----------
// DRAFT texts written only from what this site already says and does. Please have them reviewed before relying on them.
// They are functions so they always read the current CONFIG (e.g. whether orders are really delivered).
const POLICY_ORDER = ['privacy', 'terms', 'warranty'];
const POLICY_LABELS = { privacy: 'Нууцлалын бодлого', terms: 'Худалдах, хүргэх нөхцөл', warranty: 'Баталгааны нөхцөл' };
const POLICIES = {
    privacy: () => {
        const c = CONFIG.COMPANY;
        const reach = CONFIG.FORM_ENDPOINT
            ? 'Сайтаар илгээсэн захиалга, хүсэлт нь FormSubmit (formsubmit.co) гэдэг гадаадын онлайн маягтын үйлчилгээгээр дамжин манай имэйл хаяг руу ирнэ.'
            : 'Одоогоор сайт таны мэдээллийг өөрөө автоматаар илгээхгүй. Та «Имэйлээр илгээх» товчийг дарж өөрийн имэйл програмаар илгээсэн эсвэл утсаар залгасан тохиолдолд л мэдээлэл бидэнд хүрнэ.';
        return {
            title: 'Нууцлалын бодлого',
            sections: [
                { h: 'Ерөнхий', p: [`${c.legalName} (цаашид «бид») нь энэ сайтаар дамжуулан таны хувийн мэдээллийг цуглуулахдаа Монгол Улсын «Хүний хувийн мэдээлэл хамгаалах тухай хууль» болон бусад холбогдох хууль тогтоомжийг баримтална.`] },
                { h: 'Бид ямар мэдээлэл авдаг вэ?', p: ['Таны сайтын маягтад өөрөө бичсэн мэдээллийг л авна: нэр, утасны дугаар, сонирхсон бүтээгдэхүүн, нэмэлт тэмдэглэл, хүргэлт сонгосон бол хүргэлтийн хаяг. Бид таны картын болон дансны мэдээллийг огт асуухгүй.'] },
                { h: 'Юунд ашигладаг вэ?', items: ['Таны хүсэлт, захиалгыг хүлээн авч, тантай утсаар холбогдох', 'Үнийн санал, бэлэн байдлын мэдээлэл өгөх', 'Бараа хүргэх, хүлээлгэн өгөх, баталгааны үйлчилгээ үзүүлэх'], p: ['Үүнээс өөр зорилгоор, таны зөвшөөрөлгүйгээр ашиглахгүй.'] },
                { h: 'Бусдад дамжуулах эсэх', p: ['Таны мэдээллийг худалдахгүй, сурталчилгааны зорилгоор бусдад өгөхгүй. Захиалгыг биелүүлэхэд шаардлагатай хэмжээнд (жишээ нь хүргэлт) болон хууль тогтоомжоор шаардсан тохиолдолд л бусдад дамжуулж болно.'] },
                { h: 'Мэдээлэл бидэнд хэрхэн хүрдэг вэ?', p: [reach] },
                { h: 'Таны төхөөрөмж дээр хадгалагдах зүйл', p: ['Сагсанд хийсэн бүтээгдэхүүний код, тоо ширхэгийг л таны хөтөч өөрийн төхөөрөмж дээр хадгална. Нэр, утас, хаяг хадгалагдахгүй. Энэ сайт статистик, сурталчилгааны күүки ашигладаггүй.', 'Сайтын фонт, дүрс, зураг бүгд энэ сайт дээрээ байдаг тул үзэх үед өөр компанийн серверээс юу ч ачаалахгүй. Сайтыг GitHub Pages үйлчилгээ байршуулдаг бөгөөд таны IP хаяг техникийн шалтгаанаар тэнд бүртгэгдэж болно.'] },
                { h: 'Хадгалах хугацаа', p: ['Мэдээллийг захиалга, хүсэлтийг биелүүлэхэд шаардлагатай хугацаанд, мөн хууль тогтоомжоор хадгалахыг шаардсан хугацаанд хадгална.'] },
                { h: 'Таны эрх', p: [`Та өөрийн мэдээллийг үзэх, засуулах, устгуулахыг хүсэх, зөвшөөрлөө цуцлах эрхтэй. Хүсэлтээ ${CONFIG.EMAIL} хаяг эсвэл ${CONFIG.PHONES.map(ph => ph.label).join(', ')} утсаар ирүүлнэ үү.`] },
                { h: 'Бидний мэдээлэл', p: [[c.legalName, c.legalForm, c.registryNo && `Улсын бүртгэлийн дугаар: ${c.registryNo}`, c.regNo && `Регистрийн дугаар: ${c.regNo}`].filter(Boolean).join(' · '), `Хаяг: ${listJoin(CONFIG.LOCATIONS.map(l => l.address))}.`] }
            ]
        };
    },
    terms: () => {
        const c = CONFIG.COMPANY;
        const contact = `${CONFIG.PHONES.map(ph => ph.label).join(', ')} утас, ${CONFIG.EMAIL}`;
        return {
            title: 'Худалдах, хүргэх нөхцөл',
            sections: [
                { h: 'Ерөнхий', p: [`Энэ сайтаар ${c.legalName}-ийн бүтээгдэхүүний мэдээлэл, үнийг харуулж, захиалга болон үнийн санал авах хүсэлтийг хүлээн авна.`] },
                { h: 'Үнэ, бэлэн байдал', items: ['Үнийг төгрөгөөр (₮) харуулсан бөгөөд урьдчилан мэдэгдэлгүйгээр өөрчлөгдөж болно.', '«Үнийг лавлана уу» гэсэн бүтээгдэхүүний үнийг үнийн санал өгөхдөө мэдэгдэнэ.', 'Бүтээгдэхүүний бэлэн байдлыг захиалгыг баталгаажуулахдаа лавлана.', 'Сайт дээрх зураг нь жишээ дүрслэл бөгөөд бодит төрхөөс ялгаатай байж болно.'] },
                { h: 'Захиалга хэзээ хүчин төгөлдөр болох вэ?', p: ['Сайтаар илгээсэн захиалга нь урьдчилсан хүсэлт юм. Манай ажилтан тантай утсаар холбогдож үнэ, бэлэн байдал, хүлээн авах нөхцөлийг тохирсноор худалдах, худалдан авах хэлцэл хүчин төгөлдөр болно.'] },
                { h: 'Төлбөр', p: ['Сайт дээр онлайнаар төлбөр авахгүй бөгөөд картын болон дансны мэдээлэл асуухгүй. Төлбөрийн хэлбэр, нөхцөлийг захиалгыг баталгаажуулахдаа ажилтантай тохирно.'] },
                { h: 'Хүлээн авах', items: [`Дэлгүүрээс авах: ${listJoin(CONFIG.LOCATIONS.map(l => l.address))}.`, 'Улаанбаатар хот доторх хаягаар хүргэлт хийнэ. Хүргэлтийн нөхцөл, хугацааг захиалгыг баталгаажуулахдаа тохирно.', 'Улаанбаатараас гадуур хүргүүлэх бол утсаар лавлана уу.'] },
                { h: 'Бараагаа хүлээн авахдаа', p: ['Бараагаа хүлээн авахдаа гадна байдал, бүрэн бүтэн байдлыг шалгана уу. Гэмтэл, зөрүү илэрвэл тухай бүр бидэнд мэдэгдээрэй.'] },
                { h: 'Гомдол, буцаалт, солилт', p: [`Чанар, шаардлага хангаагүй бараатай холбоотой гомдол, солилт, буцаалтыг Монгол Улсын «Хэрэглэгчийн эрхийг хамгаалах тухай хууль» болон бусад хууль тогтоомжийн дагуу шийдвэрлэнэ. Дэлгэрэнгүйг ${contact} хаягаар лавлана уу.`] },
                { h: 'Маргаан шийдвэрлэх', p: ['Талууд маргааныг эхлээд ярилцаж, эвлэрлийн замаар шийдэхийг эрмэлзэнэ. Шийдэгдээгүй тохиолдолд Монгол Улсын хууль тогтоомжийн дагуу шийдвэрлэнэ.'] }
            ]
        };
    },
    warranty: () => {
        const contact = `${CONFIG.PHONES.map(ph => ph.label).join(', ')} утас, ${CONFIG.EMAIL}`;
        return {
            title: 'Баталгааны нөхцөл',
            sections: [
                { h: 'Каракан усан цамцтай зуух', p: [`${CONFIG.COMPANY.legalName}-аас худалдан авсан Каракан зуух бүрт үйлдвэрийн гагнуурын битүүмжлэл, усан цамцны их биеийн чанарт 5 жилийн баталгаа олгож, баталгааны гэрчилгээ гардуулна.`] },
                { h: 'Баталгаа хүчинтэй байх нөхцөл', p: ['Баталгаа нь зуухыг зөв суурилуулж, ашиглах зааврын дагуу ашигласан тохиолдолд хүчинтэй.', 'Баталгаанд хамрагдах болон хамрагдахгүй тохиолдлыг баталгааны гэрчилгээнд заасны дагуу тодорхойлно. Худалдан авахаасаа өмнө асуувал манай зөвлөх тайлбарлана.'] },
                { h: 'Суурилуулалт, аюулгүй ажиллагаа', p: ['Зуух болон ТЭН-ийг мэргэшсэн мастер, цахилгаанчнаар суурилуулах нь аюулгүй, найдвартай ажиллагаа болон баталгааны нөхцөлд чухал. Цахилгаан холболтыг зөвхөн цахилгаанаас бүрэн салгасны дараа хийнэ.'] },
                { h: 'Цахилгаан зуух, ТЭН болон бусад бүтээгдэхүүн', p: ['5 жилийн баталгаа нь Каракан зуухад хамаарна. Цахилгаан зуух, халаалтын ТЭН болон бусад бүтээгдэхүүний баталгааны нөхцөл бүтээгдэхүүнээс хамаарах тул захиалгыг баталгаажуулахдаа танд урьдчилан мэдэгдэнэ.'] },
                { h: 'Баталгаат үйлчилгээ авах', p: [`Асуудал гарвал ${contact} хаягаар бидэнтэй холбогдоно уу. Бид шалтгааныг тодорхойлж, баталгаанд хамаарах эсэхийг танд мэдэгдэнэ.`] },
                { h: 'Таны эрх', p: ['Энэ нөхцөл нь Монгол Улсын хууль тогтоомжоор хэрэглэгчид олгосон эрхийг хязгаарлахгүй.'] }
            ]
        };
    }
};

const POLICY_TAB_BASE = 'shrink-0 whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition';
function policySectionHTML(s) {
    return `
        <section>
            <h4 class="font-bold text-white mb-1.5">${esc(s.h)}</h4>
            ${(s.p || []).map(t => `<p class="mb-2 last:mb-0">${esc(t)}</p>`).join('')}
            ${s.items ? `<ul class="list-disc pl-5 space-y-1 mb-2 last:mb-0">${s.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>` : ''}
        </section>`;
}
// Switch the text inside the open dialog. The tab buttons are created once, so keyboard focus stays on the tab.
function showPolicy(key) {
    if (!POLICIES[key]) return;
    const tabs = $('policy-tabs');
    if (!tabs.children.length) {
        tabs.innerHTML = POLICY_ORDER.map(k => `<button type="button" data-policy="${k}" onclick="showPolicy('${k}')">${esc(POLICY_LABELS[k])}</button>`).join('');
    }
    [...tabs.children].forEach(btn => {
        const on = btn.dataset.policy === key;
        btn.setAttribute('aria-pressed', String(on));
        btn.className = POLICY_TAB_BASE + (on ? ' bg-red-600 text-white' : ' bg-slate-800 text-slate-300 hover:bg-slate-700');
    });
    const policy = POLICIES[key]();
    $('policy-title').textContent = policy.title;
    $('policy-body').innerHTML = policy.sections.map(policySectionHTML).join('');
    $('policy-body').scrollTop = 0;
    $('policy-updated').textContent = 'Сүүлд шинэчилсэн: ' + CONFIG.POLICIES_UPDATED;
}
function openPolicy(key) {
    showPolicy(key);
    showModal('policy-modal');
}
function closePolicy() { hideModal('policy-modal'); }

// ---------- Heat calculator ----------
function runHeatCalculator() {
    const areaInput = parseFloat($('calc-area').value);
    const heightFactor = parseFloat($('calc-height').value);
    const insulationFactor = parseFloat($('calc-insulation').value);
    const outputBox = $('calc-output');

    if (!areaInput || areaInput <= 0) {
        outputBox.innerHTML = `
            <div class="text-slate-400 text-sm flex items-center gap-2">
                <i class="fa-solid fa-circle-info text-red-500"></i>
                <span>Талбайн хэмжээгээ (м²) зөв оруулна уу.</span>
            </div>
        `;
        return;
    }

    // Adjusted effective heating area
    const effectiveArea = Math.round(areaInput * heightFactor * insulationFactor);
    const recommended = PRODUCTS.find(p => effectiveArea <= p.area);

    // Bigger than the largest Karakan: do not silently recommend a boiler that is too small.
    if (!recommended) {
        const largest = PRODUCTS[PRODUCTS.length - 1];
        outputBox.innerHTML = `
            <div class="space-y-2">
                <div class="flex flex-wrap items-center gap-2">
                    <span class="text-xs font-bold uppercase tracking-wider bg-amber-500 text-slate-950 px-2.5 py-1 rounded-lg">Тусгай тооцоо хэрэгтэй</span>
                    <span class="text-xs text-slate-400">Тооцоонд орсон талбай: <strong class="text-slate-200">${effectiveArea} м²</strong></span>
                </div>
                <div class="text-xl sm:text-2xl font-black text-white">Нэг зуух хүрэлцэхгүй байж магадгүй</div>
                <p class="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
                    <i class="fa-solid fa-triangle-exclamation text-amber-400 mt-0.5"></i>
                    <span>Хамгийн том загвар (${esc(largest.name)}) ${largest.area} м² хүртэл халаана. Таны талбайд тохирсон шийдлийг манай мэргэжилтнээс асууна уу.</span>
                </p>
            </div>
            <div class="flex flex-wrap items-center gap-3 w-full lg:w-auto shrink-0">
                <button type="button" onclick="openSpecsModal('${largest.id}')" class="flex-1 lg:flex-initial bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold px-4 py-3.5 rounded-xl text-sm transition">
                    ${esc(largest.name)} үзэх
                </button>
                <a href="tel:${CONFIG.PHONES[0].tel}" class="flex-1 lg:flex-initial bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition shadow-lg shadow-red-600/25 flex items-center justify-center gap-2">
                    <i class="fa-solid fa-phone"></i>
                    <span>${CONFIG.PHONES[0].label}</span>
                </a>
            </div>
        `;
        return;
    }

    const coalTip = effectiveArea <= 100
        ? 'Өдөрт дунджаар 1–1.5 шуудай сайжруулсан түлш эсвэл нүүрс зарцуулна.'
        : effectiveArea <= 140
        ? 'Өдөрт дунджаар 1.5–2.5 шуудай түлш зарцуулж, дулаанаа жигд барина.'
        : 'Том галлагааны хөндийтэй тул нэг галлалтаар 6–8 цаг дулаан барина.';

    const electric = ELECTRIC_PRODUCTS.find(p => effectiveArea <= p.area);
    const electricLine = electric ? `
                <p class="text-xs sm:text-sm text-slate-300 flex items-center gap-2">
                    <i class="fa-solid fa-bolt text-sky-400"></i>
                    <span>Цахилгаанаар халаах бол: <button type="button" onclick="openSpecsModal('${electric.id}')" class="font-bold text-sky-300 hover:text-sky-200 underline underline-offset-2">${esc(electric.name)}</button> <span class="text-slate-400">(${electric.voltage} В)</span></span>
                </p>` : '';

    outputBox.innerHTML = `
        <div class="space-y-2">
            <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-bold uppercase tracking-wider bg-red-600 text-white px-2.5 py-1 rounded-lg">Санал болгох загвар</span>
                <span class="text-xs text-slate-400">Тооцоонд орсон талбай: <strong class="text-slate-200">${effectiveArea} м²</strong></span>
            </div>
            <div class="text-2xl sm:text-3xl font-black text-white">
                ${esc(recommended.name)} <span class="text-red-500 ml-2">${formatMNT(recommended.price)}</span>
            </div>
            <p class="text-xs sm:text-sm text-slate-300 flex items-center gap-2">
                <i class="fa-solid fa-fire text-amber-400"></i>
                <span>${coalTip}</span>
            </p>${electricLine}
        </div>
        <div class="flex flex-wrap items-center gap-3 w-full lg:w-auto shrink-0">
            <button type="button" onclick="openSpecsModal('${recommended.id}')" class="flex-1 lg:flex-initial bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold px-4 py-3.5 rounded-xl text-sm transition">
                Дэлгэрэнгүй
            </button>
            <button type="button" onclick="addToCart('${recommended.id}')" class="flex-1 lg:flex-initial bg-red-600 hover:bg-red-500 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition shadow-lg shadow-red-600/25 flex items-center justify-center gap-2">
                <i class="fa-solid fa-cart-plus"></i>
                <span>Сагсанд хийх</span>
            </button>
            <a href="tel:${esc(primaryPhone().tel)}" class="w-full lg:w-auto bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition flex items-center justify-center gap-2"><i class="fa-solid fa-phone"></i><span>Залгаад захиалах ${esc(primaryPhone().label)}</span></a>
        </div>
    `;
}

// ---------- Technical specs modal ----------
function specRows(p) {
    if (p.type === 'bearing') {
        return [
            ['Төрөл:', p.name, 'text-white'],
            ['Цуврал (дугаар):', p.series, 'bz-price'],
            ['Хэрэглээ:', p.use, 'text-white'],
            ['Хэмжээ, брэнд:', 'Хуучин подшипникийн дугаараар тулгаж сонгоно', 'text-white']
        ];
    }
    if (p.kind === 'column') {
        return [
            ['Төрөл', 'Гидрантын багана (колонка)', 'text-white'],
            ['Зориулалт', 'Газар доорх гидрант нээж ус авах', 'text-white'],
            ['Гаралт', '2, тус бүр хаалттай', 'text-amber-400'],
            ['Ажлын даралт (ердийн)', '1 МПа (10 бар) хүртэл', 'text-white'],
            ['Материал, жин', 'Лавлана уу', 'text-white']
        ];
    }
    if (p.type === 'hydrant') {
        return [
            ['Төрөл', 'Газар доорх', 'text-white'],
            ['Их биеийн материал', 'Ширэм', 'text-white'],
            ['Өндөр (H)', `${p.height} м`, 'text-amber-400'],
            ['Зэврэлт', 'Зэвэнд тэсвэртэй', 'text-white'],
            ['Их биеийн дотор голч (ердийн)', '125 мм', 'text-sky-400'],
            ['Ажлын даралт (ердийн)', '1 МПа (10 бар) хүртэл', 'text-white'],
            // GOST 8220-85: at most 95 kg at 1 m, and 10 kg more or less for every 0.25 m
            ['Жин (ердийн)', `${95 + (p.height - 1) * 40} кг хүртэл`, 'text-white']
        ];
    }
    if (p.type === 'heater') {
        return [
            ['Чадал:', p.powerKw, 'text-amber-400'],
            ['Төрөл:', 'Халаалтын ТЭН (сэлбэг)', 'text-white'],
            ['Зориулалт:', 'ЭВПМ «Сангай» цахилгаан зуух', 'text-white'],
            ['Хүчдэл:', '220 В эсвэл 380 В — захиалахдаа тодруулна', 'text-white'],
            ['Холболт, урт:', 'Хуучин ТЭН-тэй тулгаж баталгаажуулна', 'text-white']
        ];
    }
    if (p.type === 'electric') {
        return [
            ['Халаах талбай (ойролцоо):', `≈${p.area} м²`, 'text-white'],
            ['Дулааны чадал:', p.powerKw, 'text-amber-400'],
            ['Ажиллах хүчдэл:', `${p.voltage} В (${p.phases} фаз)`, 'text-white'],
            [p.phases === 3 ? 'Гүйдэл (фаз тус бүр, ойролцоо):' : 'Гүйдэл (ойролцоо):', `~${Math.round(electricAmps(p))} А`, 'text-white'],
            ['Энерги:', 'Цахилгаан', 'text-white']
        ];
    }
    return [
        ['Халаах талбай:', `${p.area} м²`, 'text-white'],
        ['Дулааны чадал:', p.powerKw, 'text-amber-400'],
        ['Зуухны жин:', p.weightKg, 'text-white'],
        ['Яндангийн диаметр:', p.flueDiameter, 'text-white'],
        ['Усны багтаамж:', p.waterVolume, 'text-sky-400'],
        ['Гангийн зузаан:', p.steelThickness, 'text-white'],
        ['Овор хэмжээ (У×Ө×Ө):', p.dimensions, 'text-white']
    ];
}

function openSpecsModal(productId) {
    const product = findProduct(productId);
    if (!product) return;
    const t = THEME[product.type];
    const priced = product.price != null;
    const note = product.type === 'karakan' ? '5 жилийн баталгаатай'
        : product.type === 'heater' ? 'Тохирцыг захиалахын өмнө баталгаажуулна'
        : 'Баталгаа, бэлэн байдлыг лавлана уу';
    const safety = product.type === 'heater' ? `
                <p class="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
                    <i class="fa-solid fa-triangle-exclamation text-amber-400 mt-0.5"></i>
                    <span>ТЭН-ийг сольж суулгахын өмнө зуухыг цахилгаанаас бүрэн салгаарай. Суурилуулалтыг мэргэшсэн цахилгаанчин хийнэ үү.</span>
                </p>` : '';

    const photo = photoFor(product);
    // The credit line stays hidden until the photo has really loaded (see photoLoaded)
    const photoCredit = photo
        ? `<p data-photo-credit="${photo.key}" class="invisible mt-3 text-[11px] text-slate-400 leading-snug flex items-start gap-1.5 text-left">${photoCreditHTML(photo.key, true)}</p>`
        : '';

    $('modal-title').textContent = `${product.name} — Техникийн дэлгэрэнгүй`;
    $('modal-body').innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-6 ${photo ? 'items-start' : 'items-center'}">
            <div class="sm:col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-6 text-center">
                ${productVisualHTML(product, 'h-56')}${photoCredit}
                <div class="mt-3 ${priced ? 'text-2xl' : 'text-lg'} font-black ${t.price}">${esc(priceLabel(product))}</div>
                <div class="text-xs ${product.type === 'karakan' ? 'text-emerald-400' : 'text-slate-400'} font-semibold mt-1">${note}</div>
            </div>
            <div class="sm:col-span-7 space-y-4">
                <p class="text-slate-300 text-sm leading-relaxed">${esc(product.fullDesc)}</p>
                <div class="bg-slate-950 border border-slate-800 rounded-2xl divide-y divide-slate-800 text-sm">
                    ${specRows(product).map(([label, value, cls]) => `<div class="flex justify-between gap-4 px-4 py-2.5"><span class="text-slate-400">${label}</span><span class="font-bold text-right ${cls}">${esc(value)}</span></div>`).join('')}
                </div>${safety}
                ${priced ? `
                <button type="button" onclick="addToCart('${product.id}'); closeSpecsModal();" class="w-full ${t.buy} text-white font-bold py-3.5 rounded-xl transition shadow-lg flex items-center justify-center gap-2">
                    <i class="fa-solid fa-cart-plus"></i>
                    <span>Сагсанд нэмэх (${formatMNT(product.price)})</span>
                </button>` : `
                <button type="button" onclick="requestQuote('${product.id}')" class="w-full ${t.buy} text-white font-bold py-3.5 rounded-xl transition shadow-lg flex items-center justify-center gap-2">
                    <i class="fa-solid fa-envelope-open-text"></i>
                    <span>Үнэ лавлах</span>
                </button>`}
            </div>
        </div>
    `;
    showModal('specs-modal');
}
function closeSpecsModal() { hideModal('specs-modal'); }

// Unpriced product: pre-select it in the contact form and jump there
function requestQuote(productId) {
    const product = findProduct(productId);
    if (!product) return;
    closeSpecsModal();
    closeSearchModal();
    closeCartDrawer();
    if (!$('contact-model')) { location.href = 'holboo-barih.html#' + product.id; return; } // the form is on the contact page
    fillQuote(product);
}
// The contact form with a product already chosen (also used when the page opens as holboo-barih.html#product-id)
function fillQuote(product) {
    $('contact-model').value = product.id;
    const note = $('contact-note');
    if (!note.value.trim()) note.value = `${product.name} — үнийн санал авмаар байна.`;
    $('contact').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => $('contact-name').focus({ preventScroll: true }), 700);
}

// ---------- Shopping cart ----------
const CART_KEY = 'ahai-bayan-cart-v1';
let cart = [];
let deliveryMethod = 'pickup';

// Only ids and quantities are stored; names and prices always come from the product list above.
function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
        const merged = new Map();
        (Array.isArray(saved) ? saved : []).forEach(row => {
            const product = findProduct(row && row.id);
            if (!product || product.price == null) return;
            const qty = parseInt(row.qty, 10) || 1;
            const prev = merged.get(product.id);
            merged.set(product.id, { ...product, qty: Math.max(1, Math.min(99, (prev ? prev.qty : 0) + qty)) });
        });
        return [...merged.values()];
    } catch (e) {
        return [];
    }
}
function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart.map(i => ({ id: i.id, qty: i.qty })))); } catch (e) { /* storage unavailable */ }
}

function addToCart(productId) {
    const product = findProduct(productId);
    if (!product) return;
    if (product.price == null) { requestQuote(productId); return; }

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty = Math.min(99, existing.qty + 1);
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCartUI();
    showToast('Сагсанд орлоо', `${product.name} (${formatMNT(product.price)}) сагсанд орлоо.`);
}

function updateItemQty(productId, delta) {
    const idx = cart.findIndex(item => item.id === productId);
    if (idx === -1) return;

    cart[idx].qty = Math.min(99, cart[idx].qty + delta);
    if (cart[idx].qty <= 0) {
        cart.splice(idx, 1);
    }
    updateCartUI();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

const cartTotal = () => cart.reduce((sum, item) => sum + item.price * item.qty, 0);

function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

    $('cart-badge').textContent = totalQty;
    $('drawer-count-pill').textContent = `${totalQty} ш`;
    $('cart-total-amount').textContent = formatMNT(cartTotal());
    // The 5-year warranty is a Karakan promise; only show it when the cart holds nothing else.
    $('cart-warranty-row').classList.toggle('hidden', cart.length === 0 || cart.some(item => item.type !== 'karakan'));
    saveCart();

    const listContainer = $('cart-items-list');
    const checkoutWrapper = $('checkout-form-wrapper');
    $('cart-footer').classList.toggle('hidden', cart.length === 0); // nothing to pay or send yet

    if (cart.length === 0) {
        listContainer.innerHTML = `
            <div class="text-center py-12 bg-slate-950/60 border border-slate-800/80 rounded-2xl p-6">
                <i class="fa-solid fa-cart-arrow-down text-4xl text-slate-600 mb-3"></i>
                <p class="text-slate-300 font-bold">Таны сагс хоосон байна</p>
                <p class="text-slate-400 text-xs mt-1 mb-4">Зуухаа сонгоход тусламж хэрэгтэй бол залгаарай, хамт сонгоё: ${phoneLinksHTML('text-red-400 font-semibold hover:underline')}</p>
                <button type="button" onclick="location.href = 'zuuh.html';" class="bg-slate-800 hover:bg-red-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition">
                    Загварууд үзэх
                </button>
            </div>
        `;
        checkoutWrapper.classList.add('hidden');
        return;
    }

    checkoutWrapper.classList.remove('hidden');
    listContainer.innerHTML = cart.map(item => `
        <div class="bg-slate-950 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-3">
            <div class="min-w-0">
                <div class="font-bold text-white text-sm">${esc(item.name)}</div>
                <div class="text-red-400 font-extrabold text-sm mt-0.5">${formatMNT(item.price)}</div>
                <div class="text-[11px] text-slate-400">${esc(item.powerKw)}${item.type === 'karakan' ? ' • 5 жил баталгаа' : ''}</div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
                <div class="flex items-center bg-slate-900 border border-slate-700 rounded-xl overflow-hidden">
                    <button type="button" aria-label="${esc(item.name)}: нэгээр хасах" onclick="updateItemQty('${item.id}', -1)" class="w-8 h-8 text-slate-300 hover:bg-slate-800 font-bold transition">-</button>
                    <span class="px-2.5 text-xs font-black text-white" aria-live="polite" aria-label="${item.qty} ширхэг">${item.qty}</span>
                    <button type="button" aria-label="${esc(item.name)}: нэгээр нэмэх" onclick="updateItemQty('${item.id}', 1)" class="w-8 h-8 text-slate-300 hover:bg-slate-800 font-bold transition">+</button>
                </div>
                <button type="button" onclick="removeFromCart('${item.id}')" aria-label="${esc(item.name)} сагснаас устгах" class="w-8 h-8 rounded-xl bg-red-950/50 hover:bg-red-600 text-red-400 hover:text-white flex items-center justify-center transition">
                    <i class="fa-solid fa-trash-can text-xs"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function openCartDrawer() {
    $('toast-container').replaceChildren(); // an "added to cart" toast would cover the total and the checkout button
    setDrawer('cart-overlay', 'cart-drawer', true);
}
function closeCartDrawer() { setDrawer('cart-overlay', 'cart-drawer', false); }

function setDeliveryMethod(method) {
    deliveryMethod = method;
    const pickupBtn = $('delivery-pickup-btn');
    const ubBtn = $('delivery-ub-btn');
    const addrGroup = $('checkout-address-group');
    const on = 'py-2.5 px-3 rounded-xl border border-red-500 bg-red-600/15 text-white text-xs font-bold flex flex-col items-center gap-1 transition';
    const off = 'py-2.5 px-3 rounded-xl border border-slate-700 bg-slate-950 text-slate-300 text-xs font-bold flex flex-col items-center gap-1 transition';

    pickupBtn.className = method === 'pickup' ? on : off;
    ubBtn.className = method === 'pickup' ? off : on;
    pickupBtn.setAttribute('aria-pressed', String(method === 'pickup'));
    ubBtn.setAttribute('aria-pressed', String(method !== 'pickup'));
    addrGroup.classList.toggle('hidden', method === 'pickup');
    // Which shop to collect from: only asked for pick-up, and only when there is more than one shop
    $('checkout-pickup-group').classList.toggle('hidden', method !== 'pickup' || CONFIG.LOCATIONS.length < 2);
}

function renderPickupOptions() {
    $('checkout-pickup').innerHTML = CONFIG.LOCATIONS.map(l => `<option value="${esc(l.id)}">${esc(l.address)}</option>`).join('');
    $('pickup-sub').textContent = CONFIG.LOCATIONS.length > 1 ? `${CONFIG.LOCATIONS.length} салбараас сонгоно` : CONFIG.LOCATIONS[0].short;
    setDeliveryMethod(deliveryMethod);
}
const pickupLocation = () => CONFIG.LOCATIONS.find(l => l.id === $('checkout-pickup').value) || CONFIG.LOCATIONS[0];

// ---------- Getting orders / requests to the business ----------
function buildMailto(subject, text) {
    return `mailto:${CONFIG.EMAIL}?subject=${encodeURIComponent('Ахай Баян — ' + subject)}&body=${encodeURIComponent(text)}`;
}

// Returns { sent: true } when the request really reached CONFIG.FORM_ENDPOINT.
// Returns { sent: false, mailto } when no endpoint is configured (nothing has been sent!).
// Throws when the endpoint is configured but the request failed.
async function deliverToBusiness(subject, data, text) {
    const robot = ['contact-website', 'checkout-website'].some(id => $(id) && $(id).value !== '');
    if (!CONFIG.FORM_ENDPOINT || robot) return { sent: false, mailto: buildMailto(subject, text) };
    const res = await fetch(CONFIG.FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ _subject: 'Ахай Баян — ' + subject, _template: 'table', _captcha: 'false', subject: 'Ахай Баян — ' + subject, ...data, message: text })
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    // FormSubmit answers 200 with success "false" (e.g. before the form is activated): that is NOT delivered.
    const reply = await res.json().catch(() => ({}));
    if (reply.success === false || reply.success === 'false') throw new Error(reply.message || 'not delivered');
    return { sent: true };
}

// Result dialog. variant 'success' = delivered; 'pending' = NOT delivered yet, visitor must send it.
function openReceipt({ variant, kicker, title, message, lines, mailto }) {
    const ok = variant === 'success';
    $('receipt-icon').className = 'w-16 h-16 rounded-full border flex items-center justify-center text-3xl mx-auto mb-5 ' +
        (ok ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' : 'bg-amber-500/20 border-amber-500/40 text-amber-400');
    $('receipt-icon').innerHTML = ok ? '<i class="fa-solid fa-check"></i>' : '<i class="fa-solid fa-envelope-open-text"></i>';
    $('receipt-kicker').className = 'text-xs font-bold uppercase tracking-widest ' + (ok ? 'text-emerald-400' : 'text-amber-400');
    $('receipt-kicker').textContent = kicker;
    $('receipt-title').textContent = title;
    $('receipt-message').textContent = message;
    $('receipt-details').innerHTML = lines.map(([label, value, strong]) => `
        <div class="${strong ? 'pt-2 border-t border-slate-800 ' : ''}flex justify-between gap-4"><span class="text-slate-400">${esc(label)}</span><span class="font-bold text-right ${strong === 'total' ? 'text-red-500' : 'text-white'}">${esc(value)}</span></div>
    `).join('');

    const actions = $('receipt-actions');
    if (ok) {
        actions.classList.add('hidden');
        actions.innerHTML = '';
    } else {
        actions.classList.remove('hidden');
        actions.innerHTML = `
            <a href="${esc(mailto)}" class="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3.5 rounded-xl transition flex items-center justify-center gap-2">
                <i class="fa-solid fa-paper-plane"></i><span>Имэйлээр илгээх</span>
            </a>
            <div class="grid grid-cols-2 gap-2.5">
                ${CONFIG.PHONES.map(ph => `<a href="tel:${ph.tel}" class="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 text-sm"><i class="fa-solid fa-phone"></i>${ph.label}</a>`).join('')}
            </div>
        `;
    }
    $('receipt-close').className = 'w-full font-bold py-3.5 rounded-xl transition text-white ' + (ok ? 'bg-red-600 hover:bg-red-700' : 'bg-slate-800 hover:bg-slate-700');
    showModal('receipt-modal');
}
function closeReceiptModal() { hideModal('receipt-modal'); }

function invalidField(fieldId, title, message) {
    showToast(title, message, 'error');
    const field = $(fieldId);
    let err = document.getElementById(fieldId + '-err');
    if (!err) {
        err = document.createElement('p');
        err.id = fieldId + '-err';
        err.className = 'field-err';
        field.insertAdjacentElement('afterend', err);
    }
    err.textContent = '⚠ ' + message;
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', err.id);
    field.addEventListener('input', () => { field.removeAttribute('aria-invalid'); field.removeAttribute('aria-describedby'); err.remove(); }, { once: true });
    field.focus();
}

async function completeCheckout() {
    if (cart.length === 0) {
        showToast('Сагс хоосон байна', 'Эхлээд хэрэгтэй бараагаа сагсанд хийнэ үү.', 'error');
        return;
    }

    const name = $('checkout-name').value.trim();
    const phoneDigits = normalizePhone($('checkout-phone').value);
    const address = $('checkout-address').value.trim();

    if (name.length < 2) {
        invalidField('checkout-name', 'Нэрээ оруулна уу', 'Захиалагчийн нэрийг бичнэ үү.');
        return;
    }
    if (!phoneDigits) {
        invalidField('checkout-phone', 'Утасны дугаар буруу байна', '8 оронтой дугаараа оруулна уу. Жишээ: 9911-2233');
        return;
    }
    if (deliveryMethod === 'delivery' && address.length < 5) {
        invalidField('checkout-address', 'Хаяг оруулна уу', 'Улаанбаатар хот доторх хүргэлтийн хаягаа дэлгэрэнгүй бичнэ үү.');
        return;
    }

    const shop = pickupLocation();
    const receiveText = deliveryMethod === 'pickup' ? 'Дэлгүүрээс авна: ' + shop.address : 'УБ хүргэлт: ' + address;
    const order = {
        number: 'AB-' + Math.floor(10000 + Math.random() * 90000),
        name,
        phone: formatPhone(phoneDigits),
        delivery: receiveText,
        pickupLocation: deliveryMethod === 'pickup' ? shop.address : '',
        items: cart.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price })),
        total: cartTotal()
    };
    const text = [
        `Захиалгын дугаар: ${order.number}`,
        `Захиалагч: ${order.name}`,
        `Утас: ${order.phone}`,
        `Хүлээн авах: ${order.delivery}`,
        '',
        'Захиалсан бараа:',
        ...order.items.map(i => `- ${i.name} × ${i.qty} ш = ${formatMNT(i.price * i.qty)}`),
        '',
        `Нийт дүн: ${formatMNT(order.total)}`
    ].join('\n');
    const lines = [
        ['Захиалгын дугаар:', order.number],
        ['Захиалагч:', `${order.name} (${order.phone})`],
        ['Хүлээн авах:', receiveText],
        ['Сонгосон бараа:', order.items.map(i => `${i.name} × ${i.qty} ш`).join(', ')],
        ['Нийт дүн:', formatMNT(order.total), 'total']
    ];

    const submitBtn = $('checkout-submit');
    submitBtn.disabled = true;
    submitBtn.classList.add('opacity-60', 'cursor-wait');
    try {
        const result = await deliverToBusiness('Захиалга ' + order.number, order, text);
        closeCartDrawer();
        if (result.sent) {
            cart = [];
            ['checkout-name', 'checkout-phone', 'checkout-address'].forEach(id => { $(id).value = ''; });
            updateCartUI();
            openReceipt({
                variant: 'success',
                kicker: 'Амжилттай бүртгэгдлээ',
                title: `Баярлалаа, ${greetingName(name)}!`,
                message: `Таны захиалгыг ${CONFIG.COMPANY.legalName} хүлээн авлаа. Манай ажилтан ${order.phone} дугаарт удахгүй холбогдож, үнэ, бэлэн байдлыг баталгаажуулна.`,
                lines
            });
        } else {
            // Nothing was sent: say so, keep the cart, hand the visitor a ready-made e-mail and the phone numbers.
            openReceipt({
                variant: 'pending',
                kicker: 'Дахиад нэг алхам үлдлээ',
                title: 'Захиалга хараахан илгээгдээгүй байна',
                message: 'Захиалга одоогоор илгээгдээгүй байна. «Имэйлээр илгээх» товчийг дарж илгээнэ үү, эсвэл утсаар залгаж баталгаажуулна уу.',
                lines,
                mailto: result.mailto
            });
        }
    } catch (err) {
        showToast('Илгээж чадсангүй', 'Имэйлээр илгээх эсвэл утсаар залгана уу.', 'error');
        closeCartDrawer();
        openReceipt({
            variant: 'pending',
            kicker: 'Илгээгдээгүй',
            title: 'Захиалга илгээгдсэнгүй',
            message: 'Илгээх үед алдаа гарлаа. Интернэтээ шалгаад дахин оролдоно уу. Захиалгыг имэйлээр илгээх эсвэл утсаар залгана уу.',
            lines,
            mailto: buildMailto('Захиалга ' + order.number, text)
        });
    } finally {
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-60', 'cursor-wait');
    }
}

// Quick callback form
async function submitQuickOrder(event) {
    event.preventDefault();
    const form = event.target;
    const name = $('contact-name').value.trim();
    const phoneDigits = normalizePhone($('contact-phone').value);
    const select = $('contact-model');
    const model = select.options[select.selectedIndex].text;
    const note = $('contact-note').value.trim();

    if (name.length < 2) {
        invalidField('contact-name', 'Нэрээ оруулна уу', 'Нэрээ бичнэ үү.');
        return;
    }
    if (!phoneDigits) {
        invalidField('contact-phone', 'Утасны дугаар буруу байна', '8 оронтой дугаараа оруулна уу. Жишээ: 9911-2233');
        return;
    }

    const phone = formatPhone(phoneDigits);
    const data = { name, phone, model, note };
    const text = [`Нэр: ${name}`, `Утас: ${phone}`, `Сонирхож буй загвар: ${model}`, `Тэмдэглэл: ${note || '-'}`].join('\n');
    const lines = [['Нэр:', name], ['Утас:', phone], ['Загвар:', model]];
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.classList.add('opacity-60', 'cursor-wait');

    try {
        const result = await deliverToBusiness('Эргэн холбогдох хүсэлт', data, text);
        if (result.sent) {
            showToast('Хүсэлт амжилттай илгээгдлээ', `${name}, таны хүсэлтийг хүлээн авлаа. Манай ажилтан ${phone} дугаар руу удахгүй холбогдоно.`);
            form.reset();
        } else {
            openReceipt({
                variant: 'pending',
                kicker: 'Дахиад нэг алхам үлдлээ',
                title: 'Хүсэлт хараахан илгээгдээгүй байна',
                message: 'Хүсэлт одоогоор илгээгдээгүй байна. «Имэйлээр илгээх» товчийг дарж илгээнэ үү, эсвэл утсаар залгана уу.',
                lines,
                mailto: result.mailto
            });
        }
    } catch (err) {
        showToast('Илгээж чадсангүй', 'Имэйлээр илгээх эсвэл утсаар залгана уу.', 'error');
        openReceipt({
            variant: 'pending',
            kicker: 'Илгээгдээгүй',
            title: 'Хүсэлт илгээгдсэнгүй',
            message: 'Илгээх үед алдаа гарлаа. Интернэтээ шалгаад дахин оролдоно уу. Хүсэлтийг имэйлээр илгээх эсвэл утсаар залгана уу.',
            lines,
            mailto: buildMailto('Эргэн холбогдох хүсэлт', text)
        });
    } finally {
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-60', 'cursor-wait');
    }
}

// ---------- Mobile navigation ----------
function closeMobileMenu() { setDrawer('mobile-menu-overlay', 'mobile-menu-drawer', false); }
function toggleMobileMenu() {
    setDrawer('mobile-menu-overlay', 'mobile-menu-drawer', $('mobile-menu-overlay').classList.contains('hidden'));
}

// ---------- FAQ accordion ----------
function toggleFaq(button) {
    const content = button.nextElementSibling;
    const icon = button.querySelector('i');
    const isHidden = content.classList.contains('hidden');

    content.classList.toggle('hidden');
    button.setAttribute('aria-expanded', String(isHidden));
    icon.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
}

// ---------- Quick search ----------
function searchText(p) {
    if (!p._search) {
        // Extra spellings so that Latin typing ("tsahilgaan zuuh halaaltiin teen") finds things too
        const kind = {
            electric: 'цахилгаан зуух electric tsahilgaan tsahillgaan zuuh сангай sangai sangay эвпм evpm',
            heater: 'тэн ten teen халаалтын халаагуур сэлбэг halaaltiin halaalt цахилгаан зуух electric tsahilgaan tsahillgaan zuuh сангай sangai sangay тэнб-п',
            karakan: 'каракан karakan зуух zuuh',
            hydrant: (p.kind === 'column' ? 'багана bagana колонка kolonka кпа kpa column ' : '') + 'галын гидрант пожарный гидрант чугунный чугун ширэм ширмэн hydrant gidrant galiin galyn shirmen cast iron',
            bearing: 'подшипник podshipnik podshipnek холхивч holhivch bearing ' + (p.series || '').toLowerCase()
        }[p.type];
        // A ТЭН's description names the boilers it fits, so it is left out: searching "каракан" must find boilers only
        const desc = p.type === 'heater' ? '' : p.shortDesc;
        p._search = `${p.name} ${p.id} ${p.area ?? ''} ${p.powerKw} ${kind} ${desc}`.toLowerCase();
    }
    return p._search;
}

function openSearchModal() {
    showModal('search-modal');
    const input = $('quick-search-input');
    input.value = '';
    handleQuickSearch('');
    setTimeout(() => input.focus(), 50);
}
function closeSearchModal() { hideModal('search-modal'); }

function handleQuickSearch(query) {
    // Every word the visitor types must match, in any order ("цахилгаан 12", "tsahillgaan 12").
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const results = ALL_PRODUCTS.filter(p => words.every(w => searchText(p).includes(w)));

    const container = $('quick-search-results');
    if (results.length === 0) {
        container.innerHTML = `<p class="text-center text-slate-400 text-sm py-6">Тохирох загвар олдсонгүй. Хайсан зүйлээ утсаар лавлаарай: ${phoneLinksHTML('text-red-400 font-semibold hover:underline')}</p>`;
        return;
    }

    container.innerHTML = results.map(p => `
        <div class="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 transition">
            <div class="min-w-0">
                <div class="font-bold text-sm text-white">${esc(p.name)} <span class="text-xs text-slate-400 font-normal">(${esc(p.powerKw)})</span></div>
                <div class="text-xs ${p.price == null ? 'text-slate-400' : 'text-red-400'} font-bold">${esc(priceLabel(p))}</div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
                <button type="button" onclick="closeSearchModal(); openSpecsModal('${p.id}');" class="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg font-semibold">Үзэх</button>
                ${p.price == null
                    ? `<button type="button" onclick="requestQuote('${p.id}')" class="text-xs ${(THEME[p.type] || THEME.electric).quote} text-white px-3 py-1.5 rounded-lg font-bold">Үнэ лавлах</button>`
                    : `<button type="button" onclick="addToCart('${p.id}'); closeSearchModal();" class="text-xs bg-red-600 hover:bg-red-500 text-white px-3 py-1.5 rounded-lg font-bold">+ Сагс</button>`}
            </div>
        </div>
    `).join('');
}

// ---------- Opening hours (computed in Ulaanbaatar time, not hard-coded) ----------
// Only shops with known hours get a status line; the others say "ask by phone".
function updateOpenStatus() {
    let now;
    try {
        const parts = new Intl.DateTimeFormat('en-GB', { timeZone: CONFIG.TIMEZONE, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
        now = Number(parts.find(x => x.type === 'hour').value) * 60 + Number(parts.find(x => x.type === 'minute').value);
    } catch (e) {
        now = null;
    }
    const toMinutes = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
    CONFIG.LOCATIONS.filter(loc => loc.hours).forEach(loc => {
        const el = document.querySelector(`[data-open-status="${loc.id}"]`);
        if (!el) return;
        let text = '';
        let cls = 'text-xs mt-1 font-semibold';
        if (now !== null) {
            const open = toMinutes(loc.hours.open);
            const close = toMinutes(loc.hours.close);
            const isOpen = now >= open && now < close;
            cls += isOpen ? ' text-emerald-400' : ' text-amber-400';
            text = isOpen
                ? `● Одоо нээлттэй · ${loc.hours.close} хүртэл`
                : `● Одоо хаалттай · ${now < open ? 'өнөөдөр' : 'маргааш'} ${loc.hours.open} цагт нээнэ`;
        }
        el.className = cls;
        if (el.textContent !== text) el.textContent = text; // an unchanged line must not be re-announced every minute
    });
}

// ---------- Initialize page ----------
window.addEventListener('DOMContentLoaded', () => {
    cart = loadCart();
    // Every page has the header, footer, cart and pop-ups; the parts below exist only on their own page.
    renderInlineContacts();
    renderFooterContact();
    renderCompanyInfo();
    renderPickupOptions();
    renderFooterModels();
    if ($('contact-model')) populateModelSelect();
    if ($('locations-grid')) renderLocations();
    if ($('product-grid')) { renderProducts('all'); renderComparisonTable(); }
    if ($('electric-grid')) renderElectric();
    if ($('heater-grid')) renderHeaters();
    if ($('hydrant-grid')) renderHydrants();
    if (SHOW_BEARINGS && $('bearing-grid')) renderBearings();
    if ($('testimonials')) $('testimonials').hidden = !CONFIG.SHOW_TESTIMONIALS;
    renderPhotoCredits();
    if ($('calc-area')) runHeatCalculator();
    { const k = PRODUCTS.filter(p => p.price != null); if (k.length) document.querySelectorAll('[data-from-price]').forEach(el => { el.textContent = formatMNT(Math.min(...k.map(p => p.price))); }); }
    { const wanted = $('contact-model') && findProduct(location.hash.slice(1)); if (wanted) fillQuote(wanted); }
    updateCartUI();
    updateOpenStatus();
    setInterval(updateOpenStatus, 60000);
    renderStructuredData();
    // Floating "call" button on phones. The hero has its own call button, so this one appears after the first screen,
    // and it steps aside while a form field is focused (it must not sit on the field or the on-screen keyboard).
    const fab = $('call-fab');
    fab.href = 'tel:' + primaryPhone().tel;
    fab.setAttribute('aria-label', 'Залгах: ' + primaryPhone().label);
    let typing = false;
    const syncFab = () => fab.classList.toggle('hidden', typing || window.scrollY < 480);
    window.addEventListener('scroll', syncFab, { passive: true });
    document.addEventListener('focusin', (e) => { typing = e.target.matches('input, textarea, select'); syncFab(); });
    document.addEventListener('focusout', () => { typing = false; syncFab(); });
    syncFab();
    $('year').textContent = new Date().getFullYear();
});
    

// ---------- The large-text button (the choice is remembered; the small script in <head> applies it on every page) ----------
{
    const b = $('text-size'), root = document.documentElement;
    const label = () => { const on = root.classList.contains('big-text'); b.setAttribute('aria-pressed', on); b.querySelector('span').textContent = on ? 'Үсэг жижигрүүлэх' : 'Үсэг томруулах'; };
    label();
    b.addEventListener('click', () => { const on = root.classList.toggle('big-text'); label(); try { localStorage.setItem('ab-big-text', on ? '1' : '0'); } catch (e) {} });
}
