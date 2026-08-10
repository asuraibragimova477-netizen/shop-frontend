// src/pages/FranchisingPage.jsx
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function FranchisingPage() {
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

    // Стани для полів форми, які потребують обов'язкового заповнення
    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        email: "",
        city: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Перевірка чи заповнені обов'язкові поля
    const isFormValid =
        formData.fullName.trim() !== "" &&
        formData.phone.trim() !== "" &&
        formData.email.trim() !== "" &&
        formData.city.trim() !== "";

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isFormValid) {
            // Дія при успішній відправці форми
            console.log("Форму франчайзингу відправлено", formData);
        }
    };

    return (
        <div className="bg-[#f6f8fa] min-h-screen py-8 text-sm text-gray-800">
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
                    <h1 className="text-[28px] md:text-[32px] font-extrabold text-gray-900 mb-6">
                        Франчайзинг
                    </h1>

                    {/* Hero */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-10 mb-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div>
                                <h2 className="text-2xl md:text-[28px] font-extrabold text-gray-900 mb-4">
                                    Франшиза як треба
                                </h2>
                                <p className="text-gray-800 text-lg font-semibold leading-snug mb-6">
                                    Відкрийте свій магазин Froggy Place за 200 000 грн
                                </p>
                                <a
                                    href="#franchisingForm"
                                    className="inline-block border border-[#42b44d] text-[#2b2b2b] font-semibold px-7 py-3 rounded-full hover:bg-green-50 transition text-sm"
                                >
                                    Дізнатись більше
                                </a>
                            </div>
                            <div className="flex justify-center">
                                <img src="/img/shop.png" alt="Магазин Froggy Place" className="max-w-full h-auto" />
                            </div>
                        </div>
                    </div>

                    {/* Froggy Place today */}
                    <div className="text-center mb-8">
                        <img src="/img/logo.png" alt="Froggy Place" className="w-24 h-24 mx-auto mb-4 rounded-full" />
                        <h2 className="text-xl md:text-2xl font-extrabold text-gray-900">Froggy Place сьогодні</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                        <div className="text-center">
                            <svg className="w-10 h-10 text-[#42b44d] mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <rect x="3" y="4" width="18" height="12" rx="1" strokeWidth="1.6" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M8 20h8M12 16v4" />
                            </svg>
                            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-6">
                                <p className="text-gray-900 font-extrabold text-2xl mb-1">10 млн</p>
                                <p className="text-gray-500 text-[13px]">доступних до покупки товарів</p>
                            </div>
                        </div>
                        <div className="text-center">
                            <svg className="w-10 h-10 text-[#42b44d] mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-6">
                                <p className="text-gray-900 font-extrabold text-2xl mb-1">81%</p>
                                <p className="text-gray-500 text-[13px]">наших покупців повертаються</p>
                            </div>
                        </div>
                        <div className="text-center">
                            <svg className="w-10 h-10 text-[#42b44d] mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-6">
                                <p className="text-gray-900 font-extrabold text-2xl mb-1">2,5 млн</p>
                                <p className="text-gray-500 text-[13px]">відвідувачів на день</p>
                            </div>
                        </div>
                    </div>

                    {/* Market stat */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-10 text-center mb-10">
                        <h2 className="text-2xl md:text-3xl font-extrabold text-[#42b44d] mb-3">270 000 000 000 грн.</h2>
                        <p className="text-gray-700 text-[14px] mb-6">
                            об'єм українського ринку продажу товарів та послуг в онлайні
                        </p>
                        <img src="/img/75%.png" alt="75%" className="max-w-[260px] mx-auto mb-6" />
                        <p className="text-gray-700 text-[14px] max-w-[520px] mx-auto">
                            всіх онлайн-покупок у світі до 2026 року будуть відбуватись на маркетплейсах
                        </p>
                    </div>

                    {/* How the franchise works */}
                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 text-center mb-8">
                        Як працює франшиза
                    </h2>

                    <div className="max-w-[760px] mx-auto mb-10">
                        <div className="flex gap-5">
                            <div className="flex flex-col items-center">
                                <div className="w-11 h-11 rounded-full bg-[#42b44d] text-white flex items-center justify-center font-extrabold text-lg shrink-0">
                                    1
                                </div>
                                <div className="flex-1 w-0.5 bg-[#42b44d] my-1"></div>
                            </div>
                            <div className="flex items-center justify-between flex-1 pb-10">
                                <p className="text-gray-900 text-[15px] font-semibold leading-relaxed max-w-[380px]">
                                    Клієнт оформлює замовлення на <span className="font-extrabold">Froggy Place</span>
                                </p>
                                <img src="/img/Rectangle 4170.png" alt="" className="w-20 h-20 object-contain shrink-0 ml-4" />
                            </div>
                        </div>
                        <div className="flex gap-5">
                            <div className="flex flex-col items-center">
                                <div className="w-11 h-11 rounded-full bg-[#42b44d] text-white flex items-center justify-center font-extrabold text-lg shrink-0">
                                    2
                                </div>
                                <div className="flex-1 w-0.5 bg-[#42b44d] my-1"></div>
                            </div>
                            <div className="flex items-center justify-between flex-1 pb-10">
                                <p className="text-gray-900 text-[15px] font-semibold leading-relaxed max-w-[380px]">
                                    <span className="font-extrabold">Froggy Place</span> опрацьовує замовлення та підтверджує його
                                </p>
                                <img src="/img/Rectangle 4170-2.png" alt="" className="w-20 h-20 object-contain shrink-0 ml-4" />
                            </div>
                        </div>
                        <div className="flex gap-5">
                            <div className="flex flex-col items-center">
                                <div className="w-11 h-11 rounded-full bg-[#42b44d] text-white flex items-center justify-center font-extrabold text-lg shrink-0">
                                    3
                                </div>
                                <div className="flex-1 w-0.5 bg-[#42b44d] my-1"></div>
                            </div>
                            <div className="flex items-center justify-between flex-1 pb-10">
                                <p className="text-gray-900 text-[15px] font-semibold leading-relaxed max-w-[380px]">
                                    На складі <span className="font-extrabold">Froggy Place</span> формують замовлення та відправляють в ваш магазин
                                </p>
                                <img src="/img/Rectangle 4170-3.png" alt="" className="w-20 h-20 object-contain shrink-0 ml-4" />
                            </div>
                        </div>
                        <div className="flex gap-5">
                            <div className="flex flex-col items-center">
                                <div className="w-11 h-11 rounded-full bg-[#42b44d] text-white flex items-center justify-center font-extrabold text-lg shrink-0">
                                    4
                                </div>
                                <div className="flex-1 w-0.5 bg-[#42b44d] my-1"></div>
                            </div>
                            <div className="flex items-center justify-between flex-1 pb-10">
                                <p className="text-gray-900 text-[15px] font-semibold leading-relaxed max-w-[380px]">
                                    Ви приймаєте замовлення та переміщуєте його на склад
                                </p>
                                <img src="/img/Rectangle 4170-4.png" alt="" className="w-20 h-20 object-contain shrink-0 ml-4" />
                            </div>
                        </div>
                        <div className="flex gap-5">
                            <div className="flex flex-col items-center">
                                <div className="w-11 h-11 rounded-full bg-[#42b44d] text-white flex items-center justify-center font-extrabold text-lg shrink-0">
                                    5
                                </div>
                            </div>
                            <div className="flex items-center justify-between flex-1">
                                <p className="text-gray-900 text-[15px] font-semibold leading-relaxed max-w-[380px]">
                                    Ви видаєте замовлення клієнту та отримуєте винагороду від <span className="font-extrabold">Froggy Place</span>
                                </p>
                                <img src="/img/Rectangle 4170-5.png" alt="" className="w-20 h-20 object-contain shrink-0 ml-4" />
                            </div>
                        </div>
                    </div>

                    {/* Conditions */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-10 mb-10">
                        <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 text-center mb-6">
                            Умови франшизи
                        </h2>

                        <h3 className="text-lg font-extrabold text-gray-900 mb-3">Фінанси</h3>
                        <ul className="text-gray-700 text-[14px] leading-relaxed list-disc list-inside space-y-1 mb-6 marker:text-[#2bb35a]">
                            <li>Вкладення — від 200 000 грн.</li>
                            <li>Гарантований дохід – перші 12 місяців співпраці</li>
                            <li>Прибуток — від 20 000 грн. на місяць</li>
                            <li>Термін окупності — від 10 місяців</li>
                        </ul>

                        <h3 className="text-lg font-extrabold text-gray-900 mb-3">Партнери</h3>
                        <p className="text-gray-700 text-[14px] leading-relaxed mb-6">
                            Ми шукаємо партнерів, які вже мають управлінський досвід та будуть вести цей бізнес як основний та мають приміщення у власності або в оренді.
                        </p>

                        <h3 className="text-lg font-extrabold text-gray-900 mb-3">Міста</h3>
                        <p className="text-gray-700 text-[14px] leading-relaxed">
                            Наразі ми шукаємо партнерів по всій Україні.
                        </p>
                    </div>

                    {/* Application form */}
                    <div id="franchisingForm" className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-10 scroll-mt-24">
                        <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 text-center mb-3">
                            Твій успішний стрибок у бізнес разом з Froggy Place!
                        </h2>
                        <p className="text-gray-700 text-[14px] text-center mb-8">
                            Якщо ви готові рухатись далі, будь ласка, заповніть анкету партнера Froggy Place
                        </p>

                        <form onSubmit={handleSubmit} className="max-w-[700px] mx-auto flex flex-col gap-5">
                            <div>
                                <label className="block text-gray-500 text-[13px] mb-1.5">ПБІ</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] transition"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-500 text-[13px] mb-1.5">Телефон</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] transition"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-500 text-[13px] mb-1.5">E-mail</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] transition"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-500 text-[13px] mb-1.5">Посилання на соцмережі</label>
                                <input
                                    type="text"
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] transition"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-500 text-[13px] mb-1.5">
                                    Населений пункт в якому ви плануєте відкрити магазин Froggy Place
                                </label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    placeholder="Введіть назву міста або населеного пункту"
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none placeholder-gray-400 focus:border-[#42b44d] transition"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-500 text-[13px] mb-1.5">
                                    Ви готові інвестувати від 200 тис. грн у відкриття магазину Froggy Place?
                                </label>
                                <div className="relative">
                                    <select className="w-full appearance-none border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] transition bg-white">
                                        <option>Так, за рахунок особистих коштів</option>
                                        <option>Так, за рахунок кредитних коштів</option>
                                        <option>Розглядаю комбінований варіант</option>
                                        <option>Наразі не готовий</option>
                                    </select>
                                    <svg className="w-4 h-4 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-500 text-[13px] mb-1.5">
                                    Розкажіть про свій управлінський досвід
                                </label>
                                <textarea
                                    rows="4"
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] transition resize-none"
                                ></textarea>
                            </div>
                            <div>
                                <label className="block text-gray-500 text-[13px] mb-1.5">
                                    Чому ви хочете відкрити саме магазин Froggy Place?
                                </label>
                                <textarea
                                    rows="4"
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] transition resize-none"
                                ></textarea>
                            </div>
                            <div>
                                <label className="block text-gray-500 text-[13px] mb-1.5">
                                    Ви плануєте керувати магазином самостійно?
                                </label>
                                <div className="relative">
                                    <select className="w-full appearance-none border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] transition bg-white">
                                        <option>Буду управляти самостійно</option>
                                        <option>Найму керуючого</option>
                                        <option>Ще не визначився(-лась)</option>
                                    </select>
                                    <svg className="w-4 h-4 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-500 text-[13px] mb-1.5">
                                    Чи є у вас належне приміщення?
                                </label>
                                <div className="relative">
                                    <select className="w-full appearance-none border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] transition bg-white">
                                        <option>У власності</option>
                                        <option>В оренді</option>
                                        <option>Ще підбираю приміщення</option>
                                    </select>
                                    <svg className="w-4 h-4 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-500 text-[13px] mb-1.5">
                                    Посилання на Google Карти із зазначенням точної геолокації вашого приміщення
                                </label>
                                <input
                                    type="text"
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] transition"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-500 text-[13px] mb-1.5">
                                    Посилання на YouTube з відео-екскурсією по вашому приміщенню
                                </label>
                                <input
                                    type="text"
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-[14px] text-gray-700 outline-none focus:border-[#42b44d] transition"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={!isFormValid}
                                className={`mt-2 font-semibold px-8 py-3.5 rounded-xl transition text-[15px] ${isFormValid
                                        ? "bg-[#42b44d] hover:bg-[#39a343] text-white shadow-md cursor-pointer"
                                        : "bg-gray-300 text-white cursor-not-allowed"
                                    }`}
                            >
                                Залишити заявку
                            </button>
                        </form>
                    </div>
                </main>
            </div>
        </div>
    );
}