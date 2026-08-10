// src/pages/ReturnsPage.jsx
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function ReturnsPage() {
    const location = useLocation();

    // Стан для відкритого питання в акордеоні
    const [openFaqIndex, setOpenFaqIndex] = useState(0);

    // Стан для активної вкладки (навігації)
    const [activeTab, setActiveTab] = useState("conditions");

    // Функція для плавного скролу до секції
    const scrollToSection = (sectionId) => {
        setActiveTab(sectionId);
        const element = document.getElementById(sectionId);
        if (element) {
            // Віднімаємо 100px для відступу зверху (щоб заголовок не прилипав до самого краю екрана)
            const y = element.getBoundingClientRect().top + window.scrollY - 100;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };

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
        { path: "/certificates", label: "Подарункові сертифікати" },
        { path: "/exchange", label: "Froggy обмін" },
        { path: "/corporate", label: "Корпоративним клієнтам" },
        { path: "/sell", label: "Продавати на Froggy Place" },
        { path: "/advertising", label: "Реклама на сайті" },
        { path: "/partnership", label: "Співпраця з нами" },
        { path: "/franchising", label: "Франчайзинг" },
        { path: "/rent", label: "Оренда приміщень" },
    ];

    // Дані для блоку "Поширені питання"
    const faqData = [
        {
            question: "Коли можна повернути товар?",
            answer: "Якщо щось не підійшло — колір, розмір, характеристики — не хвилюйтесь! Головне, щоб товар не був у використанні. Протягом 14 днів після покупки просто завітайте до найближчого магазину Froggy Place — допоможемо з поверненням."
        },
        {
            question: "Які товари повернути не можна?",
            answer: "Поверненню не підлягають товари з ушкодженням, неповною комплектацією або перелік виключення за законом."
        },
        {
            question: "Повернення без чека — це можливо?",
            answer: "Якщо чек не зберігся, його можна відновити в магазині або зверніться до нас онлайн і надішлемо чек як електронний вигляд."
        },
        {
            question: "Що робити, якщо товар не працює?",
            answer: "Якщо одразу після покупки виявили, що товар не працює або має дефект — напишіть у підтримку. Додайте фото від відео, де видно проблему, і ми допоможемо."
        },
        {
            question: "Якщо упаковка пошкоджена?",
            answer: "Не минуло 14 днів і товар не використовували? Зверніться в підтримку — покажемо, що робити."
        },
        {
            question: "Що робити з габаритною технікою?",
            answer: "Товари до 5 кг ви, що зручно транспортувати самостійно, можна повернути в будь-який магазин Froggy Place, якщо збережено комплектацію й немає слідів використання. Повернення великої техніки організовуємо ми."
        },
        {
            question: "Минуло більше 14 днів — чи можна повернути товар?",
            answer: "Таке повернення можливе, але розглядається індивідуально. Головне — щоб товар не мав слідів використання та був у повній комплектації. Напишіть нам у підтримку, додайте дату покупки та фото товару — підкажемо, що робити далі."
        }
    ];

    return (
        <div className="bg-[#f6f8fa] min-h-screen py-8 text-gray-800">
            <div className="w-full max-w-[1320px] mx-auto px-4 flex flex-col lg:flex-row gap-8">

                {/* САЙДБАР (Бокове меню) */}
                <aside className="w-full lg:w-[280px] shrink-0 hidden md:block">
                    <div className="bg-white rounded-3xl shadow-sm p-3 sticky top-[80px]">
                        {/* Зменшив gap та розмір тексту */}
                        <ul className="flex flex-col gap-0.5">
                            {sidebarLinks.map((link) => {
                                const isActive = link.path === "/returns" || location.pathname === link.path;
                                return (
                                    <li key={link.path}>
                                        <Link
                                            to={link.path}
                                            // Змінив py-3 на py-2, та text-[14px] на text-[13px]
                                            className={`block px-4 py-2 rounded-xl text-[13px] font-medium transition-colors ${isActive
                                                ? "bg-[#eafbef] text-[#2bb35a]"
                                                : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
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
                    <h1 className="text-[32px] font-bold text-gray-900 mb-6">Повернення товару</h1>

                    {/* Таби / Навігація по сторінці */}
                    <div className="flex items-center gap-6 mb-8 border-b border-gray-200 pb-3 overflow-x-auto whitespace-nowrap sticky top-0 bg-[#f6f8fa] z-10 pt-2">
                        <button
                            onClick={() => scrollToSection("conditions")}
                            className={`text-[15px] transition pb-3 -mb-[13px] ${activeTab === "conditions" ? "font-bold text-gray-900 border-b-2 border-gray-900" : "font-medium text-gray-500 hover:text-gray-900"}`}
                        >
                            Умови повернення
                        </button>
                        <button
                            onClick={() => scrollToSection("requirements")}
                            className={`text-[15px] transition pb-3 -mb-[13px] ${activeTab === "requirements" ? "font-bold text-gray-900 border-b-2 border-gray-900" : "font-medium text-gray-500 hover:text-gray-900"}`}
                        >
                            Що мати при собі
                        </button>
                        <button
                            onClick={() => scrollToSection("where")}
                            className={`text-[15px] transition pb-3 -mb-[13px] ${activeTab === "where" ? "font-bold text-gray-900 border-b-2 border-gray-900" : "font-medium text-gray-500 hover:text-gray-900"}`}
                        >
                            Куди звертатись
                        </button>
                        <button
                            onClick={() => scrollToSection("faq")}
                            className={`text-[15px] transition pb-3 -mb-[13px] ${activeTab === "faq" ? "font-bold text-gray-900 border-b-2 border-gray-900" : "font-medium text-gray-500 hover:text-gray-900"}`}
                        >
                            Поширені питання
                        </button>
                    </div>

                    {/* Інформаційні блоки */}
                    <div className="space-y-4 mb-12">

                        {/* Блок 1 - Умови повернення */}
                        <div id="conditions" className="bg-white rounded-3xl p-6 md:p-8 flex items-start gap-4 shadow-sm scroll-mt-24">
                            <div className="w-8 h-8 rounded-full border border-[#2bb35a] flex items-center justify-center shrink-0 mt-1">
                                <svg className="w-4 h-4 text-[#2bb35a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-[17px] font-bold text-gray-900 mb-3">Перш ніж повертати товар, переконайтеся, що:</h3>
                                <ul className="space-y-2.5 text-[15px] text-gray-600 list-disc pl-5 marker:text-gray-400">
                                    <li>Минуло не більше 14 днів з моменту покупки.</li>
                                    <li>Товар не був в експлуатації, незношений і без пошкоджень, зі збереженими бірками, пломбами й упаковкою.</li>
                                    <li>Ваш товар у блістерній упаковці, вона має бути непошкоджена.</li>
                                </ul>
                            </div>
                        </div>

                        {/* Блок 2 - Що мати при собі */}
                        <div id="requirements" className="bg-white rounded-3xl p-6 md:p-8 flex items-start gap-4 shadow-sm scroll-mt-24">
                            <div className="w-8 h-8 rounded-full border border-[#2bb35a] flex items-center justify-center shrink-0 mt-1">
                                <svg className="w-4 h-4 text-[#2bb35a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                </svg>
                            </div>
                            <div className="w-full">
                                <h3 className="text-[17px] font-bold text-gray-900 mb-3">Що потрібно мати з собою?</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5">
                                    <ul className="space-y-2.5 text-[15px] text-gray-600 list-disc pl-5 marker:text-gray-400">
                                        <li>Касовий чек або видаткову накладну</li>
                                        <li>Товар у певній комплектації</li>
                                        <li>Банківську картку (якщо розраховувалися нею)</li>
                                    </ul>
                                    <ul className="space-y-2.5 text-[15px] text-gray-600 list-disc pl-5 marker:text-gray-400">
                                        <li>Оригінальне пакування</li>
                                        <li>Документ, що посвідчує особу</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Блок 3 - Куди звертатись */}
                        <div id="where" className="bg-white rounded-3xl p-6 md:p-8 flex items-start gap-4 shadow-sm scroll-mt-24">
                            <div className="w-8 h-8 rounded-full border border-[#2bb35a] flex items-center justify-center shrink-0 mt-1">
                                <svg className="w-4 h-4 text-[#2bb35a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-[17px] font-bold text-gray-900 mb-3">Куди звертатись?</h3>
                                <ul className="space-y-2.5 text-[15px] text-gray-600 list-disc pl-5 marker:text-gray-400">
                                    <li>Зверніться до найближчого магазину Froggy Place (якщо товар до 5 кг — можна повернути самостійно).</li>
                                    <li>Великогабарит? Створіть у нашу службу і ми, як краще запакувати та доставити.</li>
                                    <li>Не можете принести самі? Оформіть заявку — ми заберемо.</li>
                                </ul>
                            </div>
                        </div>

                        {/* Блок 4 (Продовження "Куди звертатись") */}
                        <div className="bg-white rounded-3xl p-6 md:p-8 flex items-start gap-4 shadow-sm">
                            <div className="w-8 h-8 rounded-full border border-[#2bb35a] flex items-center justify-center shrink-0 mt-1">
                                <svg className="w-4 h-4 text-[#2bb35a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-[17px] font-bold text-gray-900 mb-1">Немає магазину в місті?</h3>
                                <p className="text-[15px] text-gray-600">Якщо товар відповідає умовам, зверніться в контакт-центр. Ми пояснимо, як надіслати товар через Нову Пошту.</p>
                            </div>
                        </div>
                    </div>

                    {/* Секція FAQ - Поширені питання */}
                    <div id="faq" className="scroll-mt-24">
                        <h2 className="text-[24px] font-bold text-gray-900 mb-6">Поширені питання</h2>
                        <div className="space-y-3 mb-10">
                            {faqData.map((faq, index) => {
                                const isOpen = openFaqIndex === index;

                                return (
                                    <div
                                        key={index}
                                        className={`bg-white rounded-2xl shadow-sm border border-transparent overflow-hidden transition-all duration-200 ${isOpen ? 'border-gray-100' : ''}`}
                                    >
                                        <button
                                            onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                                            className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none"
                                        >
                                            <div className="flex items-center gap-4">

                                                {/* Контурні SVG-іконки для різних питань замість емодзі */}
                                                <div className="w-5 h-5 flex items-center justify-center shrink-0 text-gray-400">
                                                    {index === 0 && (
                                                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                        </svg>
                                                    )}
                                                    {index === 1 && (
                                                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
                                                        </svg>
                                                    )}
                                                    {index === 2 && (
                                                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                        </svg>
                                                    )}
                                                    {index === 3 && (
                                                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                        </svg>
                                                    )}
                                                    {index === 4 && (
                                                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                                        </svg>
                                                    )}
                                                    {index === 5 && (
                                                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                                        </svg>
                                                    )}
                                                    {index === 6 && (
                                                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                        </svg>
                                                    )}
                                                </div>

                                                <span className="font-semibold text-[15px] text-gray-900">{faq.question}</span>
                                            </div>
                                            <svg
                                                className={`w-5 h-5 text-gray-400 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`}
                                                fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>

                                        <div
                                            className={`px-6 pb-6 pl-[52px] text-[14px] text-gray-600 leading-relaxed transition-all duration-300 ${isOpen ? "block opacity-100" : "hidden opacity-0"
                                                }`}
                                        >
                                            {faq.answer}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Нижній банер "напишіть нам" */}
                    <div className="bg-[#eafbef] rounded-2xl p-6 flex items-center gap-3">
                        <svg className="w-5 h-5 text-[#2bb35a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <p className="text-[15px] text-gray-700">
                            Якщо маєте інше питання — ми завжди поруч → <Link to="/contacts" className="text-[#2bb35a] font-bold hover:underline">напишіть нам.</Link>
                        </p>
                    </div>

                </main>
            </div>
        </div>
    );
}