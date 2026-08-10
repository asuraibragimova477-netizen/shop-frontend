import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function DeliveryHelpPage() {
    // Активне питання у сайдбарі
    const [activeFaqId, setActiveFaqId] = useState("courier");

    // Внутрішні стейти для табів і екранів всередині контенту
    const [methodTab, setMethodTab] = useState("froggy");
    const [sellerTab, setSellerTab] = useState("np");
    const [postomatTab, setPostomatTab] = useState("froggy");
    const [queueTab, setQueueTab] = useState("site");

    // Стейт для екранів черги («Стати в чергу» -> «Помилка»)
    const [queueScreen, setQueueScreen] = useState("normal"); // 'normal' | 'pickup' | 'error'

    // Відкриті акордеони (для розділу з документами та поштоматами)
    const [openAccordions, setOpenAccordions] = useState({});

    const toggleAccordion = (key) => {
        setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    // Обробка зміни питання з урахуванням хеша в URL
    useEffect(() => {
        const hash = window.location.hash.replace("#", "");
        if (hash) {
            setActiveFaqId(hash);
        }
    }, []);

    const handleSelectQuestion = (id) => {
        setActiveFaqId(id);
        setQueueScreen("normal");
        setMethodTab("froggy");
        setSellerTab("np");
        setPostomatTab("froggy");
        setQueueTab("site");
        window.location.hash = id;
        window.scrollTo({ top: 0, behavior: "instant" });
    };

    const faqList = [
        { id: "courier", question: "Як діє кур'єрська доставка?" },
        { id: "store-delivery", question: "Як діє доставка до магазинів Froggy Place?" },
        { id: "e-queue", question: "Як скористатися електронною чергою в магазині?" },
        { id: "order-timing", question: "Хочу зробити замовлення. Коли його зможуть доставити?" },
        { id: "seller-delivery", question: "Як діє доставка товарів продавця Froggy Place до відділень служб доставки?" },
        { id: "postomat", question: "Як отримати замовлення в поштоматах Froggy Place та Нова Пошта?" },
        { id: "meest-branch", question: "Які умови доставки до відділень Meest Пошта?" },
        { id: "documents", question: "Які документи потрібні для отримання замовлення?" },
    ];

    return (
        <div className="bg-[#f5f5f5] text-sm text-gray-800 min-h-screen flex flex-col antialiased selection:bg-purple-100 selection:text-purple-700">

            {/* ====== HEADER ====== */}
            <header className="bg-[#f6f2fe] h-[52px] border-b border-gray-200 px-4 flex items-center shadow-sm sticky top-0 z-50">
                <div className="w-full max-w-[1320px] mx-auto flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 shrink-0">
                        <button className="text-gray-600 hover:text-gray-900 transition p-1" aria-label="Меню">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        <Link to="/">
                            <img src="/img/Group 90.png" className="h-10" alt="Froggy Place" />
                        </Link>
                    </div>

                    <div className="flex flex-1 max-w-[750px] items-center gap-2">
                        <Link to="/catalog"
                            className="bg-white border border-[#8b5cf6] text-[#2b2b2b] text-xs font-semibold px-3 py-1.5 rounded-md flex items-center gap-1.5 hover:bg-purple-50 transition shadow-sm h-8 shrink-0">
                            <svg className="w-3.5 h-3.5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z" />
                            </svg>
                            Каталог
                        </Link>
                        <div className="relative flex-1 flex items-center bg-white border border-gray-300 rounded-full pl-3 pr-1 py-0.5 shadow-inner h-8 overflow-hidden focus-within:border-purple-400 transition">
                            <svg className="w-3.5 h-3.5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input type="text" placeholder="Пошук товарів..."
                                className="w-full bg-transparent text-xs text-gray-700 px-2 outline-none placeholder-gray-400" />
                            <button className="bg-[#42b44d] text-white text-[11px] font-medium px-5 h-6 rounded-full hover:bg-[#39a343] transition shrink-0 shadow-sm">
                                Знайти
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 text-gray-600 shrink-0">
                        <Link to="/wishlist" className="hover:text-[#42b44d] transition p-1">
                            <svg className="w-[19px] h-[19px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </Link>
                        <Link to="/profile" className="hover:text-[#42b44d] transition p-1">
                            <svg className="w-[19px] h-[19px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </Link>
                        <button className="hover:text-[#42b44d] transition p-1 relative">
                            <svg className="w-[19px] h-[19px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" />
                            </svg>
                        </button>
                        <Link to="/offers" className="hover:text-[#42b44d] transition p-1">
                            <svg className="w-[19px] h-[19px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </header>

            {/* ====== MAIN LAYOUT ====== */}
            <div className="max-w-[1320px] mx-auto px-4 py-4 flex gap-4 items-start flex-1 w-full">

                {/* Сайдбар із питаннями */}
                <aside className="w-[280px] bg-white rounded-2xl border border-gray-100 p-2 shadow-sm select-none shrink-0 hidden md:block">
                    <ul className="flex flex-col gap-1">
                        {faqList.map((item) => {
                            const isActive = item.id === activeFaqId && queueScreen === "normal";
                            return (
                                <li key={item.id}>
                                    <div
                                        onClick={() => handleSelectQuestion(item.id)}
                                        className={`rounded-xl px-3 py-2.5 text-[13px] leading-snug cursor-pointer transition ${isActive
                                                ? "bg-[#eafbef] text-[#2bb35a] font-semibold"
                                                : "text-gray-700 hover:bg-[#f9fafb]"
                                            }`}
                                    >
                                        {item.question}
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </aside>

                {/* Основний блок контенту */}
                <main className="flex-1 min-w-0 bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm">

                    {/* РОЗДІЛ 1: Кур'єрська доставка */}
                    {activeFaqId === "courier" && (
                        <div>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">Як діє кур'єрська доставка?</h1>
                            <div className="bg-red-100 border border-red-100 text-gray-700 text-[13px] leading-relaxed rounded-2xl p-4 mb-5">
                                Перевіряйте відсутність пошкоджень і комплектацію при отриманні замовлення в присутності працівника служби доставки. Froggy Place не гарантує вирішення спірних ситуацій, якщо товар не був перевірений при отриманні.
                            </div>

                            <div className="flex flex-wrap gap-2 mb-5">
                                {[
                                    { id: "froggy", label: "Кур'єр Froggy Place" },
                                    { id: "np", label: "Нова Пошта" },
                                    { id: "meest", label: "Meest Пошта" },
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setMethodTab(tab.id)}
                                        className={`border rounded-full px-4 py-2 text-[13px] font-semibold transition cursor-pointer ${methodTab === tab.id
                                                ? "bg-[#42b44d] text-white border-[#42b44d]"
                                                : "border-gray-200 text-gray-700 hover:border-[#42b44d] hover:text-[#42b44d]"
                                            }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            {methodTab === "froggy" && (
                                <div>
                                    <div className="border-t border-gray-100">
                                        {[
                                            "Послуга доступна лише в деяких містах і областях. Інформація вказана на сторінці товару або в блоці доставки при оформленні.",
                                            "Вартість доставки — від 99 до 699 грн залежно від населеного пункту, ваги та габаритів.",
                                            "Оплата готівкою або карткою при отриманні.",
                                            "Занос/підйом до дверей розраховується автоматично залежно від розміру, ваги, поверху та наявності ліфта."
                                        ].map((text, idx) => (
                                            <div key={idx} className="flex gap-3 py-4 border-b border-[#91d990] items-start">
                                                <svg className="w-5 h-5 text-[#42b44d] shrink-0 mt-0.5 p-[3px] rounded-full border border-[#42b44d]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                                <p className="text-gray-700 text-[14px] leading-relaxed">{text}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="bg-yellow-100 border border-yellow-200 text-gray-700 text-[13px] leading-relaxed rounded-2xl p-4 my-5">
                                        Переконайтеся, що у вказаний час отримувач зможе відповісти на дзвінок кур'єра. У разі відсутності зв'язку замовлення буде повернуто на склад.
                                    </div>
                                    <div className="border-t border-gray-100">
                                        {[
                                            "Алкогольні та тютюнові вироби не можна оплатити карткою при доставці.",
                                            "Товари від 100 кг — не піднімаються/не заносяться.",
                                            "Кур'єр не заносить товари в торговельні та розважальні центри, лікарні, гуртожитки, навчальні заклади, ринки, парки, станції метро, аеропорти, вокзали.",
                                            "В офісні будівлі — лише за наявності парковки та в супроводі отримувача."
                                        ].map((text, idx) => (
                                            <div key={idx} className="flex gap-3 py-4 border-b border-[#91d990] items-start">
                                                <svg className="w-5 h-5 text-red-500 shrink-0 mt-0.5 p-[3px] rounded-full border border-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                                <p className="text-gray-700 text-[14px] leading-relaxed">{text}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {methodTab === "np" && <p className="text-gray-700 py-4">Умови кур'єрської доставки від Нової Пошти...</p>}
                            {methodTab === "meest" && <p className="text-gray-700 py-4">Умови кур'єрської доставки від Meest Пошта...</p>}
                        </div>
                    )}

                    {/* РОЗДІЛ 2: Доставка до магазинів */}
                    {activeFaqId === "store-delivery" && (
                        <div>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">Як діє доставка до магазинів Froggy Place?</h1>
                            <div className="bg-red-100 border border-red-100 text-gray-700 text-[13px] leading-relaxed rounded-2xl p-4 mb-5">
                                Перевіряйте відсутність механічних пошкоджень і комплектацію при отриманні замовлення.
                            </div>
                            <h3 className="text-xl font-extrabold text-gray-900 mb-6 mt-8">Загальні умови</h3>
                            <div className="border-t border-gray-100">
                                {[
                                    "Термін резерву — 2 дні від планованої дати видачі. Дата вказується при підтвердженні замовлення.",
                                    "Оплата подарунковим сертифікатом доступна.",
                                    "Оплата в магазині карткою або готівкою.",
                                    "Безкоштовна доставка для покупок від 1000 грн.",
                                    "Можна відмовитися від частини замовлення — оплачуєте лише те, що забираєте. Вартість послуги доставки при цьому не повертається.",
                                    "У всіх магазинах є примірювальні."
                                ].map((text, idx) => (
                                    <div key={idx} className="flex gap-3 py-4 border-b border-[#91d990] items-start">
                                        <svg className="w-5 h-5 text-[#42b44d] shrink-0 mt-0.5 p-[3px] rounded-full border border-[#42b44d]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                        <p className="text-gray-700 text-[14px] leading-relaxed">{text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* РОЗДІЛ 3: Електронна черга */}
                    {activeFaqId === "e-queue" && (
                        <div>
                            {queueScreen === "normal" && (
                                <div>
                                    <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">Як скористатися електронною чергою в магазині?</h1>
                                    <div className="bg-green-100 border border-green-100 text-gray-700 text-[13px] leading-relaxed rounded-2xl p-4 mb-5">
                                        Щоб заощадити ваш час, ми додали можливість реєстрації в черзі онлайн. Замовлення почнуть готувати до видачі заздалегідь — скористайтесь цим, коли ви вже поруч із магазином (наприклад, на парковці).
                                    </div>
                                    <div className="flex flex-wrap gap-2 mb-5">
                                        <button onClick={() => setQueueTab("site")} className={`border rounded-full px-5 py-2 text-[13px] font-semibold cursor-pointer ${queueTab === "site" ? "bg-[#42b44d] text-white border-[#42b44d]" : "border-gray-200 text-gray-700"}`}>Сайт</button>
                                        <button onClick={() => setQueueTab("app")} className={`border rounded-full px-5 py-2 text-[13px] font-semibold cursor-pointer ${queueTab === "app" ? "bg-[#42b44d] text-white border-[#42b44d]" : "border-gray-200 text-gray-700"}`}>Застосунок</button>
                                    </div>
                                    {queueTab === "site" ? (
                                        <div className="border-t border-gray-100 pt-6">
                                            <p className="text-gray-700 text-[14px] leading-relaxed mb-6">Сайту знадобляться дані про ваше місцеперебування.</p>
                                            <div className="flex justify-center">
                                                <button onClick={() => setQueueScreen("pickup")} className="border border-[#8b5cf6] text-[#2b2b2b] font-semibold px-10 py-3 rounded-full hover:bg-purple-50 transition text-sm cursor-pointer">Стати в чергу</button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="border-t border-gray-100 pt-6">
                                            <h3 className="text-lg font-bold text-gray-900 mb-4">Отримати кілька замовлень за номером телефону</h3>
                                            {[
                                                "Увійдіть до розділу «Мої замовлення».",
                                                "Натисніть кнопку «Забрати замовлення за телефоном».",
                                                "Вкажіть номер телефону, що зазначений при оформленні замовлення.",
                                                "Отримайте номер електронної черги."
                                            ].map((text, idx) => (
                                                <div key={idx} className="step-row flex gap-3 py-4 border-b border-[#91d990] items-start">
                                                    <span className="w-[22px] h-[22px] rounded-full border border-[#42b44d] text-[#42b44d] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{idx + 1}</span>
                                                    <p className="text-gray-700 text-[14px] leading-relaxed">{text}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {queueScreen === "pickup" && (
                                <div>
                                    <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">Забрати замовлення</h1>
                                    <div className="bg-green-100 border border-green-100 text-gray-700 text-[13px] leading-relaxed rounded-2xl p-4 mb-8">
                                        Для того, щоб забрати замовлення, на наступному кроці необхідно дозволити браузеру отримання даних про місцезнаходження
                                    </div>
                                    <div className="flex justify-center">
                                        <button onClick={() => setQueueScreen("error")} className="bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-10 py-3 rounded-full transition shadow-md text-sm cursor-pointer">Забрати замовлення</button>
                                    </div>
                                </div>
                            )}

                            {queueScreen === "error" && (
                                <div>
                                    <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">Забрати замовлення</h1>
                                    <div className="bg-gray-50 border border-gray-100 rounded-2xl px-8 py-10 flex flex-col items-center text-center mb-8">
                                        <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-6">Упс! Реєстрація в черзі недоступна</h2>
                                        <div className="border-2 border-[#8b5cf6] rounded-xl overflow-hidden mb-4 bg-white w-44 h-44 flex items-center justify-center">
                                            <img src="/img/frog-oops.png" alt="Froggy" className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }} />
                                            <div className="hidden text-7xl items-center justify-center w-full h-full">🐸</div>
                                        </div>
                                        <p className="text-gray-500 text-[13px]">Звертайтеся безпосередньо до менеджера видачі товару в магазині</p>
                                    </div>
                                    <div className="flex justify-center">
                                        <button onClick={() => setQueueScreen("pickup")} className="bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-10 py-3 rounded-full transition shadow-md text-sm cursor-pointer">Перезавантажити</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* РОЗДІЛ 4: Коли зможуть доставити */}
                    {activeFaqId === "order-timing" && (
                        <div>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">Хочу зробити замовлення. Коли його зможуть доставити?</h1>
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Як дізнатися найближчий час доставки товару</h3>
                            <div className="border-t border-gray-100 mb-6">
                                {[
                                    "Відкрийте сторінку товару.",
                                    "Перейдіть до блоку «Доставка». На сайті він розміщений праворуч від зображення товару, під ціною та інформацією про продавця. У додатку — під описом товару.",
                                    "Виберіть ваше місто. Або вкажіть місто доставки в меню сайту.",
                                    "Перегляньте доступні способи доставки. Для товарів продавця Froggy Place вказується дата відправлення до поштових відділень та найближчий час отримання для кур'єрської доставки і самовивозу."
                                ].map((text, idx) => (
                                    <div key={idx} className="step-row flex gap-3 py-4 border-b border-[#91d990] items-start">
                                        <span className="w-[22px] h-[22px] rounded-full border border-[#42b44d] text-[#42b44d] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{idx + 1}</span>
                                        <p className="text-gray-700 text-[14px] leading-relaxed">{text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* РОЗДІЛ 5: Доставка товарів продавця */}
                    {activeFaqId === "seller-delivery" && (
                        <div>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">Як діє доставка товарів продавця Froggy Place до відділень служб доставки?</h1>
                            <div className="bg-red-100 border border-red-100 text-gray-700 text-[13px] leading-relaxed rounded-2xl p-4 mb-5">
                                Перевіряйте відсутність механічних пошкоджень і комплектацію при отриманні замовлення в присутності працівника служби доставки.
                            </div>
                            <div className="flex flex-wrap gap-2 mb-5">
                                {[
                                    { id: "np", label: "Нова Пошта" },
                                    { id: "ukr", label: "Укрпошта" },
                                    { id: "meest", label: "Meest Пошта" }
                                ].map((tab) => (
                                    <button key={tab.id} onClick={() => setSellerTab(tab.id)} className={`border rounded-full px-4 py-2 text-[13px] font-semibold cursor-pointer ${sellerTab === tab.id ? "bg-[#42b44d] text-white border-[#42b44d]" : "border-gray-200 text-gray-700"}`}>
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                            {sellerTab === "np" && (
                                <div className="border-t border-gray-100">
                                    {[
                                        "Термін доставки: 1–3 дні.",
                                        "Термін зберігання: 3 робочі дні.",
                                        "Доступна оплата платіжною карткою та електронним подарунковим сертифікатом.",
                                        "Коли замовлення надійде до відділення — ви отримаєте SMS-сповіщення."
                                    ].map((text, idx) => (
                                        <div key={idx} className="check-row flex gap-3 py-4 border-b border-[#91d990] items-start">
                                            <svg className="w-5 h-5 text-[#42b44d] shrink-0 mt-0.5 p-[3px] rounded-full border border-[#42b44d]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                            <p className="text-gray-700 text-[14px] leading-relaxed">{text}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {sellerTab === "ukr" && <p className="text-gray-700 py-4">Умови доставки Укрпоштою...</p>}
                            {sellerTab === "meest" && <p className="text-gray-700 py-4">Умови доставки Meest Поштою...</p>}
                        </div>
                    )}

                    {/* РОЗДІЛ 6: Поштомати */}
                    {activeFaqId === "postomat" && (
                        <div>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">Як отримати замовлення в поштоматах Froggy Place та Нова Пошта?</h1>
                            <div className="flex flex-wrap gap-2 mb-6">
                                <button onClick={() => setPostomatTab("froggy")} className={`border rounded-full px-4 py-2 text-[13px] font-semibold cursor-pointer ${postomatTab === "froggy" ? "bg-[#42b44d] text-white border-[#42b44d]" : "border-gray-200 text-gray-700"}`}>Поштомат Froggy Place</button>
                                <button onClick={() => setPostomatTab("np")} className={`border rounded-full px-4 py-2 text-[13px] font-semibold cursor-pointer ${postomatTab === "np" ? "bg-[#42b44d] text-white border-[#42b44d]" : "border-gray-200 text-gray-700"}`}>Поштомат "Нова пошта"</button>
                            </div>

                            {postomatTab === "froggy" ? (
                                <div>
                                    <div className="bg-green-100 border border-green-100 rounded-2xl p-6 mb-6 flex items-center justify-between gap-6 flex-wrap">
                                        <div className="flex-1 min-w-[220px]">
                                            <h3 className="text-lg font-bold mb-2">Заберіть замовлення у зручний час</h3>
                                            <p className="text-[13px] leading-relaxed">Замовлення вже в поштоматі — введіть пароль із SMS та заберіть посилку будь-коли упродовж 4 днів.</p>
                                        </div>
                                        <div className="w-32 h-24 flex items-center justify-center overflow-hidden shrink-0">
                                            <img src="/img/box.png" alt="Box" className="w-full h-full object-contain" />
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div>
                                    <div className="bg-red-400 border border-red-100 rounded-2xl p-6 mb-6 flex items-center justify-between gap-6 flex-wrap text-white">
                                        <div className="flex-1 min-w-[220px]">
                                            <h3 className="text-lg font-bold mb-2">Заберіть замовлення через застосунок Нової Пошти</h3>
                                            <p className="text-[13px] leading-relaxed">Замовлення вже в поштоматі — відкрийте комірку через застосунок Нової Пошти за допомогою Bluetooth.</p>
                                        </div>
                                        <div className="w-32 h-32 flex items-center justify-center overflow-hidden shrink-0">
                                            <img src="/img/new_email_box.png" alt="NP Box" className="w-full h-full object-contain" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Акордеон поширених запитань у поштоматах */}
                            <div className="mt-6">
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Поширені запитання</h3>
                                <div className="border-t border-gray-100">
                                    {[
                                        { key: "app-req", q: "Чи обов'язково завантажувати застосунок «Нова пошта»?", a: "Так, для отримання замовлення з поштомату Нової Пошти потрібен мобільний застосунок Нової Пошти." },
                                        { key: "storage", q: "Скільки часу зберігається замовлення в поштоматі «Нова пошта»?", a: "Термін зберігання — 3 дні з моменту надходження замовлення в поштомат." }
                                    ].map((item) => {
                                        const isOpen = openAccordions[item.key];
                                        return (
                                            <div key={item.key} className="border-b border-gray-200">
                                                <div onClick={() => toggleAccordion(item.key)} className="flex items-center justify-between py-4 cursor-pointer">
                                                    <p className="font-semibold text-gray-800 text-[13.5px]">{item.q}</p>
                                                    <svg className={`w-4 h-4 text-gray-500 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                                                </div>
                                                {isOpen && <div className="pb-4 text-gray-600 text-[13px] leading-relaxed">{item.a}</div>}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* РОЗДІЛ 7: Meest Пошта */}
                    {activeFaqId === "meest-branch" && (
                        <div>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">Які умови доставки до відділень Meest Пошта?</h1>
                            <div className="bg-red-100 border border-red-100 text-gray-700 text-[13px] leading-relaxed rounded-2xl p-4 mb-5">
                                Готівкова оплата та оплата терміналом у відділенні недоступна.
                            </div>
                            <div className="border-t border-gray-100">
                                {[
                                    "Термін доставки: 1–3 робочих дні.",
                                    "Термін зберігання: 5 робочих днів.",
                                    "Вартість доставки: від 55 грн."
                                ].map((text, idx) => (
                                    <div key={idx} className="check-row flex gap-3 py-4 border-b border-[#91d990] items-start">
                                        <svg className="w-5 h-5 text-[#42b44d] shrink-0 mt-0.5 p-[3px] rounded-full border border-[#42b44d]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                        <p className="text-gray-700 text-[14px] leading-relaxed">{text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* РОЗДІЛ 8: Документи */}
                    {activeFaqId === "documents" && (
                        <div>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">Які документи потрібні для отримання замовлення?</h1>
                            <div className="border-t border-gray-100">
                                {[
                                    { key: "d1", q: "Оплата готівкою на суму від 5 000 до 29 999 ₴", a: "Крім документа, що посвідчує особу, знадобиться ідентифікаційний код (РНОКПП)." },
                                    { key: "d2", q: "Оплата за реквізитами (рахунок-фактура)", a: "Для отримання достатньо номера замовлення та документа, що посвідчує особу." }
                                ].map((item) => {
                                    const isOpen = openAccordions[item.key];
                                    return (
                                        <div key={item.key} className="border-b border-gray-200">
                                            <div onClick={() => toggleAccordion(item.key)} className="flex items-center justify-between py-4 cursor-pointer">
                                                <p className="font-semibold text-gray-800 text-[13.5px]">{item.q}</p>
                                                <svg className={`w-4 h-4 text-gray-500 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                                            </div>
                                            {isOpen && <div className="pb-4 text-gray-600 text-[13px] leading-relaxed">{item.a}</div>}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Допомога у кінці */}
                    <div className="text-center py-8 border-t border-gray-100 mt-8">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Все ще потрібна наша допомога?</h3>
                        <Link to="/contacts" className="inline-block bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-8 py-3 rounded-full transition shadow-md text-sm">
                            Зв'язатись з нами
                        </Link>
                    </div>
                </main>
            </div>

            {/* ====== FOOTER ====== */}
            <footer className="bg-white border-t border-gray-100 mt-auto">
                <div className="max-w-[1320px] mx-auto px-4 py-8">
                    <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
                        <div className="col-span-2 md:col-span-1">
                            <img src="/img/Group 90.png" className="h-10" alt="Froggy Place" />
                            <p className="text-xs font-semibold text-gray-700 mt-5 mb-2">Ми в соціальних мережах</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 text-[13px] mb-3">Інформація про компанію</h4>
                            <ul className="space-y-2.5 text-[13px] text-gray-500">
                                <li><Link to="/about" className="hover:text-[#42b44d]">Про нас</Link></li>
                                <li><Link to="/terms" className="hover:text-[#42b44d]">Умови використання сайту</Link></li>
                                <li><Link to="/vacancies" className="hover:text-[#42b44d]">Вакансії</Link></li>
                                <li><Link to="/contacts" className="hover:text-[#42b44d]">Контакти</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-100 mt-8 pt-4 flex flex-col md:flex-row items-center justify-between gap-3">
                        <p className="text-xs text-gray-400 text-center">© 2026 FROGGYplace. Всі права захищені.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}