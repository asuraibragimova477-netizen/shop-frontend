// src/pages/AdvertisingPage.jsx
import { Link, useLocation } from "react-router-dom";

export default function AdvertisingPage() {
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

                {/* Бокове меню */}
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

                {/* Головний контент */}
                <main className="flex-1 bg-transparent min-w-0">
                    <h1 className="text-[32px] font-extrabold text-gray-900 mb-4">Реклама на сайті</h1>
                    <p className="text-gray-600 text-[14px] leading-relaxed mb-6">
                        Froggy Place — це маркетплейс, який щодня відвідують тисячі покупців у пошуках найкращих товарів та вигідних пропозицій. Ми пропонуємо ефективні інструменти для просування вашого бренду, товарів чи послуг на нашій платформі.
                    </p>

                    {/* Блок: Рекламні можливості */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8 mb-6">
                        <h2 className="text-[18px] font-bold text-gray-900 mb-5">Наші рекламні можливості</h2>
                        <ul className="space-y-4 text-[14px] text-gray-700 leading-relaxed">
                            <li className="flex gap-3">
                                <span className="text-[#2bb35a] font-bold mt-0.5">✓</span>
                                <div>
                                    <strong className="text-gray-900 block mb-1">Банерна реклама</strong>
                                    Розміщення ваших банерів на головній сторінці, у категоріях товарів та в особистому кабінеті користувача. Гарантує максимальне охоплення аудиторії.
                                </div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-[#2bb35a] font-bold mt-0.5">✓</span>
                                <div>
                                    <strong className="text-gray-900 block mb-1">Просування товарів у каталозі</strong>
                                    Ваші товари будуть відображатися на перших позиціях у результатах пошуку та у відповідних категоріях з позначкою «Топ-пропозиція».
                                </div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-[#2bb35a] font-bold mt-0.5">✓</span>
                                <div>
                                    <strong className="text-gray-900 block mb-1">Email-розсилки</strong>
                                    Включення інформації про ваші акції, новинки чи спецпропозиції у регулярні дайджести для нашої бази активних покупців.
                                </div>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-[#2bb35a] font-bold mt-0.5">✓</span>
                                <div>
                                    <strong className="text-gray-900 block mb-1">Брендування сторінок</strong>
                                    Створення спеціальних landing-сторінок або брендування розділів під масштабні рекламні кампанії вашого бренду.
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Блок: Чому ми */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8 mb-6">
                        <h2 className="text-[18px] font-bold text-gray-900 mb-5">Чому варто рекламуватись у нас?</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="bg-[#f6f8fa] p-5 rounded-2xl">
                                <h3 className="font-bold text-gray-900 mb-2">Гаряча аудиторія</h3>
                                <p className="text-[13px] text-gray-600 leading-relaxed">Користувачі приходять до нас із конкретною метою — зробити покупку.</p>
                            </div>
                            <div className="bg-[#f6f8fa] p-5 rounded-2xl">
                                <h3 className="font-bold text-gray-900 mb-2">Гнучкі налаштування</h3>
                                <p className="text-[13px] text-gray-600 leading-relaxed">Можливість таргетувати рекламу за категоріями, інтересами та регіонами.</p>
                            </div>
                            <div className="bg-[#f6f8fa] p-5 rounded-2xl">
                                <h3 className="font-bold text-gray-900 mb-2">Прозора аналітика</h3>
                                <p className="text-[13px] text-gray-600 leading-relaxed">Надаємо детальні звіти про покази, кліки та конверсії ваших кампаній.</p>
                            </div>
                        </div>
                    </div>

                    {/* Блок: Заклик до дії */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center mt-8">
                        <h2 className="text-[20px] font-bold text-gray-900 mb-3">Бажаєте обговорити співпрацю?</h2>
                        <p className="text-[14px] text-gray-600 mb-6">
                            Зв'яжіться з нашим рекламним відділом для отримання медіакіту та індивідуального прорахунку.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a
                                href="mailto:advertising@froggyplace.com"
                                className="bg-[#2bb35a] hover:bg-[#24964b] text-white font-semibold px-8 py-3 rounded-xl transition shadow-md text-[14px] w-full sm:w-auto"
                            >
                                Написати нам
                            </a>
                            <Link
                                to="/contacts"
                                className="bg-[#f6f8fa] text-gray-700 hover:bg-[#e9ecef] font-semibold px-8 py-3 rounded-xl transition text-[14px] w-full sm:w-auto"
                            >
                                Всі контакти
                            </Link>
                        </div>
                    </div>

                </main>
            </div>
        </div>
    );
}