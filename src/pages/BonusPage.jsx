import React, { useState } from "react";
import { Link } from "react-router-dom";
import useAuthStore from "../stores/authStore";

const navItems = [
    { name: "Профіль і ім'я", path: "/profile", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />, isActive: false },
    { name: "Бонусний рахунок", path: "/bonus", icon: <><circle cx="12" cy="12" r="9" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" /></>, isActive: true },
    { name: "Замовлення", path: "/orders", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />, isActive: false },
    { name: "Листування", path: "/messages", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />, isActive: false },
    { name: "Пропозиції", path: "/offers", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />, isActive: false },
    { name: "Кошик", path: "/cart", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" />, isActive: false },
    { name: "Списки бажань", path: "/wishlist", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />, isActive: false },
    { name: "Порівняння", path: "/compare", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />, isActive: false },
    { name: "Сервіс", path: "/service", icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><circle cx="12" cy="12" r="3" /></>, isActive: false },
    { name: "Переглянуті товари", path: "/viewed", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />, isActive: false },
    { name: "Участь в акціях", path: "/promotions", icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M20.59 13.41L12 22l-8.59-8.59A2 2 0 013 12V6a3 3 0 013-3h6a2 2 0 011.41.59l7.18 7.18a2 2 0 010 2.83z" /><circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" stroke="none" /></>, isActive: false },
    { name: "Відгуки", path: "/reviews", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />, isActive: false },
    { name: "Розміри", path: "/sizes", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 6h16M4 10h16M4 14h16M4 18h7" />, isActive: false },
    { name: "Посилки", path: "/parcels", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />, isActive: false },
    { name: "Гаманець", path: "/wallet", icon: <><rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="1.8" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M2 10h20" /></>, isActive: false },
    { name: "Підписки", path: "/subscriptions", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />, isActive: false },
];

const FAQ_ITEMS = [
    {
        title: "Що таке Froggy coins?",
        content: "Froggy coins — це внутрішня бонусна валюта маркетплейсу Froggy Place. Ви накопичуєте їх за покупки товарів від продавця Froggy Place та можете використати для знижки до 99% при наступних замовленнях."
    },
    {
        title: "Як отримати бонусні Froggy coins за відгуки?",
        content: "Залиште відгук про придбаний товар — за кожен якісний відгук з фото або відео ви отримаєте додаткові Froggy coins на бонусний рахунок. Монети зараховуються протягом 5 робочих днів після публікації відгуку."
    },
    {
        title: "Коли мої Froggy coins стануть доступними?",
        content: "Froggy coins стають доступними після підтвердження отримання замовлення — зазвичай через 1–3 дні після доставки. Бонуси за відгуки нараховуються протягом 5 робочих днів."
    },
    {
        title: "Чому мені не нараховували Froggy coins?",
        content: "Coins нараховуються лише за товари продавця Froggy Place. Якщо товар придбано у іншого продавця або замовлення було скасовано — coins не нараховуються. Перевірте статус замовлення в особистому кабінеті."
    },
    {
        title: "Хочу повернути товар. Чи повернуть мені Froggy coins?",
        content: "При поверненні товару нараховані за нього Froggy coins будуть анульовані. Якщо ви використали coins при оплаті та повернули товар — coins повернуться на ваш рахунок протягом 3–5 робочих днів."
    }
];

export default function BonusAccount() {
    const { customer } = useAuthStore();
    const [openFaqIndex, setOpenFaqIndex] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaqIndex(openFaqIndex === index ? null : index);
    };

    return (
        <div className="bg-[#f5f5f5] min-h-screen text-sm text-gray-800 font-sans pb-12">
            <div className="max-w-[1320px] mx-auto px-4 py-4 flex gap-4 items-start">

                {/* ====== ЛІВИЙ САЙДБАР ====== */}
                <aside className="w-[230px] shrink-0 hidden lg:flex flex-col gap-2">
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#42b44d] rounded-full flex items-center justify-center text-white font-bold text-[15px] shrink-0">
                            {customer?.firstName ? customer.firstName.charAt(0).toUpperCase() : 'T'}
                        </div>
                        <div className="min-w-0">
                            <p className="text-[12px] font-semibold text-gray-800 truncate">
                                Привіт, {customer?.firstName || "ім'я"}
                            </p>
                            <p className="text-[11px] text-gray-400 truncate">
                                {customer?.email || "test124@gmail.com"}
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                        <nav className="flex flex-col">
                            {navItems.map((item, index) => (
                                <Link
                                    key={index}
                                    to={item.path || "#"}
                                    className={`flex items-center justify-between px-3.5 py-2.5 transition-colors ${index !== navItems.length - 1 ? "border-b border-gray-50" : ""
                                        } ${item.isActive ? "bg-[#eafbef] text-[#2bb35a] font-semibold" : "text-gray-600 hover:bg-[#f3f4f6] hover:text-[#42b44d]"}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <svg className={`w-4 h-4 ${item.isActive ? "text-[#2bb35a]" : "text-gray-500"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                                            {item.icon}
                                        </svg>
                                        <span className="text-[13px]">{item.name}</span>
                                    </div>
                                    <svg className="w-3 h-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            ))}
                        </nav>
                    </div>
                </aside>

                {/* ====== ОСНОВНИЙ КОНТЕНТ ====== */}
                <main className="flex-1 min-w-0 space-y-4">
                    <h1 className="text-[18px] font-bold text-gray-900">Бонусний рахунок</h1>

                    {/* Картки балансу */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {/* Froggy coins */}
                        <div className="bg-green-100 border-green-300 rounded-2xl border border-gray-100 shadow-sm p-5">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-[13px] font-semibold text-gray-700">Froggy coins</span>
                            </div>
                            <div className="flex items-baseline gap-2 leading-none">
                                <img src="/img/Vector.png" alt="" className="w-6 h-6 shrink-0 self-center" onError={(e) => { e.target.style.display = 'none'; }} />
                                <p className="text-[36px] font-extrabold text-gray-900">0</p>
                            </div>
                            <p className="text-[11px] text-[#42b44d] mt-1 font-medium">Доступні для списання</p>
                        </div>

                        {/* Бонуси */}
                        <div className="bg-green-100 border-green-300 rounded-2xl border border-gray-100 shadow-sm p-5">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-[13px] font-semibold text-gray-700">Бонуси</span>
                            </div>
                            <div className="flex items-baseline gap-2 leading-none">
                                <span className="text-2xl self-center">🎁</span>
                                <p className="text-[36px] font-extrabold text-gray-900">0</p>
                            </div>
                            <p className="text-[11px] text-[#42b44d] mt-1 font-medium">Доступні для списання</p>
                        </div>

                        {/* Умова */}
                        <div className="bg-white border-green-300 flex items-center gap-3 rounded-2xl border border-gray-100 shadow-sm p-5">
                            <img src="/img/Vector.png" alt="Icon" className="shrink-0" onError={(e) => { e.target.style.display = 'none'; }} />
                            <p className="text-[12px] text-gray-900 leading-relaxed m-0">
                                Бонуси можна використати лише для оплати товарів продавця Froggy place
                            </p>
                        </div>
                    </div>

                    {/* Блок як заробляти */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 bg-[#eafbef] rounded-full flex items-center justify-center shrink-0">
                                    <img src="/img/Vector.png" alt="" />
                                </div>
                                <div>
                                    <p className="text-[13px] text-gray-700 leading-relaxed">
                                        <span className="font-semibold">1.</span> Накопичуйте Froggy coins та використовуйте їх для отримання знижки до 99% на покупку товару.
                                    </p>
                                    <Link to="/about-coins" className="text-[12px] text-[#42b44d] hover:underline mt-1.5 flex items-center gap-1">
                                        Дивитись ще
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
                                    </Link>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center shrink-0">
                                    <span className="text-xl">💳</span>
                                </div>
                                <div>
                                    <p className="text-[13px] text-gray-700 leading-relaxed">
                                        <span className="font-semibold">2.</span> Купуйте товари з позначкою Froggy coins та автоматично отримуйте бонуси на рахунок.
                                    </p>
                                    <Link to="/catalog?filter=coins" className="text-[12px] text-[#42b44d] hover:underline mt-1.5 flex items-center gap-1">
                                        Товари за Froggy coin
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Інструкція використання */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
                            <h2 className="text-[14px] font-bold text-gray-900">Як використовувати бонусні гривні?</h2>
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                        <div className="px-5 py-4 bg-[#f9fafb]">
                            <ol className="text-[13px] text-gray-600 space-y-2 leading-relaxed list-decimal list-inside">
                                <li>Додайте товар продавця Froggy place до кошика і перейдіть до оформлення замовлення.</li>
                                <li>Введіть суму Froggy coins, яку ви хочете використати, у відповідне поле.</li>
                                <li>Доступні бонуси застосовуються у межах знижки, і сума до оплати буде перерахована.</li>
                            </ol>
                            <div className="mt-4 p-3 bg-white rounded-xl border border-gray-100 text-[12px] text-gray-500 leading-relaxed">
                                Накопичуйте Froggy coins за купівлю товарів Froggy place та використовуйте їх для отримання знижки до 99% на покупку товару в наступних замовленнях. Після активації coins Froggy coins замовлення буде складне не менше 3 грн.
                            </div>
                        </div>
                    </div>

                    {/* FAQ Аккордеон */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className="divide-y divide-gray-50">
                            {FAQ_ITEMS.map((item, index) => {
                                const isOpen = openFaqIndex === index;
                                return (
                                    <div key={index}>
                                        <button
                                            onClick={() => toggleFaq(index)}
                                            className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition text-left"
                                        >
                                            <span className="text-[13px] font-semibold text-gray-800">{item.title}</span>
                                            <svg className={`w-4 h-4 text-gray-400 shrink-0 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>
                                        <div className={`overflow-hidden transition-all duration-300 ease-in-out px-5 ${isOpen ? 'max-h-[300px] pb-4 opacity-100' : 'max-h-0 opacity-0'}`}>
                                            <p className="text-[13px] text-gray-500 leading-relaxed">{item.content}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                </main>
            </div>
        </div>
    );
}