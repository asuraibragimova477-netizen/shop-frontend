import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function FroggyCardPage() {
    const navigate = useNavigate();
    const location = useLocation();

    // Стан для аккордеонів
    const [openAccordions, setOpenAccordions] = useState([]);

    // Стан модального вікна кошика
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Список товарів
    const cardProducts = [
        {
            id: 1,
            title: "Електрична швабра Philips OneUp серії 5000...",
            rating: "4.7",
            reviews: "(121)",
            price: "8 499 грн",
        },
        {
            id: 2,
            title: "УМБ Xiaomi 20000mAh 67W Tan (BHR8067GL)",
            rating: "4.8",
            reviews: "(64)",
            price: "1 595 грн",
        },
        {
            id: 3,
            title: "Кавомашина Krups Evidence Hot & Cold EA8...",
            rating: "4.6",
            reviews: "(37)",
            price: "25 499 грн",
        },
        {
            id: 4,
            title: "Мультипіч Philips Dvi XL HD9270/00...",
            rating: "4.9",
            reviews: "(4)",
            price: "3 999 грн",
        },
    ];

    // Перелік FAQ питань
    const faqData = [
        {
            id: "faq-1",
            question: "Що таке Картка Froggy Place?",
            answer:
                "Картка Froggy Place — це кредитна картка від Froggy Place та банків-партнерів, яка дає додаткові знижки, нарахування Froggy Coins за покупки будь-де та пільговий період без відсотків.",
        },
        {
            id: "faq-2",
            question: "Хто може отримати Картку Froggy Place?",
            answer:
                "Оформити картку може будь-який громадянин України віком від 18 років, який має застосунок Дія та пройшов ідентифікацію особи.",
        },
        {
            id: "faq-3",
            question: "Як оформити Картку Froggy Place?",
            answer:
                "Оформлення відбувається у застосунку Froggy Place: авторизуйтесь, підтвердіть особу через Дію та заповніть коротку анкету. Картка стає доступна одразу після схвалення.",
        },
        {
            id: "faq-4",
            question:
                "Чи можна оформити Картку Froggy Place без Дії? Що робити, якщо Дія не працює?",
            answer:
                "Якщо застосунок Дія тимчасово недоступний, зверніться до служби підтримки Froggy Place — ми підкажемо альтернативний спосіб підтвердження особи.",
        },
        {
            id: "faq-5",
            question: "Чи є у Картки Froggy Place кредитний ліміт?",
            answer:
                "Так, кредитний ліміт становить до 200 000 ₴ і визначається індивідуально банком-партнером на основі вашої кредитної історії та інших факторів.",
        },
        {
            id: "faq-6",
            question: "Скільки коштує відкриття та обслуговування картки?",
            answer:
                "Відкриття та обслуговування Картки Froggy Place безкоштовні за умови виконання мінімальної активності за картою, визначеної банком-партнером.",
        },
        {
            id: "faq-7",
            question: "Що таке пільговий період?",
            answer:
                "Пільговий період — це час до 62 днів, протягом якого ви можете користуватися кредитними коштами без нарахування відсотків, якщо повністю погасите заборгованість вчасно.",
        },
        {
            id: "faq-8",
            question: "Які операції входять у пільговий період?",
            answer:
                "До пільгового періоду входять безготівкові покупки товарів та послуг. Зняття готівки та деякі інші операції можуть не входити до пільгового періоду — детальні умови вказані в договорі банку-партнера.",
        },
        {
            id: "faq-9",
            question: "Чи можна поповнити Картку Froggy Place без комісії?",
            answer:
                "Так, поповнення картки через застосунок банку-партнера, інтернет-банкінг або переказ з іншої картки зазвичай здійснюється без комісії.",
        },
        {
            id: "faq-10",
            question:
                "Чи працює Картка Froggy Place за межами маркетплейсу Froggy Place?",
            answer:
                "Так, це повноцінна платіжна картка, якою можна розраховуватися в будь-яких магазинах та онлайн-сервісах, де приймають картки цієї платіжної системи.",
        },
    ];

    // Список посилань для сайдбару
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

    // Перемикання стану аккордеона
    const toggleAccordion = (id) => {
        setOpenAccordions((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    return (
        <div className="bg-[#f5f5f5] min-h-screen flex flex-col font-sans text-sm text-gray-800">
            <div className="max-w-[1320px] mx-auto px-4 py-4 flex gap-4 items-start flex-1 w-full">
                {/* Сайдбар */}
                <aside className="w-[280px] bg-white rounded-2xl border border-gray-100 p-4 shadow-sm select-none shrink-0 hidden lg:block sticky top-[80px]">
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
                </aside>

                {/* Контент */}
                <main className="flex-1 min-w-0 bg-transparent">
                    <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">
                        Картка Froggy Place
                    </h1>

                    {/* Баннер */}
                    <div className="relative rounded-2xl overflow-hidden px-8 py-10 mb-6 shadow-sm min-h-[320px] md:min-h-[360px] bg-[#1e3a29]">
                        <img
                            src="/img/Group 97.png"
                            alt="Картка Froggy Place"
                            className="absolute inset-0 w-full h-full object-cover object-right-top pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-white/10"></div>
                        <div className="relative z-10 max-w-[420px]">
                            <h2 className="text-white text-2xl md:text-[26px] font-extrabold leading-snug mt-4 mb-4">
                                Розраховуйтеся за покупки Карткою Froggy Place
                            </h2>
                            <p className="text-white text-[14px] mb-6">
                                Безконтактно • онлайн • за кілька хвилин
                            </p>
                            <button
                                type="button"
                                className="inline-block bg-[#42b44d] hover:bg-[#39963a] text-white font-semibold px-16 py-3 rounded-full transition shadow-md text-sm mt-10"
                            >
                                Отримати картку
                            </button>
                        </div>
                    </div>

                    {/* Блок переваг */}
                    <div className="flex flex-col md:flex-row gap-4 md:gap-6 mb-10 text-[13px] text-gray-700 w-full max-w-4xl mx-auto">
                        <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-3 md:p-4 w-full shadow-sm">
                            <svg
                                className="w-5 h-5 text-[#42b44d] shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                            <p>
                                <span className="font-semibold">Додаткова знижка</span> навіть на
                                те, що вже на знижці на Froggy Place
                            </p>
                        </div>

                        <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-3 md:p-4 w-full shadow-sm">
                            <svg
                                className="w-5 h-5 text-[#42b44d] shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                            <p>
                                <span className="font-semibold">Froggy Coins</span> за покупки
                                будь-де
                            </p>
                        </div>

                        <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-3 md:p-4 w-full shadow-sm">
                            <svg
                                className="w-5 h-5 text-[#42b44d] shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                            <p>
                                <span className="font-semibold">Кредитний ліміт</span> до 200 000
                                ₴
                            </p>
                        </div>
                    </div>

                    {/* Секція товарів */}
                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-4">
                        До 10% додаткових знижок для власників картки
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                        {cardProducts.map((p) => (
                            <div
                                key={p.id}
                                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 relative flex flex-col justify-between"
                            >
                                <button
                                    type="button"
                                    className="absolute top-3 right-3 text-gray-300 hover:text-red-400 transition"
                                    aria-label="В обране"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="1.8"
                                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                        />
                                    </svg>
                                </button>
                                <div>
                                    <div className="w-full h-24 rounded-xl bg-gray-50 flex items-center justify-center mb-3">
                                        <svg
                                            className="w-10 h-10 text-gray-300"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="1.5"
                                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M4 8h16M4 4h16v16H4V4z"
                                            />
                                        </svg>
                                    </div>
                                    <p className="text-gray-800 text-[12px] leading-snug mb-1.5 line-clamp-2">
                                        {p.title}
                                    </p>
                                    <div className="flex items-center gap-1 text-[11px] text-gray-500 mb-2">
                                        <svg
                                            className="w-3.5 h-3.5 text-yellow-400"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 00-.363 1.118l1.287 3.957c.3.922-.755 1.688-1.539 1.118l-3.367-2.446a1 1 0 00-1.176 0l-3.367 2.446c-.783.57-1.838-.196-1.539-1.118l1.287-3.957a1 1 0 00-.363-1.118L2.063 9.385c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.958z" />
                                        </svg>
                                        <span>{p.rating}</span>
                                        <span>{p.reviews}</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between mt-2">
                                    <p className="text-gray-900 font-bold text-[14px]">
                                        {p.price}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setIsCartOpen(true)}
                                        className="w-7 h-7 rounded-full bg-green-50 text-[#42b44d] flex items-center justify-center hover:bg-[#42b44d] hover:text-white transition"
                                    >
                                        <svg
                                            className="w-3.5 h-3.5"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Link
                        to="/catalog"
                        className="inline-block bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-6 py-2.5 rounded-full transition shadow-md text-[13px] mb-10"
                    >
                        Переглянути всі товари зі знижкою
                    </Link>

                    {/* Кроки оформлення */}
                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-4 mt-4">
                        Як оформити Картку Froggy Place за кілька кроків
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start mb-6 relative">
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center relative">
                            <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                                <img src="/img/logo.png" alt="Logo" className="w-8 h-8 object-contain" />
                            </div>
                            <h3 className="font-bold text-gray-900 text-[15px] mb-2">
                                1. Авторизуйтесь
                            </h3>
                            <p className="text-gray-600 text-[13px] leading-relaxed">
                                Завантажте застосунок Froggy Place та увійдіть у свій обліковий
                                запис
                            </p>
                            <svg
                                className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-green-500 z-10"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center relative">
                            <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-4">
                                <img src="/img/dia.png" alt="Diia" className="w-8 h-8 object-contain" />
                            </div>
                            <h3 className="font-bold text-gray-900 text-[15px] mb-2">
                                2. Розкажіть про себе
                            </h3>
                            <p className="text-gray-600 text-[13px] leading-relaxed">
                                Швидко поділіться документами через Дію та заповніть коротку
                                анкету
                            </p>
                            <svg
                                className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-green-500 z-10"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
                            <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                                <img src="/img/card.png" alt="Card" className="w-8 h-8 object-contain" />
                            </div>
                            <h3 className="font-bold text-gray-900 text-[15px] mb-2">
                                3. Картка готова
                            </h3>
                            <p className="text-gray-600 text-[13px] leading-relaxed">
                                Після отримання картки створіть пін-код для входу у застосунку і
                                йдіть до покупок
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="inline-block bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-6 py-2.5 rounded-full transition shadow-md text-[13px] mb-10"
                    >
                        Оформити картку в застосунку
                    </button>

                    {/* Пільговий період */}
                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-1 mt-4">
                        Купуйте в цьому місяці, платіть наступного
                    </h2>
                    <p className="text-gray-500 text-[13px] mb-4">
                        Пільговий період до 62 днів
                    </p>

                    <div className="mb-10">
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            <button
                                type="button"
                                onClick={() => toggleAccordion("terms")}
                                className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-gray-900 text-[14px]"
                            >
                                <span>Умови Картки Froggy Place</span>
                                <svg
                                    className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-200 ${openAccordions.includes("terms") ? "rotate-180" : ""
                                        }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M19 9l-7 7-7-7"
                                    />
                                </svg>
                            </button>
                            {openAccordions.includes("terms") && (
                                <div className="px-5 pb-5 text-gray-600 text-[13.5px] leading-relaxed border-t border-gray-50 pt-3">
                                    Пільговий період діє до 62 днів з моменту здійснення покупки.
                                    Якщо ви повністю погасите заборгованість до завершення
                                    пільгового періоду — відсотки за користування коштами не
                                    нараховуються. Кредитний ліміт та відсоткова ставка
                                    визначаються індивідуально під час оформлення картки та
                                    залежать від банку-емітента.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* FAQ */}
                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-4">
                        Найпопулярніші питання
                    </h2>

                    <div className="flex flex-col gap-3">
                        {faqData.map((faq) => {
                            const isOpen = openAccordions.includes(faq.id);
                            return (
                                <div
                                    key={faq.id}
                                    className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                                >
                                    <button
                                        type="button"
                                        onClick={() => toggleAccordion(faq.id)}
                                        className="w-full flex items-center justify-between px-5 py-4 text-left"
                                    >
                                        <span className="font-semibold text-gray-800 text-[13.5px]">
                                            {faq.question}
                                        </span>
                                        <svg
                                            className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                                                }`}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M19 9l-7 7-7-7"
                                            />
                                        </svg>
                                    </button>
                                    {isOpen && (
                                        <div className="px-5 pb-5 text-gray-600 text-[13px] leading-relaxed border-t border-gray-50 pt-3">
                                            {faq.answer}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Блок підтримки */}
                    <div className="text-center py-10 border-t border-gray-100 mt-10">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">
                            Все ще потрібна наша допомога?
                        </h3>
                        <Link
                            to="/contacts"
                            className="inline-block bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-8 py-3 rounded-full transition shadow-md text-sm"
                        >
                            Зв'язатись з нами
                        </Link>
                    </div>
                </main>
            </div>

            {/* Модалка кошика */}
            {isCartOpen && (
                <div
                    onClick={() => setIsCartOpen(false)}
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center transition-all duration-300"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-[#f0edf7] w-full max-w-[720px] rounded-2xl shadow-2xl overflow-hidden mx-4 transform transition-all duration-300"
                    >
                        <div className="bg-[#f5efff] h-[48px] px-6 flex items-center justify-between border-b border-purple-100 select-none">
                            <span className="text-[#1a1a1a] font-bold text-base">Кошик</span>
                            <button
                                type="button"
                                onClick={() => setIsCartOpen(false)}
                                className="text-gray-400 hover:text-gray-700 transition text-lg p-1"
                            >
                                ✕
                            </button>
                        </div>
                        <div className="p-8 flex flex-col items-center text-center">
                            <h2 className="text-[#1a1a1a] font-extrabold text-xl sm:text-2xl tracking-wide mb-6 select-none">
                                Упсс... Твій кошик порожній!
                            </h2>
                            <div className="w-36 h-36 relative mb-6 select-none flex items-center justify-center">
                                <img
                                    src="/img/cart_frog.png"
                                    alt="Empty Cart"
                                    className="w-64 h-40 object-contain"
                                />
                            </div>
                            <div className="text-gray-800 text-xs sm:text-sm font-medium max-w-[520px] space-y-1 mb-8 leading-relaxed select-none">
                                <p>Наша Жабка обшукала все латаття, але нічого тут не знайшла.</p>
                                <p className="text-gray-700">
                                    Твоє ідеальне замовлення чекає в каталозі.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsCartOpen(false);
                                    navigate("/catalog");
                                }}
                                className="bg-[#42b44d] text-white font-semibold text-sm px-10 py-2.5 rounded-lg hover:bg-[#39a343] transition shadow-md active:scale-95 duration-150"
                            >
                                Каталог товарів
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}