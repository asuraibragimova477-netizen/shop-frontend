import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function ExchangePage() {
    const location = useLocation();

    // Стан для акордеонів та інтерактивності калькулятора
    const [isPointsOpen, setIsPointsOpen] = useState(false);
    const [brand, setBrand] = useState("Apple");
    const [category, setCategory] = useState("Iphone");
    const [model, setModel] = useState("Iphone 13 Pro");
    const [storage, setStorage] = useState("256 GB");
    const [color, setColor] = useState("Sierra Blue");

    // Список посилань для сайдбару
    const sidebarLinks = [
        { path: "/about", label: "Про нас" },
        { path: "/terms", label: "Умови використання сайту" },
        { path: "/vacancies", label: "Вакансії" },
        { path: "/contacts", label: "Контакти" },
        { path: "/faq", label: "Запитання та відповіді" },
        { path: "/delivery", label: "Доставка та оплата" },
        { path: "/installments", label: "Кредит та оплата частинами" },
        { path: "/warranty", label: "Гарантія" },
        { path: "/returns", label: "Повернення товару" },
        { path: "/service-centers", label: "Бонусний рахунок Froggy" },
        { path: "/bonus-centers", label: "Бонусні центри" },
        { path: "/card", label: "Картка Froggy Place" },
        { path: "/certificates", label: "Подарункові сертифікати" },
        { path: "/exchange", label: "Froggy обмін" },
        { path: "/corporate", label: "Корпоративним клієнтам" },
        { path: "/sell", label: "Продавати на Froggy Place" },
        { path: "/advertising", label: "Реклама на сайті" },
        { path: "/partnership", label: "Співпраця з нами" },
        { path: "/franchising", label: "Франчайзинг" },
        { path: "/rent", label: "Оренда приміщень" }
    ];

    return (
        <div className="bg-[#f6f8fa] min-h-screen py-8">
            <div className="w-full max-w-[1320px] mx-auto px-4 flex flex-col lg:flex-row gap-8">

                {/* САЙДБАР (Бокове меню) */}
                <aside className="w-full lg:w-[280px] shrink-0 hidden lg:block">
                    <div className="bg-white rounded-2xl shadow-sm p-4 sticky top-[80px]">
                        <ul className="flex flex-col gap-1">
                            {sidebarLinks.map((link) => {
                                const isActive = location.pathname === link.path;
                                return (
                                    <li key={link.path}>
                                        <Link
                                            to={link.path}
                                            className={`block px-4 py-2 rounded-xl text-[13px] transition-colors ${isActive
                                                ? "bg-[#eafbef] text-[#2bb35a] font-semibold"
                                                : "text-gray-700 font-medium hover:bg-gray-50 hover:text-gray-900"
                                                }`}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </aside>

                {/* ГОЛОВНИЙ КОНТЕНТ */}
                <main className="flex-1 min-w-0 bg-transparent">
                    <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-8">
                        Froggy обмін
                    </h1>

                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 text-center mb-2">
                        Обміняйте старі ґаджети на... будь-що!
                    </h2>
                    <p className="text-[#42b44d] text-lg font-semibold text-center mb-8">
                        Скористайтеся програмою Froggy Обмін
                    </p>

                    <h3 className="text-lg md:text-xl font-extrabold text-gray-900 text-center mb-6">
                        Оцініть свій ґаджет за допомогою калькулятора
                    </h3>

                    {/* Калькулятор оцінки */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8 max-w-[900px] mx-auto mb-12">
                        <div className="grid grid-cols-1 gap-5">
                            <div>
                                <label className="block font-bold text-gray-900 text-[15px] mb-2">Бренд</label>
                                <div className="relative">
                                    <select
                                        value={brand}
                                        onChange={(e) => setBrand(e.target.value)}
                                        className="w-full appearance-none bg-white border border-gray-200 rounded-xl px-4 py-3 text-[14px] text-gray-800 outline-none focus:border-[#42b44d] transition cursor-pointer"
                                    >
                                        <option>Apple</option>
                                        <option>Samsung</option>
                                        <option>Xiaomi</option>
                                        <option>Huawei</option>
                                    </select>
                                    <svg className="w-4 h-4 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>

                            <div>
                                <label className="block font-bold text-gray-900 text-[15px] mb-2">Категорія</label>
                                <div className="relative">
                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="w-full appearance-none bg-white border border-gray-200 rounded-xl px-4 py-3 text-[14px] text-gray-800 outline-none focus:border-[#42b44d] transition cursor-pointer"
                                    >
                                        <option>Iphone</option>
                                        <option>IPad</option>
                                        <option>Watch</option>
                                    </select>
                                    <svg className="w-4 h-4 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>

                            <div>
                                <label className="block font-bold text-gray-900 text-[15px] mb-2">Модель</label>
                                <div className="relative">
                                    <select
                                        value={model}
                                        onChange={(e) => setModel(e.target.value)}
                                        className="w-full appearance-none bg-white border border-gray-200 rounded-xl px-4 py-3 text-[14px] text-gray-800 outline-none focus:border-[#42b44d] transition cursor-pointer"
                                    >
                                        <option>Iphone 13 Pro</option>
                                        <option>Iphone 14</option>
                                        <option>Iphone 15</option>
                                    </select>
                                    <svg className="w-4 h-4 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>

                            <div>
                                <label className="block font-bold text-gray-900 text-[15px] mb-2">Пам'ять/Об'єм/Рік</label>
                                <div className="relative">
                                    <select
                                        value={storage}
                                        onChange={(e) => setStorage(e.target.value)}
                                        className="w-full appearance-none bg-white border border-gray-200 rounded-xl px-4 py-3 text-[14px] text-gray-800 outline-none focus:border-[#42b44d] transition cursor-pointer"
                                    >
                                        <option>256 GB</option>
                                        <option>128 GB</option>
                                        <option>512 GB</option>
                                    </select>
                                    <svg className="w-4 h-4 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>

                            <div>
                                <label className="block font-bold text-gray-900 text-[15px] mb-2">Колір</label>
                                <div className="relative">
                                    <select
                                        value={color}
                                        onChange={(e) => setColor(e.target.value)}
                                        className="w-full appearance-none bg-white border border-gray-200 rounded-xl px-4 py-3 text-[14px] text-gray-800 outline-none focus:border-[#42b44d] transition cursor-pointer"
                                    >
                                        <option>Sierra Blue</option>
                                        <option>Graphite</option>
                                        <option>Gold</option>
                                    </select>
                                    <svg className="w-4 h-4 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <h3 className="font-bold text-gray-900 text-[18px] mt-8 mb-2">Максимальна ціна викупу</h3>
                        <p className="text-gray-700 text-[14px] leading-relaxed mb-1">
                            {brand} {model}, {storage}, {color}
                        </p>
                        <p className="text-gray-900 text-[15px] font-semibold mb-5">13 100 UAH</p>

                        <Link
                            to="/contacts"
                            className="inline-block bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-8 py-3 rounded-full transition shadow-md text-sm"
                        >
                            Далі
                        </Link>
                    </div>

                    {/* Як скористатися */}
                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 text-center mb-8">
                        Як скористатися?
                    </h2>

                    <div className="flex flex-col gap-6 max-w-[720px] mx-auto mb-14">
                        <div className="flex items-start gap-4">
                            <div className="w-11 h-11 rounded-full bg-[#42b44d] text-white flex items-center justify-center font-extrabold text-lg shrink-0">
                                1.
                            </div>
                            <p className="text-gray-800 text-[15px] leading-relaxed pt-2">
                                Оберіть зручний магазин із пунктом прийому Froggy Обмін
                            </p>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-11 h-11 rounded-full bg-[#42b44d] text-white flex items-center justify-center font-extrabold text-lg shrink-0">
                                2.
                            </div>
                            <p className="text-gray-800 text-[15px] leading-relaxed pt-2">
                                Оцініть з експертом свій старий ґаджет
                            </p>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-11 h-11 rounded-full bg-[#42b44d] text-white flex items-center justify-center font-extrabold text-lg shrink-0">
                                3.
                            </div>
                            <p className="text-gray-800 text-[15px] leading-relaxed pt-2">
                                Обміняйте ґаджет на новий або на будь-що потрібне
                            </p>
                        </div>
                    </div>

                    {/* Підготовка пристрою */}
                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 text-center mb-8">
                        Як підготувати пристрій для обміну?
                    </h2>

                    <div className="flex flex-col gap-6 max-w-[720px] mx-auto mb-6">
                        <div className="flex items-start gap-4">
                            <span className="text-[#42b44d] text-2xl shrink-0">✔</span>
                            <p className="text-gray-800 text-[15px] leading-relaxed pt-1">
                                Перенесіть персональну інформацію та контент з ґаджета на резервний ґаджет або жорсткий диск, комп'ютер.
                            </p>
                        </div>
                        <div className="flex items-start gap-4">
                            <span className="text-[#42b44d] text-2xl shrink-0">✔</span>
                            <p className="text-gray-800 text-[15px] leading-relaxed pt-1">
                                Вийдіть із особистих акаунтів.
                            </p>
                        </div>
                        <div className="flex items-start gap-4">
                            <span className="text-[#42b44d] text-2xl shrink-0">✔</span>
                            <p className="text-gray-800 text-[15px] leading-relaxed pt-1">
                                Видаліть персональний контент.
                            </p>
                        </div>
                    </div>

                    <p className="text-gray-400 text-[13.5px] text-center max-w-[640px] mx-auto mb-10">
                        Навіть якщо ви забудете це зробити, наш менеджер допоможе усе перевірити і видалити інформацію.
                    </p>

                    {/* Пункти прийому (Акордеон) */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mb-10 overflow-hidden">
                        <div
                            onClick={() => setIsPointsOpen(!isPointsOpen)}
                            className="flex items-center justify-between px-6 py-5 cursor-pointer select-none transition hover:bg-gray-50"
                        >
                            <div className="flex items-center gap-3">
                                <svg className="w-5 h-5 text-[#42b44d] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <h3 className="font-bold text-gray-900 text-[16px]">Пункти прийому Froggy Обмін:</h3>
                            </div>
                            <svg className={`w-5 h-5 text-gray-500 shrink-0 transition-transform duration-200 ${isPointsOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                        {isPointsOpen && (
                            <div className="px-6 pb-6 text-gray-600 text-[13.5px] leading-relaxed border-t border-gray-50 pt-3">
                                Найближчі пункти прийому Froggy Обмін відображаються за вашою геолокацією або обраним містом — оберіть зручну адресу під час запису на оцінку ґаджета.
                            </div>
                        )}
                    </div>

                    {/* Детальний інфо-блок */}
                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-4">
                        Які ґаджети можна обміняти?
                    </h2>

                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8 text-gray-700 text-[14px] leading-relaxed space-y-4 mb-10">
                        <p className="font-semibold text-gray-900">В програмі Froggy Обмін беруть участь:</p>
                        <ul className="list-disc list-inside space-y-1 pl-2">
                            <li>смартфони – Apple, Samsung, Huawei, Xiaomi та інших брендів;</li>
                            <li>планшети – Samsung, IPad Apple, Lenovo та інших брендів;</li>
                            <li>смарт-годинники – Apple, Samsung.</li>
                        </ul>
                        <p>Щоб скористатися послугою, необхідно підготувати пристрій.</p>
                        <p>По-перше, перенести особисту інформацію та контент на ноутбук або комп'ютер, після чого видалити її з пристрою.</p>
                        <p>По-друге, вийти з усіх своїх акаунтів і зробити скидання до заводських налаштувань. Цим може зайнятися фахівець в магазині, але це займе трохи більше часу.</p>
                        <p>Для участі в програмі Froggy Обмін, ваш пристрій має бути в робочому стані (включатися), пристрій має бути без слідів контакту з рідиною, стан екрану має дозволити провести діагностику: встановити додаток та скинути до заводських налаштувань.</p>

                        <p className="font-semibold text-gray-900 pt-2">*Старий ґаджет - це:</p>
                        <ul className="list-disc list-inside space-y-1 pl-2">
                            <li>смартфони та планшети на базі iOS iPhone від 8, iPad від 5 серії та вище, iPad mini від 2 серії та вище, усі iPad Air та Pro</li>
                            <li>смартфони та планшети на базі Android починаючи з 2017 модельного року та молодше</li>
                            <li>смарт годинники Apple Watch всі серії та Samsung Watch починаючи з Galaxy Watch</li>
                        </ul>
                        <p>Останній крок - відвідати зручний для вас Пункт прийому Froggy Обмін в точці віддачі чи магазині, де експерт зробить оцінку та після діагностики запропонує можливі варіанти.</p>

                        <p className="font-semibold text-gray-900 pt-2">Що необхідно для обміну?</p>
                        <p>Крім старого смартфона, планшета або смарт-годинника, який ви хочете обміняти, для складання акта прийому-передачі при собі потрібно мати документ, що засвідчує особу.</p>
                        <p>За правилами програми Обмін Froggy клієнту видається сертифікат номіналом, який дорівнює сумі оціночної вартості старого ґаджета. Сума залежить від моделі та року випуску ґаджета, зовнішнього і технічного стану, наявності аксесуарів і заводської упаковки.</p>
                        <p>Спеціальний калькулятор оцінки дає змогу заздалегідь розрахувати попередню суму. Для цього потрібно заповнити онлайн-форму і вказати докладні дані.</p>

                        <p className="font-semibold text-gray-900 pt-2">Як працює програма обміну ґаджетів?</p>
                        <p>Після обміну старого пристрою і отримання сертифікату, ви можете придбати на цю суму новий бажаний ґаджет. Для цього потрібно обрати ґаджет, надати на касі сертифікат та при необхідності доплатити різницю між його номіналом і вартістю бажаного товару.</p>
                        <p>Доступні виключно товари з позначкою «Продавець Froggy», за винятком тютюнових виробів, алкоголю та подарункових сертифікатів.</p>
                    </div>

                </main>
            </div>
        </div>
    );
}