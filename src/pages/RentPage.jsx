// src/pages/RentPage.jsx
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function RentPage() {
    const location = useLocation();
    const [isCartOpen, setIsCartOpen] = useState(false);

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
        <div className="bg-[#f5f5f5] text-sm text-gray-800 min-h-screen flex flex-col">
            {/* Головний контейнер вмісту */}
            <div className="w-full max-w-[1320px] mx-auto px-4 py-4 flex gap-4 items-start flex-1">

                {/* Бокове меню */}
                <aside className="w-[242px] bg-white rounded-2xl border border-gray-100 p-4 shadow-sm select-none shrink-0 hidden lg:block sticky top-[80px]">
                    <ul className="flex flex-col gap-1 text-[13px] font-medium text-gray-700">
                        {sidebarLinks.map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className={`block px-3 py-2 rounded-xl transition ${isActive
                                                ? "bg-green-50 text-[#42b44d] font-semibold"
                                                : "hover:bg-gray-50 hover:text-purple-600"
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </aside>

                {/* Головний контент */}
                <main className="flex-1 min-w-0">
                    <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-10">
                        Оренда приміщень
                    </h1>

                    <div className="relative rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-sm">
                        <img
                            src="img/background.png"
                            alt="Froggy Place - оренда приміщень"
                            className="w-full h-[560px] md:h-[850px] object-cover"
                        />

                        <div className="absolute inset-0 flex items-center justify-center p-4 md:p-6">
                            <div className="flex-1 flex flex-col items-center gap-3 md:gap-4 pt-6 md:pt-6 pb-6 max-w-2xl w-full mx-auto">
                                <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center">
                                    Froggy Place
                                </h2>
                                <h3 className="text-lg md:text-2xl font-extrabold text-[#2bb35a] text-center">
                                    Шукаємо в оренду приміщення
                                </h3>
                                <p className="text-sm md:text-lg text-gray-800 mb-1 md:mb-2 text-center">
                                    Для нових магазинів та локацій поштоматів
                                </p>

                                {/* Блок: Магазини */}
                                <div className="bg-[#c9e9d2]/90 border border-[#a9dcb8] rounded-2xl p-4 md:p-5 w-full">
                                    <h4 className="font-extrabold text-gray-900 text-[13px] md:text-base mb-2 md:mb-3 text-center">
                                        Вимоги для приміщень під магазини
                                    </h4>
                                    <ul className="text-gray-800 text-[12px] md:text-[15px] leading-relaxed space-y-1 list-disc list-inside mx-auto max-w-xs md:max-w-sm marker:text-[#2bb35a]">
                                        <li>Площа - 80 - 150 кв. м</li>
                                        <li>Електрична потужність: від 15 кВт</li>
                                        <li>Тільки перший поверх</li>
                                        <li>Наявність запасного виходу (бажано)</li>
                                    </ul>
                                </div>

                                {/* Блок: Поштомати */}
                                <div className="bg-[#c9e9d2]/90 border border-[#a9dcb8] rounded-2xl p-4 md:p-5 w-full">
                                    <h4 className="font-extrabold text-gray-900 text-[13px] md:text-base mb-2 md:mb-3 text-center">
                                        Вимоги для локацій під поштомати
                                    </h4>
                                    <ul className="text-gray-800 text-[12px] md:text-[15px] leading-relaxed space-y-1 list-disc list-inside mx-auto max-w-md marker:text-[#2bb35a]">
                                        <li>Локації з активним пішохідним трафіком, житлові масиви</li>
                                        <li>Зручний доступ та проглядовість</li>
                                        <li>Розглядаємо пропозиції від офісних центрів, ТРЦ, житлових комплексів</li>
                                    </ul>
                                </div>

                                {/* Блок: Контакти */}
                                <div className="bg-[#c9e9d2]/90 border border-[#a9dcb8] rounded-2xl p-4 md:p-5 w-full text-center">
                                    <p className="font-bold text-gray-900 text-[12px] md:text-[15px]">
                                        Ваші пропозиції надсилайте на пошту:
                                    </p>
                                    <a
                                        href="mailto:Froggy@place.com.ua"
                                        className="text-gray-900 text-[12px] md:text-[15px] underline hover:text-[#2bb35a] transition-colors"
                                    >
                                        Froggy@place.com.ua
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}