const LANG_DATA = {
    uz: {
        ui: {
            appTitle: "BioKvest: Sirli Laboratoriya",
            hintBtn: "💡 Yordam",
            hintModalTitle: "💡 Biologik Yordam (-10 ball)",
            welcomeToast: "Xonadan chiqish uchun atrofdagi buyumlarni tekshiring!",
            roomInfoToast: "Barcha jumboqlarni yechib eshikni oching.",
            deselectedToast: "{name} bekor qilindi.",
            selectedToast: "Tanlandi: {name} (Endi kerakli obyektga bosing)",
            winTitle: "🎉 Tabriklaymiz! Xonadan chiqdingiz!",
            winSubtitle: "{room} muvaffaqiyatli yakunlandi!",
            winTime: "Sarflangan vaqt:",
            winScore: "To'plangan ball:",
            nextRoomBtn: "Keyingi xona ➡️",
            replayBtn: "Boshidan o'ynash 🔄",
            unlockBtn: "Qulfni ochish",
            wrongCode: "Kod noto'g'ri! Devordagi eslatma va mikroskop natijasini tekshiring."
        },
        menu: {
            subtitle: "Biologiya laboratoriyalaridan bilimingiz yordamida chiqib keting!",
            rulesBtn: "📖 O'yin qoidalari",
            playLabel: "Kirish ▶",
            lockedLabel: "Yopiq",
            lockedToast: "Bu xonani ochish uchun avvalgi xonadan chiqing!",
            rulesTitle: "📖 O'yin Qoidalari",
            rulesHTML: `
                <div style="text-align:left; line-height:1.6; font-size:14px; margin-top:8px;">
                    <p>1. Xona ichidagi asbob-uskunalar va yozuvlarni ustiga bosib tekshiring.</p>
                    <p>2. Topilgan buyumlar chap tarafdagi <strong>inventar</strong> kataklariga tushadi.</p>
                    <p>3. Buyumni ishlatish uchun avval inventardan uni tanlang, so'ngra xonadagi kerakli obyektga bosing.</p>
                    <p>4. Har bir xonani yakunlaganingizda keyingi laboratoriya ochiladi!</p>
                </div>
            `
        },
        items: {
            pipette: "Metilen ko'ki pipetkasi",
            slide: "Bo'yalgan mikropreparat",
            uv_lamp: "Ultrabiyafsha (UV) chiroq",
            keycard: "Genetika laboratoriyasi elektron kartasi",
            watering_can: "Toza suvli leyka (H₂O)",
            chlorophyll_key: "Xlorofill issiqxona kaliti",
            stethoscope: "Tibbiy stetoskop",
            aorta_valve: "Sun'iy aorta klapani",
            master_key: "Bosh akademiya oltin kaliti",
            magnifying_glass: "Biologik lupa",
            decomposer_chip: "Tuproq redutsentlari moduli",
            academy_diploma: "Akademiya faxriy medali"
        },
        level1: {
            title: "1-Xona: Mikrobiologiya",
            windowLabel: "🧬 BIO-LAB 01",
            hints: [
                "1-qadam: Stol ustidagi ko'k reagentli pipetkani oling va devordagi laboratoriyaga oid eslatma qog'ozini o'qing.",
                "2-qadam: Inventardan pipetkani tanlang (ustiga bosing) va stol ustidagi Petri idishiga tomizing.",
                "3-qadam: Bo'yalgan namunani mikroskop ostida tekshiring — tayoqchasimon (batsilla) va sharsimon (kokk) bakteriyalarni sanang.",
                "4-qadam: Eshik yonidagi DNK kodli qulfga qog'ozdagi formulaga ko'ra 4 xonali raqamni kiriting (5234)."
            ],
            objects: {
                pipette: { name: "Reagentli pipetka", pickupMsg: "Metilen ko'ki bo'yog'i solingan pipetka olindi!" },
                note: {
                    name: "Laboratoriya eslatmasi",
                    modalTitle: "Laboratoriya jurnali №42",
                    contentHTML: `
                        <div style="text-align:left; background:#fffde7; padding:14px; border-radius:8px; border:1px dashed #fbc02d; margin-top:10px; line-height:1.6; font-size:14px;">
                            <p><strong>Eslatma:</strong> Namunadagi bakteriyalarni avval <em>metilen ko'ki</em> bilan bo'yash, so'ngra mikroskopda kuzatish kerak.</p>
                            <hr style="margin:8px 0; border:none; border-top:1px solid #ffe082;">
                            <p><strong>Eshik kodi formulasi (4 raqam):</strong></p>
                            <ul style="margin-left:18px; margin-top:4px;">
                                <li><strong>1-raqam:</strong> Mikroskopdagi <u>tayoqchasimon (batsilla)</u> bakteriyalar soni</li>
                                <li><strong>2-raqam:</strong> Mikroskopdagi <u>sharsimon (kokk)</u> bakteriyalar soni</li>
                                <li><strong>3-raqam:</strong> Odam somatik hujayrasidagi xromosomalar jufti soni (23 ning oxirgi raqami → <strong>3</strong>)</li>
                                <li><strong>4-raqam:</strong> DNK qo'sh spiralidagi azot asoslari turi soni (A, T, G, S → <strong>4</strong>)</li>
                            </ul>
                        </div>
                    `
                },
                petri_dish: {
                    name: "Petri idishi",
                    stainedToast: "Ajoyib! Bakteriyalar bo'yaldi. Endi namunani olishingiz mumkin.",
                    needReagentToast: "Petri idishida rangsiz bakteriyalar bor. Ularni bo'yash uchun reagent kerak!",
                    collectedToast: "Bo'yalgan mikropreparat inventarga olindi!",
                    emptyToast: "Petri idishidan namuna allaqachon olingan."
                },
                microscope: {
                    name: "Yorug'lik mikroskopi",
                    installedToast: "Mikropreparat o'rnatildi! Endi okulyardan kuzating.",
                    needSlideToast: "Mikroskop predmet stolchasi bo'sh. Avval tayyorlangan preparatni qo'ying.",
                    modalTitle: "Mikroskop ko'rish maydoni (400x)",
                    desc: "Bo'yalgan bakteriya koloniyalarini diqqat bilan sanang:",
                    legend: "<strong>Eslatma:</strong> 💊 — tayoqchasimon (batsilla), 🔵 — sharsimon (kokk)."
                },
                exit_door: {
                    name: "Chiqish eshigi",
                    modalTitle: "Elektron DNK Qulfi",
                    desc: "Eshikni ochish uchun 4 xonali biologik kodni kiriting:"
                }
            }
        },
        level2: {
            title: "2-Xona: Genetika va DNK",
            windowLabel: "🧬 GEN-LAB 02",
            hints: [
                "1-qadam: Javon ustidagi ultrabiyafsha (UV) chiroqni oling va devordagi komplementarlik jadvalini ko'ring.",
                "2-qadam: UV chiroqni tanlab, devordagi shubhali dog'ga (yashirin yozuvga) yoriting.",
                "3-qadam: Ko'ringan DNK zanjiriga (T-A-C-G-T-A) mos komplementar zanjirni DNK sintezatorida tering (A-T-G-C-A-T).",
                "4-qadam: Sintezator bergan elektron bio-kartani olib, chiqish eshigiga bosing."
            ],
            objects: {
                uv_lamp: { name: "UV chiroq", pickupMsg: "Ultrabiyafsha (UV) chiroq inventarga olindi!" },
                wall_stain: {
                    name: "Yashirin yozuv",
                    needUvToast: "Devorda nimadir xira ko'rinmoqda... Uni o'qish uchun UV nur kerak!",
                    revealedToast: "UV nur ostida yashirin DNK kodi ochildi!",
                    modalTitle: "Yashirin Genetik Kod",
                    uvHint: "UV nur ostida aniqlangan birinchi DNK zanjiri:",
                    ruleNote: "Chiqish kartasini olish uchun DNK sintezatorida uning komplementar juftini yig'ing."
                },
                dna_machine: {
                    name: "DNK Sintezatori",
                    modalTitle: "DNK Komplementarlik Sintezatori",
                    desc: "Chargaff qoidasiga ko'ra (A↔T, G↔C) ikkinchi zanjirni yig'ing:",
                    clearBtn: "Tozalash",
                    successToast: "DNK zanjiri muvaffaqiyatli sintezlandi! Elektron karta olindi.",
                    wrongSeqToast: "Nukleotidlar juftligi xato! A bilan T, G bilan C juftlashadi.",
                    alreadySolvedToast: "DNK zanjiri allaqachon sintezlangan."
                },
                genetic_chart: {
                    name: "Genetika jadvali",
                    modalTitle: "Chargaff Komplementarlik Qoidasi",
                    contentHTML: `
                        <div style="text-align:left; background:#e8f5e9; padding:14px; border-radius:8px; border:1px solid #66bb6a; margin-top:10px; line-height:1.6; font-size:14px;">
                            <p><strong>DNK qo'sh spirali qoidasi:</strong></p>
                            <ul style="margin-left:18px; margin-top:6px;">
                                <li><strong>Adenin (A)</strong> har doim <strong>Timin (T)</strong> bilan birikadi.</li>
                                <li><strong>Guanin (G)</strong> har doim <strong>Sitozin (C)</strong> bilan birikadi.</li>
                            </ul>
                        </div>
                    `
                },
                exit_door: {
                    name: "Genetika eshigi",
                    needCardToast: "Eshik elektron karta (💳) bilan ochiladi. Avval DNK sintezatorini ishga tushiring!"
                }
            }
        },
        level3: {
            title: "3-Xona: Botanika Issiqxonasi",
            windowLabel: "🌿 BOTANIKA-03",
            hints: [
                "1-qadam: Javondan suvli leykani (🚿) oling va stol ustidagi botanika kitobini o'qing.",
                "2-qadam: Devordagi yopiq issiqxona pardasini (🪟) oching — o'simlikka quyosh nuri tushsin.",
                "3-qadam: Inventardan leykani tanlab, so'lib qolgan o'simlikka (🥀) suv quying, so'ngra quyosh nuri ostida gullagan o'simlikka yana bir bor bosing.",
                "4-qadam: Olingan xlorofill kaliti (🔑) bilan issiqxona eshigini oching."
            ],
            objects: {
                watering_can: { name: "Suvli leyka", pickupMsg: "Toza suv (H₂O) to'ldirilgan leyka olindi!" },
                botany_book: {
                    name: "Botanika kitobi",
                    modalTitle: "Fotosintez Jarayoni Qonuni",
                    contentHTML: `
                        <div style="text-align:left; background:#f1f8e9; padding:14px; border-radius:8px; border:1px solid #8bc34a; margin-top:10px; line-height:1.6; font-size:14px;">
                            <p><strong>Fotosintez tenglamasi:</strong></p>
                            <p style="background:#fff; padding:8px; border-radius:6px; text-align:center; font-weight:bold; color:#2e7d32; margin:6px 0;">
                                6CO₂ + 6H₂O + Quyosh nuri → C₆H₁₂O₆ + 6O₂↑
                            </p>
                            <p>Fotosintez uchun ikki asosiy shart bajarilishi kerak: <strong>suv (H₂O)</strong> va <strong>yorug'lik energiyasi</strong>.</p>
                        </div>
                    `
                },
                sun_shutter: {
                    name: "Issiqxona pardasi",
                    openedToast: "Parda ochildi! Issiqxonaga yorqin quyosh nuri tushmoqda ☀️",
                    alreadyOpenToast: "Quyosh nuri allaqachon o'simlikka tushib turibdi."
                },
                wilted_plant: {
                    name: "Tajriba o'simligi",
                    needWaterToast: "O'simlik suvsizlikdan so'lib qolgan (🥀). Avval unga suv (H₂O) quying!",
                    wateredToast: "O'simlik suv ichdi (🌱)! Endi fotosintez uchun quyosh pardasini oching va o'simlikni tekshiring.",
                    needSunToast: "Suv yetarli, lekin xona qorong'i! Fotosintez boshlanishi uchun quyosh pardasini (🪟) oching.",
                    bloomedToast: "Fotosintez ishga tushdi! O'simlik gulladi (🌻) va xlorofill kaliti topildi!",
                    doneToast: "O'simlik sog'lom o'smoqda va kislorod ajratmoqda."
                },
                exit_door: {
                    name: "Issiqxona eshigi",
                    needKeyToast: "Eshik qulflangan. Fotosintez tajribasini yakunlab kalitni (🔑) oling!"
                }
            }
        },
        level4: {
            title: "4-Xona: Odam Anatomiyasi",
            windowLabel: "🫀 ANATOMIYA-04",
            hints: [
                "1-qadam: Stol ustidagi tibbiy stetoskopni (🩺) oling va devordagi qon aylanish sxemasini ko'ring.",
                "2-qadam: Stetoskopni tanlab, anatomik manekenning (🧍) yurak sohasini eshiting — ichidan sun'iy aorta klapani (⚙️) chiqadi.",
                "3-qadam: Aorta klapanini yurak simulyatoriga (💓) o'rnating va qon harakati ketma-ketligini to'g'ri bosing.",
                "4-qadam: Simulyator bergan oltin kalit (🏆) bilan chiqish eshigini oching!"
            ],
            objects: {
                stethoscope: { name: "Stetoskop", pickupMsg: "Tibbiy stetoskop inventarga olindi!" },
                anatomy_poster: {
                    name: "Qon aylanish sxemasi",
                    modalTitle: "Yurak va Qon Aylanish Doiralari",
                    contentHTML: `
                        <div style="text-align:left; background:#fce4ec; padding:14px; border-radius:8px; border:1px solid #f06292; margin-top:10px; line-height:1.6; font-size:14px;">
                            <p><strong>Yurak bo'ylab qon harakati tartibi:</strong></p>
                            <ol style="margin-left:20px; margin-top:6px;">
                                <li><strong>O'ng bo'lmacha:</strong> venoz qonni qabul qiladi.</li>
                                <li><strong>O'ng qorincha:</strong> qonni o'pkaga haydaydi.</li>
                                <li><strong>O'pka (Gaz almashinuvi):</strong> qon kislorod (O₂) bilan to'yinadi.</li>
                                <li><strong>Chap qorincha → Aorta:</strong> arterial qonni butun tanaga tarqatadi.</li>
                            </ol>
                        </div>
                    `
                },
                patient_dummy: {
                    name: "Anatomik maneken",
                    needStethoToast: "Manekenning yurak urishini tekshirish uchun stetoskop (🩺) kerak!",
                    checkedToast: "Yurak urishi: 72 zarba/daq. Maxfiy bo'lmadan aorta klapani (⚙️) topildi!",
                    alreadyCheckedToast: "Maneken ko'rikdan o'tkazilgan."
                },
                heart_console: {
                    name: "Yurak simulyatori",
                    needValveToast: "Simulyatorda aorta klapani (⚙️) yetishmayapti! Avval uni o'rnating.",
                    valveInstalledToast: "Aorta klapani o'rnatildi! Endi qon aylanish ketma-ketligini ishga tushiring.",
                    modalTitle: "Kardiologiya Simulyatori",
                    desc: "Qon harakati bosqichlarini tartib bilan bosing:",
                    steps: ["1. O'ng bo'lmacha", "2. O'ng qorincha", "3. O'pka (O₂ almashinuvi)", "4. Chap qorincha → Aorta"],
                    wrongOrderToast: "Ketma-ketlik xato! Devordagi qon aylanish sxemasiga qarang.",
                    successToast: "Ajoyib! Yurak tizimi to'liq ishladi. Bosh oltin kalit (🏆) olindi!",
                    alreadySolvedToast: "Yurak simulyatori barqaror ishlamoqda."
                },
                exit_door: {
                    name: "Kardiologiya eshigi",
                    needMasterToast: "Eshikni ochish uchun yurak simulyatoridan oltin kalitni (🏆) oling."
                }
            }
        },
        level5: {
            title: "5-Xona: Ekologiya va Evolyutsiya",
            windowLabel: "🌍 EKOLOGIYA-05",
            hints: [
                "1-qadam: Javondagi biologik lupani (🔍) oling va stol ustidagi ekologiya atlasini o'qing.",
                "2-qadam: Lupa yordamida tuproq namunasini (🍂) tekshiring — mikroskopik zamburug' va bakteriyalar moduli (🦠) topiladi.",
                "3-qadam: Redutsentlar modulini Ekotizim kompyuteriga o'rnatib, energiya oqimi zanjirini (Quyosh → Produtsent → 1-konsument → 2-konsument → Redutsent) tartib bilan bosing.",
                "4-qadam: Akademiya faxriy medali (🏅) bilan yakuniy eshikni oching!"
            ],
            objects: {
                magnifying_glass: { name: "Biologik lupa", pickupMsg: "Kattalashtiruvchi lupa inventarga olindi!" },
                ecology_poster: {
                    name: "Ekologiya atlasi",
                    modalTitle: "Oziq Zanjiri va Moddalar Aylanishi",
                    contentHTML: `
                        <div style="text-align:left; background:#e8f5e9; padding:14px; border-radius:8px; border:1px solid #43a047; margin-top:10px; line-height:1.6; font-size:14px;">
                            <p><strong>Ekotizimda energiya oqimi tartibi:</strong></p>
                            <ol style="margin-left:20px; margin-top:6px;">
                                <li><strong>Quyosh energiyasi:</strong> barcha tirik organizmlar uchun birlamchi manba.</li>
                                <li><strong>Produtsentlar (O'simliklar):</strong> organik modda hosil qiluvchilar.</li>
                                <li><strong>I tartib konsumentlar (O'txo'rlar):</strong> o'simliklar bilan oziqlanuvchilar.</li>
                                <li><strong>II tartib konsumentlar (Yirtqichlar):</strong> o'txo'r hayvonlar bilan oziqlanuvchilar.</li>
                                <li><strong>Redutsentlar (Zamburug' va bakteriyalar):</strong> organik qoldiqlarni minerallashtiruvchilar.</li>
                            </ol>
                        </div>
                    `
                },
                soil_sample: {
                    name: "Tuproq namunasi",
                    needLensToast: "Tuproqdagi mikroorganizmlarni ko'rish uchun lupa (🔍) kerak!",
                    examinedToast: "Tuproq zamburug'lari va saprofit bakteriyalar aniqlandi! Redutsent moduli (🦠) olindi.",
                    alreadyExaminedToast: "Tuproq namunasi tekshirilgan."
                },
                ecosystem_console: {
                    name: "Ekotizim terminali",
                    needChipToast: "Terminalda redutsentlar moduli (🦠) yetishmayapti! Avval tuproq namunasini tekshiring.",
                    chipInstalledToast: "Modul ulandi! Endi oziq zanjiri bosqichlarini tartib bilan bosing.",
                    modalTitle: "Oziq Zanjiri Simulyatori",
                    desc: "Energiya oqimi va oziq zanjirini boshidan oxirigacha tartib bilan tanlang:",
                    steps: [
                        "1. Quyosh energiyasi",
                        "2. Produtsentlar (O'simliklar)",
                        "3. I tartib konsument (O'txo'r)",
                        "4. II tartib konsument (Yirtqich)",
                        "5. Redutsentlar (Bakteriya/Zamburug')"
                    ],
                    wrongOrderToast: "Zanjir tartibi buzildi! Ekologiya atlasidagi ro'yxatga qarang.",
                    successToast: "Tabriklaymiz! Ekotizim muvozanati tiklandi. Faxriy medal (🏅) olindi!",
                    alreadySolvedToast: "Ekotizim barqaror ishlamoqda."
                },
                exit_door: {
                    name: "Akademiya chiqish eshigi",
                    needMedalToast: "Bu so'nggi eshik! Ekotizim terminalidan faxriy medalni (🏅) qo'lga kiriting."
                }
            }
        }
    },
    ru: {
        ui: {
            appTitle: "БиоКвест: Тайная Лаборатория",
            hintBtn: "💡 Подсказка",
            hintModalTitle: "💡 Биологическая подсказка (-10 баллов)",
            welcomeToast: "Осмотрите предметы вокруг, чтобы выбраться из комнаты!",
            roomInfoToast: "Решите все головоломки и откройте дверь.",
            deselectedToast: "Отменено: {name}.",
            selectedToast: "Выбрано: {name} (Нажмите на нужный объект)",
            winTitle: "🎉 Поздравляем! Вы вышли из комнаты!",
            winSubtitle: "{room} успешно пройдена!",
            winTime: "Затраченное время:",
            winScore: "Набранные баллы:",
            nextRoomBtn: "Следующая комната ➡️",
            replayBtn: "Играть заново 🔄",
            unlockBtn: "Открыть замок",
            wrongCode: "Неверный код! Проверьте заметку на стене и данные микроскопа."
        },
        menu: {
            subtitle: "Выберитесь из биологических лабораторий с помощью своих знаний!",
            rulesBtn: "📖 Правила игры",
            playLabel: "Войти ▶",
            lockedLabel: "Закрыто",
            lockedToast: "Пройдите предыдущую комнату, чтобы открыть эту!",
            rulesTitle: "📖 Правила игры",
            rulesHTML: `
                <div style="text-align:left; line-height:1.6; font-size:14px; margin-top:8px;">
                    <p>1. Нажимайте на приборы и записи в комнате, чтобы осмотреть их.</p>
                    <p>2. Найденные предметы попадают в <strong>инвентарь</strong> слева.</p>
                    <p>3. Чтобы применить предмет, выберите его в инвентаре и нажмите на цель в комнате.</p>
                    <p>4. Прохождение каждой комнаты открывает следующую лабораторию!</p>
                </div>
            `
        },
        items: {
            pipette: "Пипетка с метиленовым синим",
            slide: "Окрашенный микропрепарат",
            uv_lamp: "Ультрафиолетовый (УФ) фонарь",
            keycard: "Электронная био-карта доступа",
            watering_can: "Лейка с чистой водой (H₂O)",
            chlorophyll_key: "Хлорофилловый ключ оранжереи",
            stethoscope: "Медицинский стетоскоп",
            aorta_valve: "Искусственный клапан аорты",
            master_key: "Золотой ключ кардиологии",
            magnifying_glass: "Биологическая лупа",
            decomposer_chip: "Модуль почвенных редуцентов",
            academy_diploma: "Почётная медаль Академии"
        },
        level1: {
            title: "Комната 1: Микробиология",
            windowLabel: "🧬 БИО-ЛАБ 01",
            hints: [
                "Шаг 1: Возьмите пипетку с синим реагентом со стола и прочитайте заметку на стене.",
                "Шаг 2: Выберите пипетку в инвентаре и капните в чашку Петри на столе.",
                "Шаг 3: Изучите окрашенный образец под микроскопом — посчитайте бациллы и кокки.",
                "Шаг 4: Введите 4-значный код по формуле из заметки в замок у двери (5234)."
            ],
            objects: {
                pipette: { name: "Пипетка с реагентом", pickupMsg: "Вы взяли пипетку с метиленовым синим!" },
                note: {
                    name: "Лабораторная заметка",
                    modalTitle: "Лабораторный журнал №42",
                    contentHTML: `
                        <div style="text-align:left; background:#fffde7; padding:14px; border-radius:8px; border:1px dashed #fbc02d; margin-top:10px; line-height:1.6; font-size:14px;">
                            <p><strong>Заметка:</strong> Сначала окрасьте бактерии <em>метиленовым синим</em>, а затем изучите под микроскопом.</p>
                            <hr style="margin:8px 0; border:none; border-top:1px solid #ffe082;">
                            <p><strong>Формула кода двери (4 цифры):</strong></p>
                            <ul style="margin-left:18px; margin-top:4px;">
                                <li><strong>1-я цифра:</strong> Число <u>палочковидных (бацилл)</u> бактерий</li>
                                <li><strong>2-я цифра:</strong> Число <u>шаровидных (кокков)</u> бактерий</li>
                                <li><strong>3-я цифра:</strong> Последняя цифра числа пар хромосом человека (23 → <strong>3</strong>)</li>
                                <li><strong>4-я цифра:</strong> Типы азотистых оснований в ДНК (А, Т, Г, Ц → <strong>4</strong>)</li>
                            </ul>
                        </div>
                    `
                },
                petri_dish: {
                    name: "Чашка Петри",
                    stainedToast: "Бактерии окрашены! Теперь можно забрать препарат.",
                    needReagentToast: "В чашке Петри бесцветные бактерии. Нужен краситель!",
                    collectedToast: "Окрашенный микропрепарат добавлен в инвентарь!",
                    emptyToast: "Образец из чашки Петри уже взят."
                },
                microscope: {
                    name: "Световой микроскоп",
                    installedToast: "Микропрепарат установлен! Посмотрите в окуляр.",
                    needSlideToast: "Предметный столик пуст. Сначала установите препарат.",
                    modalTitle: "Поле зрения микроскопа (400x)",
                    desc: "Посчитайте окрашенные колонии бактерий:",
                    legend: "<strong>Примечание:</strong> 💊 — бациллы, 🔵 — кокки."
                },
                exit_door: {
                    name: "Выходная дверь",
                    modalTitle: "Электронный ДНК-замок",
                    desc: "Введите 4-значный биологический код:"
                }
            }
        },
        level2: {
            title: "Комната 2: Генетика и ДНК",
            windowLabel: "🧬 ГЕН-ЛАБ 02",
            hints: [
                "Шаг 1: Возьмите УФ-фонарь с полки и изучите таблицу комплементарности.",
                "Шаг 2: Посветите УФ-фонарём на скрытое пятно на стене.",
                "Шаг 3: Соберите комплементарную цепь ДНК для (T-A-C-G-T-A) в синтезаторе (A-T-G-C-A-T).",
                "Шаг 4: Откройте дверь электронной картой."
            ],
            objects: {
                uv_lamp: { name: "УФ-фонарь", pickupMsg: "УФ-фонарь добавлен в инвентарь!" },
                wall_stain: {
                    name: "Скрытая надпись",
                    needUvToast: "На стене видны слабые следы... Нужен УФ-свет!",
                    revealedToast: "Под УФ-лучами проявилась скрытая цепь ДНК!",
                    modalTitle: "Скрытый генетический код",
                    uvHint: "Первая цепь ДНК, выявленная в УФ-свете:",
                    ruleNote: "Соберите комплементарную цепь в ДНК-синтезаторе."
                },
                dna_machine: {
                    name: "ДНК-синтезатор",
                    modalTitle: "Синтезатор комплементарной ДНК",
                    desc: "По правилу Чаргаффа (A↔T, G↔C) соберите вторую цепь:",
                    clearBtn: "Очистить",
                    successToast: "Цепь ДНК синтезирована! Получена электронная карта.",
                    wrongSeqToast: "Ошибка спаривания! A соединяется с T, а G с C.",
                    alreadySolvedToast: "Цепь ДНК уже синтезирована."
                },
                genetic_chart: {
                    name: "Таблица генетики",
                    modalTitle: "Правило комплементарности Чаргаффа",
                    contentHTML: `
                        <div style="text-align:left; background:#e8f5e9; padding:14px; border-radius:8px; border:1px solid #66bb6a; margin-top:10px; line-height:1.6; font-size:14px;">
                            <ul style="margin-left:18px;">
                                <li><strong>Аденин (A)</strong> ↔ <strong>Тимин (T)</strong></li>
                                <li><strong>Гуанин (G)</strong> ↔ <strong>Цитозин (C)</strong></li>
                            </ul>
                        </div>
                    `
                },
                exit_door: {
                    name: "Дверь генетики",
                    needCardToast: "Дверь открывается электронной картой (💳)!"
                }
            }
        },
        level3: {
            title: "Комната 3: Ботаническая оранжерея",
            windowLabel: "🌿 БОТАНИКА-03",
            hints: [
                "Шаг 1: Возьмите лейку с водой (🚿) и прочитайте книгу по ботанике.",
                "Шаг 2: Откройте закрытые жалюзи оранжереи (🪟) для солнечного света.",
                "Шаг 3: Полейте увядшее растение (🥀) и осмотрите его под светом.",
                "Шаг 4: Откройте дверь хлорофилловым ключом (🔑)."
            ],
            objects: {
                watering_can: { name: "Лейка с водой", pickupMsg: "Лейка с водой (H₂O) добавлена в инвентарь!" },
                botany_book: {
                    name: "Книга по ботанике",
                    modalTitle: "Закон Фотосинтеза",
                    contentHTML: `
                        <div style="text-align:left; background:#f1f8e9; padding:14px; border-radius:8px; border:1px solid #8bc34a; margin-top:10px; line-height:1.6; font-size:14px;">
                            <p style="background:#fff; padding:8px; border-radius:6px; text-align:center; font-weight:bold; color:#2e7d32;">
                                6CO₂ + 6H₂O + Свет → C₆H₁₂O₆ + 6O₂↑
                            </p>
                            <p style="margin-top:8px;">Для фотосинтеза необходимы <strong>вода (H₂O)</strong> и <strong>солнечный свет</strong>.</p>
                        </div>
                    `
                },
                sun_shutter: {
                    name: "Жалюзи оранжереи",
                    openedToast: "Жалюзи открыты! Солнечный свет освещает оранжерею ☀️",
                    alreadyOpenToast: "Солнечный свет уже падает на растение."
                },
                wilted_plant: {
                    name: "Опытное растение",
                    needWaterToast: "Растение завяло (🥀). Сначала полейте его водой (H₂O)!",
                    wateredToast: "Растение полито (🌱)! Откройте жалюзи и осмотрите растение снова.",
                    needSunToast: "Слишком темно! Откройте жалюзи (🪟) для фотосинтеза.",
                    bloomedToast: "Фотосинтез запущен! Растение расцвело (🌻), получен ключ!",
                    doneToast: "Растение активно выделяет кислород."
                },
                exit_door: {
                    name: "Дверь оранжереи",
                    needKeyToast: "Дверь заперта. Получите ключ (🔑)!"
                }
            }
        },
        level4: {
            title: "Комната 4: Анатомия человека",
            windowLabel: "🫀 АНАТОМИЯ-04",
            hints: [
                "Шаг 1: Возьмите стетоскоп (🩺) и изучите схему кровообращения.",
                "Шаг 2: Прослушайте сердце манекена (🧍), чтобы получить клапан аорты (⚙️).",
                "Шаг 3: Установите клапан в симулятор (💓) и нажмите этапы кровотока по порядку.",
                "Шаг 4: Откройте дверь золотым ключом (🏆)."
            ],
            objects: {
                stethoscope: { name: "Стетоскоп", pickupMsg: "Стетоскоп добавлен в инвентарь!" },
                anatomy_poster: {
                    name: "Схема кровообращения",
                    modalTitle: "Сердце и круги кровообращения",
                    contentHTML: `
                        <div style="text-align:left; background:#fce4ec; padding:14px; border-radius:8px; border:1px solid #f06292; margin-top:10px; line-height:1.6; font-size:14px;">
                            <ol style="margin-left:20px;">
                                <li><strong>Правое предсердие</strong></li>
                                <li><strong>Правый желудочек</strong></li>
                                <li><strong>Лёгкие (газообмен O₂)</strong></li>
                                <li><strong>Левый желудочек → Аорта</strong></li>
                            </ol>
                        </div>
                    `
                },
                patient_dummy: {
                    name: "Анатомический манекен",
                    needStethoToast: "Нужен стетоскоп (🩺)!",
                    checkedToast: "Пульс 72 уд/мин. Найден клапан аорты (⚙️)!",
                    alreadyCheckedToast: "Манекен уже осмотрен."
                },
                heart_console: {
                    name: "Симулятор сердца",
                    needValveToast: "Установите клапан аорты (⚙️)!",
                    valveInstalledToast: "Клапан установлен! Запустите цикл кровообращения.",
                    modalTitle: "Кардиологический Симулятор",
                    desc: "Нажмите этапы движения крови по порядку:",
                    steps: ["1. Правое предсердие", "2. Правый желудочек", "3. Лёгкие (газообмен O₂)", "4. Левый желудочек → Аорта"],
                    wrongOrderToast: "Неверная последовательность!",
                    successToast: "Кровообращение восстановлено! Получен золотой ключ (🏆)!",
                    alreadySolvedToast: "Симулятор работает стабильно."
                },
                exit_door: {
                    name: "Дверь кардиологии",
                    needMasterToast: "Нужен золотой ключ (🏆) из симулятора сердца."
                }
            }
        },
        level5: {
            title: "Комната 5: Экология и Эволюция",
            windowLabel: "🌍 ЭКОЛОГИЯ-05",
            hints: [
                "Шаг 1: Возьмите биологическую лупу (🔍) и прочитайте атлас экологии.",
                "Шаг 2: Осмотрите образец почвы (🍂) через лупу — получите модуль редуцентов (🦠).",
                "Шаг 3: Установите модуль в терминал экосистемы и соберите пищевую цепь по порядку.",
                "Шаг 4: Откройте финальную дверь почётной медалью Академии (🏅)!"
            ],
            objects: {
                magnifying_glass: { name: "Биологическая лупа", pickupMsg: "Лупа добавлена в инвентарь!" },
                ecology_poster: {
                    name: "Атлас экологии",
                    modalTitle: "Пищевая цепь и круговорот веществ",
                    contentHTML: `
                        <div style="text-align:left; background:#e8f5e9; padding:14px; border-radius:8px; border:1px solid #43a047; margin-top:10px; line-height:1.6; font-size:14px;">
                            <ol style="margin-left:20px;">
                                <li><strong>Солнечная энергия</strong></li>
                                <li><strong>Продуценты (Растения)</strong></li>
                                <li><strong>Консументы I порядка (Травоядные)</strong></li>
                                <li><strong>Консументы II порядка (Хищники)</strong></li>
                                <li><strong>Редуценты (Бактерии и грибы)</strong></li>
                            </ol>
                        </div>
                    `
                },
                soil_sample: {
                    name: "Образец почвы",
                    needLensToast: "Чтобы увидеть микроорганизмы почвы, нужна лупа (🔍)!",
                    examinedToast: "Обнаружены почвенные грибы и бактерии! Получен модуль редуцентов (🦠).",
                    alreadyExaminedToast: "Образец почвы уже изучен."
                },
                ecosystem_console: {
                    name: "Терминал экосистемы",
                    needChipToast: "Отсутствует модуль редуцентов (🦠)! Изучите образец почвы.",
                    chipInstalledToast: "Модуль установлен! Соберите звенья пищевой цепи по порядку.",
                    modalTitle: "Симулятор Пищевой Цепи",
                    desc: "Выберите звенья потока энергии от начала до конца:",
                    steps: [
                        "1. Солнечная энергия",
                        "2. Продуценты (Растения)",
                        "3. Консументы I порядка (Травоядные)",
                        "4. Консументы II порядка (Хищники)",
                        "5. Редуценты (Бактерии/Грибы)"
                    ],
                    wrongOrderToast: "Порядок цепи нарушен! Сверьтесь с атласом.",
                    successToast: "Баланс экосистемы восстановлен! Получена медаль Академии (🏅)!",
                    alreadySolvedToast: "Экосистема стабильна."
                },
                exit_door: {
                    name: "Финальная дверь Академии",
                    needMedalToast: "Это финальный выход! Получите медаль (🏅) в терминале экосистемы."
                }
            }
        }
    },
    en: {
        ui: {
            appTitle: "BioQuest: Secret Laboratory",
            hintBtn: "💡 Hint",
            hintModalTitle: "💡 Biology Hint (-10 pts)",
            welcomeToast: "Inspect objects around the room to find a way out!",
            roomInfoToast: "Solve all biology puzzles to unlock the exit door.",
            deselectedToast: "Deselected: {name}.",
            selectedToast: "Selected: {name} (Click a target object)",
            winTitle: "🎉 Congratulations! You Escaped!",
            winSubtitle: "{room} completed successfully!",
            winTime: "Time elapsed:",
            winScore: "Final score:",
            nextRoomBtn: "Next Room ➡️",
            replayBtn: "Play Again 🔄",
            unlockBtn: "Unlock Door",
            wrongCode: "Wrong code! Check the wall note and microscope findings."
        },
        menu: {
            subtitle: "Escape the locked biology laboratories using your scientific knowledge!",
            rulesBtn: "📖 How to Play",
            playLabel: "Enter ▶",
            lockedLabel: "Locked",
            lockedToast: "Complete the previous room to unlock this lab!",
            rulesTitle: "📖 How to Play",
            rulesHTML: `
                <div style="text-align:left; line-height:1.6; font-size:14px; margin-top:8px;">
                    <p>1. Click on lab instruments and notes around the room to inspect them.</p>
                    <p>2. Collected items appear in your <strong>inventory</strong> on the left.</p>
                    <p>3. Select an item in the inventory, then click the target object in the room to use it.</p>
                    <p>4. Escaping each room unlocks the next biology laboratory!</p>
                </div>
            `
        },
        items: {
            pipette: "Methylene Blue Pipette",
            slide: "Stained Microscope Slide",
            uv_lamp: "Ultraviolet (UV) Flashlight",
            keycard: "Genetics Lab Access Keycard",
            watering_can: "Fresh Water Can (H₂O)",
            chlorophyll_key: "Chlorophyll Greenhouse Key",
            stethoscope: "Medical Stethoscope",
            aorta_valve: "Prosthetic Aortic Valve",
            master_key: "Cardiology Golden Key",
            magnifying_glass: "Biological Magnifying Glass",
            decomposer_chip: "Soil Decomposers Module",
            academy_diploma: "Academy Honor Medal"
        },
        level1: {
            title: "Room 1: Microbiology Lab",
            windowLabel: "🧬 BIO-LAB 01",
            hints: [
                "Step 1: Pick up the blue reagent pipette and read the wall note.",
                "Step 2: Select the pipette and apply it to the Petri dish.",
                "Step 3: View the stained slide under the microscope — count bacilli and cocci.",
                "Step 4: Enter the 4-digit code into the door lock (5234)."
            ],
            objects: {
                pipette: { name: "Reagent Pipette", pickupMsg: "Picked up methylene blue pipette!" },
                note: {
                    name: "Lab Note",
                    modalTitle: "Laboratory Log #42",
                    contentHTML: `
                        <div style="text-align:left; background:#fffde7; padding:14px; border-radius:8px; border:1px dashed #fbc02d; margin-top:10px; line-height:1.6; font-size:14px;">
                            <p><strong>Note:</strong> Stain bacteria with <em>methylene blue</em> first, then observe under the microscope.</p>
                            <hr style="margin:8px 0; border:none; border-top:1px solid #ffe082;">
                            <ul style="margin-left:18px;">
                                <li><strong>1st digit:</strong> Rod-shaped (bacilli) count</li>
                                <li><strong>2nd digit:</strong> Spherical (cocci) count</li>
                                <li><strong>3rd digit:</strong> Last digit of human chromosome pairs (23 → <strong>3</strong>)</li>
                                <li><strong>4th digit:</strong> Nitrogenous base types in DNA (A, T, G, C → <strong>4</strong>)</li>
                            </ul>
                        </div>
                    `
                },
                petri_dish: {
                    name: "Petri Dish",
                    stainedToast: "Bacteria stained! Now collect the prepared slide.",
                    needReagentToast: "The Petri dish needs a staining reagent!",
                    collectedToast: "Stained microscope slide added to inventory!",
                    emptyToast: "Sample already collected."
                },
                microscope: {
                    name: "Light Microscope",
                    installedToast: "Slide mounted! Look through the eyepiece.",
                    needSlideToast: "Place a prepared slide on the stage first.",
                    modalTitle: "Microscope Field of View (400x)",
                    desc: "Count the stained bacterial colonies:",
                    legend: "<strong>Legend:</strong> 💊 — bacilli, 🔵 — cocci."
                },
                exit_door: {
                    name: "Exit Door",
                    modalTitle: "Electronic DNA Lock",
                    desc: "Enter the 4-digit biological code:"
                }
            }
        },
        level2: {
            title: "Room 2: Genetics & DNA Lab",
            windowLabel: "🧬 GEN-LAB 02",
            hints: [
                "Step 1: Pick up the UV flashlight and check the genetic chart.",
                "Step 2: Shine the UV flashlight on the hidden wall stain.",
                "Step 3: Build the complementary DNA strand for (T-A-C-G-T-A) in the synthesizer (A-T-G-C-A-T).",
                "Step 4: Unlock the exit door with the keycard."
            ],
            objects: {
                uv_lamp: { name: "UV Flashlight", pickupMsg: "UV flashlight added to inventory!" },
                wall_stain: {
                    name: "Hidden Stain",
                    needUvToast: "You need UV light to reveal the wall markings!",
                    revealedToast: "Hidden DNA sequence revealed under UV light!",
                    modalTitle: "Hidden Genetic Sequence",
                    uvHint: "Template DNA strand revealed:",
                    ruleNote: "Synthesize its complementary strand in the DNA Synthesizer."
                },
                dna_machine: {
                    name: "DNA Synthesizer",
                    modalTitle: "Complementary DNA Synthesizer",
                    desc: "Assemble the complementary strand (A↔T, G↔C):",
                    clearBtn: "Clear",
                    successToast: "DNA strand synthesized! Access keycard obtained.",
                    wrongSeqToast: "Base pairing mismatch! A pairs with T, G pairs with C.",
                    alreadySolvedToast: "DNA strand already synthesized."
                },
                genetic_chart: {
                    name: "Genetic Chart",
                    modalTitle: "Chargaff's Base-Pairing Rules",
                    contentHTML: `
                        <div style="text-align:left; background:#e8f5e9; padding:14px; border-radius:8px; border:1px solid #66bb6a; margin-top:10px; line-height:1.6; font-size:14px;">
                            <ul style="margin-left:18px;">
                                <li><strong>Adenine (A)</strong> ↔ <strong>Thymine (T)</strong></li>
                                <li><strong>Guanine (G)</strong> ↔ <strong>Cytosine (C)</strong></li>
                            </ul>
                        </div>
                    `
                },
                exit_door: {
                    name: "Genetics Exit Door",
                    needCardToast: "Requires an electronic keycard (💳)!"
                }
            }
        },
        level3: {
            title: "Room 3: Botany Greenhouse",
            windowLabel: "🌿 BOTANY-03",
            hints: [
                "Step 1: Pick up the watering can (🚿) and read the botany book.",
                "Step 2: Open the greenhouse blinds (🪟) for sunlight.",
                "Step 3: Water the wilted plant (🥀) and inspect it under sunlight.",
                "Step 4: Unlock the door with the chlorophyll key (🔑)."
            ],
            objects: {
                watering_can: { name: "Watering Can", pickupMsg: "Watering can (H₂O) picked up!" },
                botany_book: {
                    name: "Botany Guide",
                    modalTitle: "Law of Photosynthesis",
                    contentHTML: `
                        <div style="text-align:left; background:#f1f8e9; padding:14px; border-radius:8px; border:1px solid #8bc34a; margin-top:10px; line-height:1.6; font-size:14px;">
                            <p style="background:#fff; padding:8px; border-radius:6px; text-align:center; font-weight:bold; color:#2e7d32;">
                                6CO₂ + 6H₂O + Sunlight → C₆H₁₂O₆ + 6O₂↑
                            </p>
                            <p style="margin-top:8px;">Photosynthesis requires both <strong>water (H₂O)</strong> and <strong>sunlight</strong>.</p>
                        </div>
                    `
                },
                sun_shutter: {
                    name: "Greenhouse Blinds",
                    openedToast: "Blinds opened! Sunlight is shining in ☀️",
                    alreadyOpenToast: "Sunlight is already shining on the plant."
                },
                wilted_plant: {
                    name: "Specimen Plant",
                    needWaterToast: "The plant is wilted (🥀). Water it with H₂O first!",
                    wateredToast: "Plant watered (🌱)! Open the blinds for sunlight and check again.",
                    needSunToast: "Too dark! Open the blinds (🪟) for photosynthesis.",
                    bloomedToast: "Photosynthesis active! Plant bloomed (🌻) and revealed a key!",
                    doneToast: "The plant is healthy and producing oxygen."
                },
                exit_door: {
                    name: "Greenhouse Door",
                    needKeyToast: "Door is locked. Get the chlorophyll key (🔑)!"
                }
            }
        },
        level4: {
            title: "Room 4: Human Anatomy",
            windowLabel: "🫀 ANATOMY-04",
            hints: [
                "Step 1: Pick up the stethoscope (🩺) and view the circulation chart.",
                "Step 2: Examine the dummy (🧍) with the stethoscope to get the aortic valve (⚙️).",
                "Step 3: Install the valve into the Heart Simulator (💓) and click blood flow steps in order.",
                "Step 4: Unlock the door with the Golden Key (🏆)."
            ],
            objects: {
                stethoscope: { name: "Stethoscope", pickupMsg: "Stethoscope added to inventory!" },
                anatomy_poster: {
                    name: "Circulation Chart",
                    modalTitle: "Heart & Blood Circulation",
                    contentHTML: `
                        <div style="text-align:left; background:#fce4ec; padding:14px; border-radius:8px; border:1px solid #f06292; margin-top:10px; line-height:1.6; font-size:14px;">
                            <ol style="margin-left:20px;">
                                <li><strong>Right Atrium</strong></li>
                                <li><strong>Right Ventricle</strong></li>
                                <li><strong>Lungs (O₂ Gas Exchange)</strong></li>
                                <li><strong>Left Ventricle → Aorta</strong></li>
                            </ol>
                        </div>
                    `
                },
                patient_dummy: {
                    name: "Anatomy Dummy",
                    needStethoToast: "You need a stethoscope (🩺)!",
                    checkedToast: "Heart rate: 72 bpm. Found an aortic valve (⚙️)!",
                    alreadyCheckedToast: "Dummy already examined."
                },
                heart_console: {
                    name: "Heart Simulator",
                    needValveToast: "Install the aortic valve (⚙️) first!",
                    valveInstalledToast: "Valve installed! Activate the blood flow sequence.",
                    modalTitle: "Cardiology Flow Simulator",
                    desc: "Click blood circulation stages in order:",
                    steps: ["1. Right Atrium", "2. Right Ventricle", "3. Lungs (O₂ Gas Exchange)", "4. Left Ventricle → Aorta"],
                    wrongOrderToast: "Incorrect sequence!",
                    successToast: "Circulation restored! Earned the Golden Key (🏆)!",
                    alreadySolvedToast: "Simulator running smoothly."
                },
                exit_door: {
                    name: "Cardiology Door",
                    needMasterToast: "Requires the Golden Key (🏆) from the Heart Simulator."
                }
            }
        },
        level5: {
            title: "Room 5: Ecology & Evolution",
            windowLabel: "🌍 ECOLOGY-05",
            hints: [
                "Step 1: Pick up the magnifying glass (🔍) and read the ecology atlas.",
                "Step 2: Inspect the soil sample (🍂) with the magnifying glass to get the decomposers module (🦠).",
                "Step 3: Install the module in the Ecosystem Terminal and assemble the food chain in order.",
                "Step 4: Unlock the final door with the Academy Honor Medal (🏅)!"
            ],
            objects: {
                magnifying_glass: { name: "Magnifying Glass", pickupMsg: "Magnifying glass added to inventory!" },
                ecology_poster: {
                    name: "Ecology Atlas",
                    modalTitle: "Food Chain & Energy Flow",
                    contentHTML: `
                        <div style="text-align:left; background:#e8f5e9; padding:14px; border-radius:8px; border:1px solid #43a047; margin-top:10px; line-height:1.6; font-size:14px;">
                            <ol style="margin-left:20px;">
                                <li><strong>Solar Energy</strong></li>
                                <li><strong>Producers (Plants)</strong></li>
                                <li><strong>Primary Consumers (Herbivores)</strong></li>
                                <li><strong>Secondary Consumers (Predators)</strong></li>
                                <li><strong>Decomposers (Bacteria & Fungi)</strong></li>
                            </ol>
                        </div>
                    `
                },
                soil_sample: {
                    name: "Soil Sample",
                    needLensToast: "You need a magnifying glass (🔍) to inspect soil microbes!",
                    examinedToast: "Soil fungi and bacteria detected! Decomposers module (🦠) obtained.",
                    alreadyExaminedToast: "Soil sample already examined."
                },
                ecosystem_console: {
                    name: "Ecosystem Terminal",
                    needChipToast: "Missing decomposers module (🦠)! Inspect the soil sample first.",
                    chipInstalledToast: "Module installed! Assemble the food chain stages in order.",
                    modalTitle: "Food Chain Simulator",
                    desc: "Select the energy flow stages from start to finish:",
                    steps: [
                        "1. Solar Energy",
                        "2. Producers (Plants)",
                        "3. Primary Consumers (Herbivores)",
                        "4. Secondary Consumers (Predators)",
                        "5. Decomposers (Bacteria/Fungi)"
                    ],
                    wrongOrderToast: "Incorrect food chain order! Check the Ecology Atlas.",
                    successToast: "Ecosystem balanced! Earned the Academy Honor Medal (🏅)!",
                    alreadySolvedToast: "Ecosystem is stable."
                },
                exit_door: {
                    name: "Academy Final Exit",
                    needMedalToast: "This is the final exit! Earn the Honor Medal (🏅) from the Ecosystem Terminal."
                }
            }
        }
    }
};
