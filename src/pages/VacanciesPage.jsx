// src/pages/VacanciesPage.jsx
import { Link, useLocation } from "react-router-dom";

export default function VacanciesPage() {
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
        { path: "/service", label: "Сервісні центри" },
        { path: "/bonus", label: "Бонусний рахунок Froggy" },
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

                {/* САЙДБАР (Бокове меню) */}
                <aside className="w-full lg:w-[280px] shrink-0">
                    <div className="bg-white rounded-2xl shadow-sm p-4 sticky top-[80px]">
                        <ul className="flex flex-col gap-1">
                            {sidebarLinks.map((link) => {
                                const isActive = location.pathname === link.path;
                                return (
                                    <li key={link.path}>
                                        <Link
                                            to={link.path}
                                            className={`block px-4 py-3 rounded-xl text-[14px] font-medium transition-colors ${isActive
                                                    ? "bg-[#e8f7ea] text-[#39a343]" // Активний пункт (зелений)
                                                    : "text-gray-700 hover:bg-gray-50 hover:text-gray-900" // Звичайний пункт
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
                <main className="flex-1 min-w-0">
                    <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6">Вакансії</h1>

                    {/* Кроки (Steps) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                            <span className="text-gray-200 text-3xl font-extrabold mb-2 block">01</span>
                            <h3 className="font-bold text-gray-900 mb-2">Вибирай вакансію</h3>
                            <p className="text-gray-500 text-[13px] leading-relaxed">Вибери вакансію, яка відповідає твоїм навичкам та інтересам</p>
                        </div>
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                            <span className="text-gray-200 text-3xl font-extrabold mb-2 block">02</span>
                            <h3 className="font-bold text-gray-900 mb-2">Надсилай резюме</h3>
                            <p className="text-gray-500 text-[13px] leading-relaxed">Відправ своє резюме швидко та без зайвого клопоту</p>
                        </div>
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                            <span className="text-gray-200 text-3xl font-extrabold mb-2 block">03</span>
                            <h3 className="font-bold text-gray-900 mb-2">Приходь на співбесіду</h3>
                            <p className="text-gray-500 text-[13px] leading-relaxed">Продемонструй свої здібності та досвід в особистій розмові</p>
                        </div>
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                            <span className="text-gray-200 text-3xl font-extrabold mb-2 block">04</span>
                            <h3 className="font-bold text-gray-900 mb-2">Отримуй роботу мрії</h3>
                            <p className="text-gray-500 text-[13px] leading-relaxed">Отримуй роботу, яка відповідає твоїм очікуванням та цілям!</p>
                        </div>
                    </div>

                    {/* Банер команди та фотографії */}
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-4 mb-6">
                        {/* Лівий зелений банер */}
                        <div className="bg-[#eafbef] rounded-3xl border border-green-100 p-8 flex flex-col justify-center min-h-[300px]">
                            <h2 className="text-[26px] md:text-3xl font-extrabold text-gray-900 leading-tight mb-6">
                                Стань частиною команди<br />Froggy Place
                            </h2>
                            <a href="tel:+380990000000" className="inline-flex justify-center items-center w-max bg-[#42b44d] hover:bg-[#39a343] text-white font-bold text-[17px] px-8 py-3.5 rounded-full transition shadow-sm mb-8">
                                (099) 000 00 00
                            </a>
                            <div className="flex gap-3">
                                <a href="#" className="bg-gradient-to-tr from-[#fdc468] via-[#e1306c] to-[#833ab4] rounded-full flex items-center justify-center w-[38px] h-[38px] hover:opacity-90 transition shadow-sm">
                                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.332.014 7.052.072 2.695.272.273 2.69.073 7.052.014 8.332 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.332 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.668-.072-4.948-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                                </a>
                                <a href="#" className="bg-[#25D366] rounded-full flex items-center justify-center w-[38px] h-[38px] hover:opacity-90 transition shadow-sm">
                                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.92C21.96 6.45 17.5 2 12.04 2zm5.85 14.06c-.25.7-1.44 1.33-1.99 1.4-.51.07-1.16.1-1.87-.12-.43-.13-.98-.32-1.7-.62-2.98-1.29-4.93-4.28-5.08-4.48-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.19 1.05-2.49.27-.3.6-.37.8-.37.2 0 .4 0 .58.01.19.01.44-.07.68.53.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.26 1.64 2.04 1.12 1 2.07 1.31 2.37 1.46.3.15.47.13.65-.07.17-.2.73-.85.93-1.14.2-.3.4-.24.65-.15.27.1 1.68.79 1.97.94.28.14.47.21.54.33.07.13.07.72-.18 1.4z" /></svg>
                                </a>
                                <a href="#" className="bg-[#26A5E4] rounded-full flex items-center justify-center w-[38px] h-[38px] hover:opacity-90 transition shadow-sm">
                                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M22 3.5L2.5 11.2c-1 .4-1 1.9.1 2.2l4.7 1.5 1.8 5.7c.3.9 1.4 1.1 2.1.4l2.6-2.6 4.7 3.5c.9.6 2.1.1 2.3-1L23.9 5c.2-1.1-.9-1.9-1.9-1.5zM8.9 14.8l-1.3-4.2 9.6-6-7.4 6.9 -.9 3.3z" /></svg>
                                </a>
                                <a href="#" className="bg-[#1877F2] rounded-full flex items-center justify-center w-[38px] h-[38px] hover:opacity-90 transition shadow-sm">
                                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35C.6 0 0 .6 0 1.326v21.348C0 23.4.6 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.464.099 2.795.143v3.24h-1.919c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.4 24 24 23.4 24 22.674V1.326C24 .6 23.4 0 22.675 0z" /></svg>
                                </a>
                                <a href="#" className="bg-black rounded-full flex items-center justify-center w-[38px] h-[38px] hover:opacity-90 transition shadow-sm">
                                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.65 3.09 1.79 4.17 1.13 1.11 2.73 1.62 4.28 1.79v4.03c-1.46-.05-2.93-.36-4.25-.99-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.43 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" /></svg>
                                </a>
                            </div>
                        </div>

                        {/* Права частина: Сітка фотографій */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="rounded-3xl overflow-hidden relative min-h-[140px] shadow-sm">
                                <img src="/img/picture1.png" alt="Команда 1" className="absolute inset-0 w-full h-full object-cover" />
                            </div>
                            <div className="rounded-3xl overflow-hidden relative min-h-[140px] shadow-sm">
                                <img src="/img/picture3.png" alt="Команда 2" className="absolute inset-0 w-full h-full object-cover" />
                            </div>
                            <div className="rounded-3xl overflow-hidden relative min-h-[140px] shadow-sm bg-green-600">
                                {/* Заглушка або картинка */}
                                <img src="/img/picture2.png" alt="Команда 3" className="absolute inset-0 w-full h-full object-cover" />
                            </div>
                            <div className="rounded-3xl overflow-hidden relative min-h-[140px] shadow-sm">
                                <img src="/img/picture4.png" alt="Команда 4" className="absolute inset-0 w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>

                    {/* Фільтри */}
                    <div className="bg-[#eafbef] border border-green-100 rounded-3xl p-6 md:p-8 mb-10">
                        {/* Селекти */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <select className="w-full bg-white border-none rounded-full px-5 py-3.5 text-[14px] text-gray-700 outline-none shadow-sm focus:ring-2 focus:ring-[#42b44d]/20 transition cursor-pointer appearance-none" style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: `right 1rem center`, backgroundRepeat: `no-repeat`, backgroundSize: `1.5em 1.5em` }}>
                                <option>Усі напрямки</option>
                                <option>Склад та логістика</option>
                                <option>IT та розробка</option>
                                <option>Продажі та клієнтський сервіс</option>
                                <option>Маркетинг</option>
                            </select>
                            <select className="w-full bg-white border-none rounded-full px-5 py-3.5 text-[14px] text-gray-700 outline-none shadow-sm focus:ring-2 focus:ring-[#42b44d]/20 transition cursor-pointer appearance-none" style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: `right 1rem center`, backgroundRepeat: `no-repeat`, backgroundSize: `1.5em 1.5em` }}>
                                <option>Усі категорії</option>
                                <option>Повна зайнятість</option>
                                <option>Часткова зайнятість</option>
                                <option>Стажування</option>
                            </select>
                            <select className="w-full bg-white border-none rounded-full px-5 py-3.5 text-[14px] text-gray-700 outline-none shadow-sm focus:ring-2 focus:ring-[#42b44d]/20 transition cursor-pointer appearance-none" style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: `right 1rem center`, backgroundRepeat: `no-repeat`, backgroundSize: `1.5em 1.5em` }}>
                                <option>Усі міста</option>
                                <option>Київ</option>
                                <option>Полтава</option>
                                <option>Харків</option>
                                <option>Одеса</option>
                                <option>Львів</option>
                            </select>
                        </div>

                        {/* Чекбокси та кнопка */}
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                            <div className="flex flex-wrap items-center gap-6 text-[14px] text-gray-600 font-medium">
                                <label className="flex items-center gap-2.5 cursor-pointer hover:text-gray-900 transition">
                                    <input type="checkbox" defaultChecked className="w-5 h-5 rounded accent-[#42b44d] border-gray-300 cursor-pointer" />
                                    Часткова зайнятість
                                </label>
                                <label className="flex items-center gap-2.5 cursor-pointer hover:text-gray-900 transition">
                                    <input type="checkbox" defaultChecked className="w-5 h-5 rounded accent-[#42b44d] border-gray-300 cursor-pointer" />
                                    Віддалена робота
                                </label>
                                <label className="flex items-center gap-2.5 cursor-pointer hover:text-gray-900 transition">
                                    <input type="checkbox" className="w-5 h-5 rounded accent-[#42b44d] border-gray-300 cursor-pointer" />
                                    Нічна зміна
                                </label>
                                <label className="flex items-center gap-2.5 cursor-pointer hover:text-gray-900 transition">
                                    <input type="checkbox" className="w-5 h-5 rounded accent-[#42b44d] border-gray-300 cursor-pointer" />
                                    Без досвіду роботи
                                </label>
                            </div>
                            <button className="bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold text-[15px] px-8 py-3.5 rounded-full transition shadow-sm shrink-0 w-full lg:w-auto text-center">
                                Показати 35 вакансій
                            </button>
                        </div>
                    </div>

                </main>
            </div>
        </div>
    );
}