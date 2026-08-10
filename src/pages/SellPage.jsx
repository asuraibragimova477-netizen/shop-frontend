// src/pages/SellPage.jsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function SellPage() {
    const location = useLocation();

    // Стан для модального вікна та кроків
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [step, setStep] = useState(1);

    // Стан для форми (Крок 1)
    const [companyName, setCompanyName] = useState("");
    const [siteUrl, setSiteUrl] = useState("");
    const [noSite, setNoSite] = useState(false);

    // Стан для форми (Крок 2)
    const [fullName, setFullName] = useState("");
    const [position, setPosition] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("+380");

    // Стан для акордеону
    const [openAccordion, setOpenAccordion] = useState(null);

    const isStep1Valid = companyName.trim() !== "" && (siteUrl.trim() !== "" || noSite);
    const isStep2Valid = fullName.trim() !== "" && position.trim() !== "" && email.trim() !== "" && phone.trim() !== "";

    // Список посилань для бокового меню (сайдбару)
    const sidebarLinks = [
        { path: "/about", label: "Про нас" },
        { path: "/terms", label: "Умови використання сайту" },
        { path: "/vacancies", label: "Вакансії" },
        { path: "/contacts", label: "Контакти" },
        { path: "/faq", label: "Запитання та відповіді" },
        { path: "/delivery", label: "Доставка та оплата" },
        { path: "/credit", label: "Кредит та оплата частинами" },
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

    const accordionData = [
        {
            title: "Зручний особистий кабінет",
            content: "Керуйте товарами, замовленнями та статистикою продажів в одному зручному кабінеті — на комп'ютері та в мобільному застосунку."
        },
        {
            title: "Власні логістичні сервіси",
            content: "Froggy Place допомагає з доставкою товарів до покупця через власну мережу магазинів, поштоматів та партнерів-перевізників."
        },
        {
            title: "Фінансові послуги",
            content: "Швидкі виплати, прозора звітність та гнучкі умови розрахунків для продавців будь-якого масштабу."
        },
        {
            title: "Аналітика",
            content: "Детальна статистика продажів, поведінки покупців та ефективності товарів допоможе приймати обґрунтовані рішення."
        },
        {
            title: "Рекламні інструменти",
            content: "Просувайте товари через вбудовану рекламу на сайті, банери та інші промо-інструменти платформи."
        }
    ];

    const handleAccordionToggle = (index) => {
        setOpenAccordion(openAccordion === index ? null : index);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setStep(1), 300); // Скидання кроку після анімації закриття
    };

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
                <main className="flex-1 bg-transparent min-w-0">
                    <h1 className="text-[32px] font-bold text-gray-900 mb-8">Продавати на Froggy Place</h1>

                    {/* Hero Секція */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-10 mb-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div>
                                <h2 className="text-2xl md:text-[28px] font-extrabold text-gray-900 leading-snug mb-6">
                                    Продавати разом з<br />Froggy Place зручно
                                </h2>
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-7 py-3 rounded-full transition shadow-md text-sm"
                                >
                                    Заповнити заявку
                                </button>
                            </div>

                            <div className="relative flex items-center justify-center">
                                <div className="w-16 h-16 flex items-center justify-center shrink-0 mr-[-24px] z-10">
                                    <img src="/img/logo.png" alt="Froggy Logo" />
                                </div>
                                <div className="bg-green-50 rounded-2xl p-5 flex-1">
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="bg-white rounded-xl p-3 col-span-2">
                                            <p className="text-gray-400 text-[10px] mb-2">Продажі</p>
                                            <svg viewBox="0 0 220 70" className="w-full h-16">
                                                <polyline points="10,50 45,35 80,45 115,25 150,30 185,10" fill="none" stroke="#42b44d" strokeWidth="2.5" />
                                                <circle cx="10" cy="50" r="3" fill="#42b44d" />
                                                <circle cx="45" cy="35" r="3" fill="#42b44d" />
                                                <circle cx="80" cy="45" r="3" fill="#42b44d" />
                                                <circle cx="115" cy="25" r="3" fill="#42b44d" />
                                                <circle cx="150" cy="30" r="3" fill="#42b44d" />
                                                <circle cx="185" cy="10" r="3" fill="#42b44d" />
                                            </svg>
                                            <div className="flex justify-between text-[9px] text-gray-400 mt-1">
                                                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                                            </div>
                                        </div>
                                        <div className="bg-white rounded-xl p-3">
                                            <p className="text-gray-400 text-[10px] mb-1">Відвідувачі</p>
                                            <p className="text-gray-900 font-extrabold text-lg">56K</p>
                                        </div>
                                        <div className="bg-green-500 rounded-xl p-3">
                                            <p className="text-green-50 text-[10px] mb-1">Конверсія</p>
                                            <p className="text-white font-extrabold text-lg">+23 %</p>
                                        </div>
                                        <div className="bg-white rounded-xl p-3 col-span-2">
                                            <p className="text-gray-400 text-[10px] mb-1">Категорії</p>
                                            <div className="flex items-end justify-between">
                                                <div>
                                                    <p className="text-gray-400 text-[9px]">Total</p>
                                                    <p className="text-gray-900 font-extrabold text-base">231,723</p>
                                                    <p className="text-gray-400 text-[9px] mt-1">Опалено</p>
                                                    <p className="text-gray-900 font-extrabold text-base">12,235</p>
                                                </div>
                                                <div className="flex items-end gap-1">
                                                    <div className="w-7 h-6 bg-yellow-400 rounded flex items-end justify-center text-[9px] text-white pb-0.5">6%</div>
                                                    <div className="w-7 h-10 bg-orange-400 rounded flex items-end justify-center text-[9px] text-white pb-0.5">18%</div>
                                                    <div className="w-7 h-8 bg-blue-400 rounded flex items-end justify-center text-[9px] text-white pb-0.5">12%</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Статистика */}
                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 text-center mb-6">Ми кращі у своїй справі</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                            <p className="text-gray-900 font-extrabold text-2xl mb-1">3 млн +</p>
                            <p className="text-gray-500 text-[12.5px] mb-4">Користувачів щодня</p>
                            <div className="flex items-center gap-1">
                                <svg className="w-5 h-5 text-[#42b44d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <circle cx="12" cy="8" r="3.2" strokeWidth="1.6" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M5.5 20c0-3.6 3-6 6.5-6s6.5 2.4 6.5 6" />
                                </svg>
                                <div className="flex -space-x-2 ml-1">
                                    <div className="w-5 h-5 rounded-full bg-orange-300 border border-white"></div>
                                    <div className="w-5 h-5 rounded-full bg-pink-300 border border-white"></div>
                                    <div className="w-5 h-5 rounded-full bg-blue-300 border border-white"></div>
                                    <div className="w-5 h-5 rounded-full bg-green-300 border border-white"></div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                            <p className="text-gray-900 font-extrabold text-2xl mb-1">50 млн +</p>
                            <p className="text-gray-500 text-[12.5px] mb-4">Товарів у продажу</p>
                            <div className="flex items-center gap-2 text-gray-700">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <rect x="3" y="4" width="18" height="12" rx="1" strokeWidth="1.6" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M8 20h8M12 16v4" />
                                </svg>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M3 17l4-6 3 3 4-6 4 5" />
                                    <circle cx="6" cy="19" r="1.6" strokeWidth="1.4" />
                                    <circle cx="18" cy="19" r="1.6" strokeWidth="1.4" />
                                </svg>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="9" strokeWidth="1.6" />
                                </svg>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="9" strokeWidth="1.6" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" d="M4 12h16M12 4v16" />
                                </svg>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                            <p className="text-gray-900 font-extrabold text-2xl mb-1">50 к +</p>
                            <p className="text-gray-500 text-[12.5px] mb-4">Активних продавців</p>
                            <div className="flex -space-x-2">
                                <div className="w-6 h-6 rounded-full bg-orange-300 border border-white"></div>
                                <div className="w-6 h-6 rounded-full bg-pink-300 border border-white"></div>
                                <div className="w-6 h-6 rounded-full bg-blue-300 border border-white"></div>
                                <div className="w-6 h-6 rounded-full bg-green-300 border border-white"></div>
                                <div className="w-6 h-6 rounded-full bg-yellow-300 border border-white"></div>
                                <div className="w-6 h-6 rounded-full bg-purple-300 border border-white"></div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                            <p className="text-gray-900 font-extrabold text-2xl mb-1">100 к +</p>
                            <p className="text-gray-500 text-[12.5px] mb-4">Замовлень щодня</p>
                            <div className="flex items-center gap-2 text-gray-700">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" />
                                </svg>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M3 17l4-6 3 3 4-6 4 5m-4-5l3 3" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Що ми пропонуємо (Акордеон) */}
                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-4">Що ми пропонуємо</h2>
                    <div className="flex flex-col gap-3 mb-14">
                        {accordionData.map((item, index) => (
                            <div key={index} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                                <div
                                    className="flex items-center justify-between px-5 py-4 cursor-pointer select-none"
                                    onClick={() => handleAccordionToggle(index)}
                                >
                                    <p className="font-semibold text-gray-900 text-[14px]">{item.title}</p>
                                    <svg
                                        className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-200 ${openAccordion === index ? 'rotate-180' : ''}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                                {openAccordion === index && (
                                    <div className="px-5 pb-5 text-gray-600 text-[13px] leading-relaxed">
                                        {item.content}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Кроки */}
                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 text-center mb-8">
                        Декілька кроків до початку співпраці
                    </h2>
                    <div className="flex items-center justify-center gap-0 max-w-[520px] mx-auto mb-8">
                        <div className="w-11 h-11 rounded-full bg-[#42b44d] text-white flex items-center justify-center font-extrabold text-lg shrink-0 z-10">1</div>
                        <div className="flex-1 h-0.5 bg-[#42b44d]"></div>
                        <div className="w-11 h-11 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-extrabold text-lg shrink-0 z-10">2</div>
                        <div className="flex-1 h-0.5 bg-gray-200"></div>
                        <div className="w-11 h-11 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-extrabold text-lg shrink-0 z-10">3</div>
                        <div className="flex-1 h-0.5 bg-gray-200"></div>
                        <div className="w-11 h-11 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center font-extrabold text-lg shrink-0 z-10">4</div>
                    </div>
                    <div className="text-center mb-10">
                        <h3 className="font-extrabold text-gray-900 text-[17px] mb-3">Заповніть заявку</h3>
                        <p className="text-gray-600 text-[14px] leading-relaxed max-w-[480px] mx-auto mb-6">
                            Розкажіть про себе. Ми зв'яжемося з вами, щоби детальніше обговорити нашу співпрацю
                        </p>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-7 py-3 rounded-full transition shadow-md text-sm"
                        >
                            Заповнити заявку
                        </button>
                    </div>
                </main>
            </div>

            {/* Модальне вікно (Реєстрація) */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/40 z-[100] flex items-start md:items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-[#f5f5f5] rounded-2xl w-full max-w-[560px] overflow-hidden my-8 shadow-2xl">
                        <div className="bg-[#f6f2fe] px-6 py-5 flex items-center justify-between">
                            <h3 className="font-extrabold text-gray-900 text-lg">Реєстрація продавця</h3>
                            <button onClick={handleCloseModal} className="text-gray-500 hover:text-gray-800 transition p-1">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="p-6">
                            <div className="bg-white rounded-2xl shadow-sm p-6">

                                {/* Крок 1 */}
                                {step === 1 && (
                                    <div>
                                        <p className="font-bold text-gray-900 text-[15px] mb-3">Крок 1 з 2</p>
                                        <div className="flex gap-1 mb-6">
                                            <div className="flex-1 h-1 rounded-full bg-[#42b44d]"></div>
                                            <div className="flex-1 h-1 rounded-full bg-gray-200"></div>
                                        </div>

                                        <h4 className="font-bold text-gray-900 text-[15px] mb-4">Дані про магазин</h4>

                                        <label className="block text-gray-400 text-[12px] mb-1">Назва компанії*</label>
                                        <input
                                            type="text"
                                            value={companyName}
                                            onChange={(e) => setCompanyName(e.target.value)}
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] transition mb-4"
                                        />

                                        <label className="block text-gray-400 text-[12px] mb-1">Адреса сайту*</label>
                                        <input
                                            type="text"
                                            placeholder="https://"
                                            value={siteUrl}
                                            onChange={(e) => setSiteUrl(e.target.value)}
                                            disabled={noSite}
                                            className={`w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none placeholder-gray-400 transition mb-4 ${noSite ? 'opacity-50 bg-gray-50' : 'focus:border-[#42b44d]'}`}
                                        />

                                        <label className="flex items-center gap-2 mb-4 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={noSite}
                                                onChange={(e) => {
                                                    setNoSite(e.target.checked);
                                                    if (e.target.checked) setSiteUrl("");
                                                }}
                                                className="w-4 h-4 rounded border-gray-300 text-[#42b44d] focus:ring-[#42b44d]"
                                            />
                                            <span className="text-gray-700 text-[13px]">У мене немає сайту магазину</span>
                                        </label>

                                        <p className="text-gray-400 text-[11.5px] mb-6">* Поля обов'язкові до заповнення</p>

                                        <button
                                            disabled={!isStep1Valid}
                                            onClick={() => setStep(2)}
                                            className={`w-full font-semibold px-6 py-3 rounded-xl transition text-[14px] ${isStep1Valid ? 'bg-[#42b44d] hover:bg-[#39a343] text-white cursor-pointer' : 'bg-gray-300 text-white cursor-not-allowed'}`}
                                        >
                                            Продовжити
                                        </button>
                                    </div>
                                )}

                                {/* Крок 2 */}
                                {step === 2 && (
                                    <div>
                                        <p className="font-bold text-gray-900 text-[15px] mb-3">Крок 2 з 2</p>
                                        <div className="flex gap-1 mb-6">
                                            <div className="flex-1 h-1 rounded-full bg-gray-200"></div>
                                            <div className="flex-1 h-1 rounded-full bg-[#42b44d]"></div>
                                        </div>

                                        <h4 className="font-bold text-gray-900 text-[15px] mb-4">Контактна інформація</h4>

                                        <label className="block text-gray-400 text-[12px] mb-1">ПІБ*</label>
                                        <input
                                            type="text"
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] transition mb-4"
                                        />

                                        <label className="block text-gray-400 text-[12px] mb-1">Посада*</label>
                                        <input
                                            type="text"
                                            value={position}
                                            onChange={(e) => setPosition(e.target.value)}
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] transition mb-4"
                                        />

                                        <label className="block text-gray-400 text-[12px] mb-1">E-mail*</label>
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] transition mb-4"
                                        />

                                        <label className="block text-gray-400 text-[12px] mb-1">Номер телефону*</label>
                                        <input
                                            type="tel"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] transition mb-4"
                                        />

                                        <p className="text-gray-500 text-[11.5px] leading-relaxed mb-4">
                                            Заповнюючи анкету надаю згоду на обробку персональних даних відповідно до Положення про обробку і захист персональних даних Товариства з обмеженою відповідальністю FroggyPlace.UA
                                        </p>

                                        <p className="text-gray-400 text-[11.5px] mb-6">* Поля обов'язкові до заповнення</p>

                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => setStep(1)}
                                                className="flex-1 border border-[#42b44d] text-[#42b44d] font-semibold px-6 py-3 rounded-xl transition text-[14px] hover:bg-green-50"
                                            >
                                                Повернутись
                                            </button>
                                            <button
                                                disabled={!isStep2Valid}
                                                onClick={() => setStep(3)}
                                                className={`flex-1 font-semibold px-6 py-3 rounded-xl transition text-[14px] ${isStep2Valid ? 'bg-[#42b44d] hover:bg-[#39a343] text-white cursor-pointer' : 'bg-gray-300 text-white cursor-not-allowed'}`}
                                            >
                                                Продовжити
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Успішний статус (Крок 3) */}
                                {step === 3 && (
                                    <div className="text-center py-6">
                                        <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                                            <svg className="w-7 h-7 text-[#42b44d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <h4 className="font-extrabold text-gray-900 text-[17px] mb-2">Заявку надіслано!</h4>
                                        <p className="text-gray-600 text-[13.5px] leading-relaxed">
                                            Дякуємо! Наш менеджер зв'яжеться з вами найближчим часом.
                                        </p>
                                    </div>
                                )}

                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}