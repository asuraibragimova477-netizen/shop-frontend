import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function GiftCertificatesPage() {
    const location = useLocation();
    const [openFaqIndex, setOpenFaqIndex] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaqIndex(openFaqIndex === index ? null : index);
    };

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

    // Дані для блоку FAQ
    const faqData = [
        {
            q: "Де можна придбати сертифікати?",
            a: "Придбати сертифікат можна на сайті Froggy Place або в будь-якому магазині мережі."
        },
        {
            q: "Як придбати сертифікат?",
            a: "Оберіть номінал сертифіката на сторінці «Подарункові сертифікати», оплатіть зручним способом і отримайте код сертифіката на email або в магазині — паперовий варіант."
        },
        {
            q: "Як оплатити сертифікат?",
            a: "Оплата доступна карткою онлайн, через Apple Pay/Google Pay, а також готівкою чи карткою в магазині."
        },
        {
            q: "Чи є якісь обмеження на кількість придбання сертифікатів?",
            a: "Обмежень на кількість придбаних сертифікатів немає — ви можете купити стільки, скільки потрібно."
        },
        {
            q: "Як подарувати чи передарувати сертифікат?",
            a: "Просто передайте код сертифіката отримувачу — електронною поштою, повідомленням або на роздрукованому бланку."
        },
        {
            q: "Як використовувати сертифікат?",
            a: "Під час оформлення замовлення на сайті введіть код сертифіката в блоці оплати — сума буде автоматично врахована."
        },
        {
            q: "Я втратив сертифікат, що робити?",
            a: "Зверніться до служби підтримки з чеком про купівлю — ми спробуємо допомогти відновити доступ до сертифіката."
        },
        {
            q: "Як дізнатися термін дії сертифіката?",
            a: "Термін дії вказаний на зворотному боці сертифіката або в листі, який ви отримали після покупки."
        },
        {
            q: "З яким видами доставки можна використовувати сертифікат?",
            a: "Сертифікат можна застосувати з більшістю способів доставки — деталі доступні під час оформлення замовлення."
        },
        {
            q: "Чи є обмеження на кількість використаних сертифікатів в одному замовленні?",
            a: "В одному замовленні можна застосувати до 30 сертифікатів на одне замовлення."
        },
        {
            q: "Чи можна оплатити декілька замовлень одним сертифікатом?",
            a: "Ні, кожен сертифікат застосовується лише до одного замовлення за раз."
        },
        {
            q: "Які товари можна оплачувати сертифікатом?",
            a: "Сертифікатом можна оплачувати товари продавця Froggy Place, за винятком окремих категорій — алкоголю, тютюнових виробів та деяких інших виключень за законом."
        },
        {
            q: "Що робити якщо вартість замовлення більше номіналу сертифіката?",
            a: "Різницю між вартістю замовлення та номіналом сертифіката потрібно доплатити будь-яким іншим зручним способом."
        },
        {
            q: "Вартість замовлення менше ніж номінал сертифіката, я можу отримати різницю коштами?",
            a: "Ні, різниця між номіналом сертифіката та вартістю замовлення коштами не повертається."
        },
        {
            q: "Чи можу я повернути сертифікат та отримати кошти?",
            a: "Повернення невикористаного сертифіката можливе протягом 14 днів з моменту покупки за наявності чека — зверніться до служби підтримки."
        }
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
                <main className="flex-1 bg-transparent min-w-0">
                    <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4">
                        Подарункові сертифікати
                    </h1>

                    {/* Hero */}
                    <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-6">
                        <h2 className="bg-green-100 border border-green-300 p-6 text-xl md:text-2xl font-extrabold text-gray-900 text-center mb-10">
                            Найкращий подарунок – сертифікат Froggy Place
                        </h2>

                        <div className="flex flex-col md:flex-row items-center gap-8">
                            <div className="shrink-0">
                                <div className="w-64 h-40 rounded-2xl bg-[#0a0a0a] shadow-xl p-5 flex items-center relative overflow-hidden -rotate-6">
                                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 256 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M-10 40c20-15 40 15 60 0s40-15 60 0 40 15 60 0 40-15 60 0" stroke="#42b44d" strokeOpacity="0.35" strokeWidth="2" fill="none" />
                                        <path d="M-10 90c20-15 40 15 60 0s40-15 60 0 40 15 60 0 40-15 60 0" stroke="#42b44d" strokeOpacity="0.25" strokeWidth="2" fill="none" />
                                        <path d="M-10 130c20-15 40 15 60 0s40-15 60 0 40 15 60 0 40-15 60 0" stroke="#42b44d" strokeOpacity="0.2" strokeWidth="2" fill="none" />
                                        <circle cx="230" cy="25" r="30" stroke="#42b44d" strokeOpacity="0.2" strokeWidth="2" fill="none" />
                                        <circle cx="20" cy="140" r="22" stroke="#42b44d" strokeOpacity="0.2" strokeWidth="2" fill="none" />
                                    </svg>
                                    <p className="text-white font-extrabold text-lg tracking-wide relative z-10 w-full text-center">
                                        FROGGY PLACE
                                    </p>
                                </div>
                            </div>
                            <div className="flex-1">
                                <p className="text-gray-700 text-[14px] leading-relaxed mb-3">
                                    Подарунковий сертифікат — це попередній платіж, який дає змогу купувати товари продавця Froggy Place на суму, еквівалентну його номіналу.
                                </p>
                                <p className="text-gray-700 text-[14px] leading-relaxed mb-6">
                                    Сертифікат не поширюється на товари інших продавців. Термін дії сертифіката вказаний в його зворотному боці.
                                </p>
                                <Link to="/catalog" className="block table mx-auto bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-7 py-3 rounded-full transition shadow-md text-sm text-center">
                                    Купити сертифікат
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Переваги */}
                    <div className="bg-yellow-100 border border-yellow-300 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10 p-5 rounded-2xl shadow-sm">
                        <h2 className="text-lg font-extrabold text-gray-900 text-center col-span-1 sm:col-span-2 md:col-span-4">
                            Переваги подарункового сертифіката
                        </h2>

                        <div className="flex items-start gap-2">
                            <svg className="w-5 h-5 text-[#42b44d] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                            <p className="text-gray-700 text-[13px] leading-relaxed">
                                <span className="font-semibold">Зручність використання:</span> для активації достатньо ввести код під час оформлення замовлення.
                            </p>
                        </div>
                        <div className="flex items-start gap-2">
                            <svg className="w-5 h-5 text-[#42b44d] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                            <p className="text-gray-700 text-[13px] leading-relaxed">
                                <span className="font-semibold">Універсальність:</span> отримувач самостійно обирає потрібний товар із широкого асортименту.
                            </p>
                        </div>
                        <div className="flex items-start gap-2">
                            <svg className="w-5 h-5 text-[#42b44d] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                            <p className="text-gray-700 text-[13px] leading-relaxed">
                                <span className="font-semibold">Розмаїття номіналів:</span> легко підібрати потрібну суму для будь-якого подарунка.
                            </p>
                        </div>
                        <div className="flex items-start gap-2">
                            <svg className="w-5 h-5 text-[#42b44d] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                            <p className="text-gray-700 text-[13px] leading-relaxed">
                                <span className="font-semibold">Великий вибір товарів:</span> сертифікат допоможе обрати з понад 75,000 найменувань.
                            </p>
                        </div>
                    </div>

                    {/* Як придбати / Як використовувати */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="bg-green-100 border border-green-300 rounded-2xl p-6 shadow-sm">
                            <h3 className="font-extrabold text-gray-900 text-[16px] mb-4">Як придбати?</h3>
                            <div className="flex flex-col gap-3">
                                <div className="flex items-start gap-2">
                                    <svg className="w-5 h-5 text-[#42b44d] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                    <p className="text-gray-700 text-[13.5px] leading-relaxed">
                                        Сертифікат можна оплатити будь-яким зручним способом.
                                    </p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <svg className="w-5 h-5 text-[#42b44d] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                    <p className="text-gray-700 text-[13.5px] leading-relaxed">
                                        Обов'язково зберігайте чек про купівлю сертифіката, щоб уникнути можливих спірних ситуацій.
                                    </p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <svg className="w-5 h-5 text-[#42b44d] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                    <p className="text-gray-700 text-[13.5px] leading-relaxed">
                                        У разі втрати сертифіката, в тому числі якщо вийшов термін, сертифікат не може бути відновлений і грошові кошти неможливо повернути через відсутність персональної особи, що володіла сертифікатом до втрати.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-green-100 border border-green-300 rounded-2xl p-6 shadow-sm">
                            <h3 className="font-extrabold text-gray-900 text-[16px] mb-4">Як використовувати?</h3>
                            <div className="flex flex-col gap-3">
                                <div className="flex items-start gap-2">
                                    <svg className="w-5 h-5 text-[#42b44d] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                    <p className="text-gray-700 text-[13.5px] leading-relaxed">
                                        Сертифікат можна використати онлайн або під час оформлення отримання, застосовується на одне замовлення.
                                    </p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <svg className="w-5 h-5 text-[#42b44d] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                    <p className="text-gray-700 text-[13.5px] leading-relaxed">
                                        Сертифікат діє лише на товари продавця Froggy Place і не поширюється на алкоголь, ювелірні прикраси та інші виключення.
                                    </p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <svg className="w-5 h-5 text-[#42b44d] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                    <p className="text-gray-700 text-[13.5px] leading-relaxed">
                                        Кожний сертифікат сплачується повністю за одне замовлення. Якщо вартість товару перевищує номінал, різницю потрібно доплатити, а залишок не повертається.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Corporate */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8 mb-10">
                        <div className="flex flex-col md:flex-row items-center gap-8">
                            <div className="flex-1">
                                <h3 className="text-xl font-extrabold text-gray-900 mb-4">Корпоративним клієнтам</h3>
                                <div className="flex flex-col gap-3 mb-6">
                                    <div className="flex items-start gap-2">
                                        <svg className="w-5 h-5 text-[#42b44d] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                        <p className="text-gray-700 text-[13.5px] leading-relaxed">
                                            Сертифікати підходять для подарунків працівникам і партнерам, наявні у великих містах України.
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <svg className="w-5 h-5 text-[#42b44d] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                        <p className="text-gray-700 text-[13.5px] leading-relaxed">
                                            Можуть бути використані для купівлі різних товарів з великого асортименту на сайті.
                                        </p>
                                    </div>
                                </div>
                                <Link to="/contacts" className="inline-block bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-7 py-3 rounded-full transition shadow-md text-sm">
                                    Замовити сертифікат для компанії
                                </Link>
                            </div>
                            <div className="shrink-0 relative w-56 h-40">
                                <img src="/img/boxes_frog.png" alt="Коробки Froggy" />
                            </div>
                        </div>
                    </div>

                    {/* FAQ Акордеон */}
                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-4">
                        Залишились питання по подарунковим сертифікатам?
                    </h2>

                    <div className="flex flex-col gap-3 mb-8">
                        {faqData.map((faq, index) => (
                            <div key={index} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                                <div
                                    className="flex items-center justify-between px-5 py-4 cursor-pointer select-none transition-colors hover:bg-gray-50"
                                    onClick={() => toggleFaq(index)}
                                >
                                    <p className="font-semibold text-gray-800 text-[13.5px]">
                                        {faq.q}
                                    </p>
                                    <svg
                                        className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-200 ${openFaqIndex === index ? "rotate-180" : ""}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>

                                {openFaqIndex === index && (
                                    <div className="px-5 pb-5 text-gray-600 text-[13px] leading-relaxed border-t border-gray-50 pt-3">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Contact CTA */}
                    <div className="text-center py-10 border-t border-gray-200 mt-8">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Все ще потрібна наша допомога?</h3>
                        <Link to="/contacts" className="inline-block bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-8 py-3 rounded-full transition shadow-md text-sm">
                            Зв'язатись з нами
                        </Link>
                    </div>

                </main>
            </div>
        </div>
    );
}