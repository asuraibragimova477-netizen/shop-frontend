// src/pages/PartnershipPage.jsx
import { Link, useLocation } from "react-router-dom";

export default function PartnershipPage() {
    const location = useLocation();

    // Список посилань для бокового меню (сайдбару)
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
        { path: "/service-centers", label: "Сервісні центри" },
        { path: "/bonus-centers", label: "Бонусний рахунок Froggy" },
        { path: "/card", label: "Картка Froggy Place" },
        { path: "/gift-cards", label: "Подарункові сертифікати" },
        { path: "/exchange", label: "Froggy обмін" },
        { path: "/corporate", label: "Корпоративним клієнтам" },
        { path: "/sell", label: "Продавати на Froggy Place" },
        { path: "/advertising", label: "Реклама на сайті" },
        { path: "/partnership", label: "Співпраця з нами" },
        { path: "/franchising", label: "Франчайзинг" },
        { path: "/rent", label: "Оренда приміщень" },
    ];

    return (
        <div className="bg-[#f6f8fa] min-h-screen py-8">
            <div className="w-full max-w-[1320px] mx-auto px-4 flex flex-col lg:flex-row gap-8">

                {/* Бокове меню (ОСЬ ТУТ ЗМІНЕНО РОЗМІР) */}
                <aside className="w-full lg:w-[280px] lg:min-w-[280px] lg:max-w-[280px] shrink-0">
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

                {/* Головний контент */}
                <main className="flex-1 bg-transparent min-w-0">
                    <h1 className="text-[28px] md:text-[32px] font-extrabold text-gray-900 mb-4">
                        Як стати новим партнером компанії Froggy Place
                    </h1>

                    <p className="text-gray-600 text-[14px] leading-relaxed mb-6">
                        Якщо ви хочете самостійно продавати на нашому маркетплейсі, будь ласка, заповніть заявку. Якщо ви хочете співпрацювати в якості постачальника, будь ласка, ознайомтеся з наведеною нижче інформацією.
                    </p>

                    <div className="mb-8">
                        <Link
                            to="/sell"
                            className="inline-flex justify-center items-center bg-[#2bb35a] hover:bg-[#24964b] text-white font-semibold px-8 py-3 rounded-xl transition shadow-md text-[14px] w-full sm:w-auto"
                        >
                            Залишити заявку
                        </Link>
                    </div>

                    {/* Блок 1: Представлені товари */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8 mb-6">
                        <h2 className="text-[18px] font-bold text-gray-900 mb-4">
                            Для груп товарів, представлених на сайті
                        </h2>
                        <p className="text-gray-700 text-[14px] leading-relaxed mb-4">
                            Для початку співпраці необхідно надати таку інформацію:
                        </p>
                        <ul className="text-gray-700 text-[14px] leading-relaxed list-disc list-inside space-y-2 marker:text-[#2bb35a]">
                            <li>Коротку характеристику бренду, його частку у відсотках і грошах серед товарних та цінових аналогів на ринку України</li>
                            <li>Квартальний оборот за попередніми періодами в різних типах реалізації (онлайн, офлайн, гурт)</li>
                            <li>Передбачуваний оборот з урахуванням сезонності</li>
                            <li>Список брендів-конкурентів — їхня частка на ринку України</li>
                            <li>Список продуктів-конкурентів — їхня частка на ринку України</li>
                            <li>Маркетинговий фонд на розвиток бренду з боку постачальника і Бренду</li>
                            <li>Маржинальність і ступінь надійності фіксованих цін на ринку</li>
                            <li>Вказати переважні характеристики бренду, слабкі та сильні сторони</li>
                            <li>Вказати періодичність постачання й обсяг складських залишків</li>
                            <li>Кредитні умови</li>
                            <li>Форми оплати</li>
                            <li>Сервісне обслуговування, можливість повернення</li>
                            <li>Консигнація й умови сток ротейшн</li>
                            <li>Можливість проведення тренінгів</li>
                        </ul>
                    </div>

                    {/* Блок 2: Не представлені товари */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
                        <h2 className="text-[18px] font-bold text-gray-900 mb-4">
                            Для груп товарів, не представлених на сайті
                        </h2>
                        <p className="text-gray-700 text-[14px] leading-relaxed mb-4">
                            Для початку співпраці необхідно надати таку інформацію:
                        </p>
                        <ul className="text-gray-700 text-[14px] leading-relaxed list-disc list-inside space-y-2 marker:text-[#2bb35a]">
                            <li>Коротку характеристику бренду, його частку у відсотках і грошах серед товарних і цінових аналогів на ринку України, Європи, Світу</li>
                            <li>Квартальний оборот за попередніми періодами в різних типах реалізації (онлайн, офлайн, гурт)</li>
                            <li>Передбачуваний оборот з урахуванням сезонності</li>
                            <li>Список брендів-конкурентів — їхня частка на ринку України</li>
                            <li>Список продуктів-конкурентів — їхня частка на ринку України</li>
                            <li>Маркетинговий фонд на розвиток бренду</li>
                            <li>Маржинальність і ступінь надійності фіксованих цін на ринку</li>
                            <li>Вказати переважні характеристики бренду, слабкі та сильні сторони</li>
                            <li>Вказати періодичність постачання й обсяг складських залишків</li>
                            <li>Надати зразки продукції</li>
                            <li>Кредитні умови</li>
                            <li>Форми оплати</li>
                            <li>Сервісне обслуговування, можливість повернення</li>
                            <li>Можливість проведення тренінгів</li>
                            <li>Опис товарів в електронному вигляді</li>
                        </ul>
                    </div>

                </main>
            </div>
        </div>
    );
}