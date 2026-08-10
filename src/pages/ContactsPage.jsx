import { Link } from "react-router-dom";

export default function ContactsPage() {
    return (
        <div className="bg-[#f5f5f5] text-sm text-gray-800 min-h-screen">
            <div className="max-w-[1320px] mx-auto px-4 py-4 flex gap-4 items-start">

                {/* ====== БОКОВЕ МЕНЮ (SIDEBAR) ====== */}
                <aside className="w-[242px] bg-white rounded-2xl border border-gray-100 p-4 shadow-sm select-none shrink-0 hidden lg:block">
                    <ul className="flex flex-col gap-1 text-[13px] font-medium text-gray-700">
                        <li><Link to="/about" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Про нас</Link></li>
                        <li><Link to="/terms" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Умови використання сайту</Link></li>
                        <li><Link to="/vacancies" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Вакансії</Link></li>

                        {/* Активний пункт меню */}
                        <li>
                            <Link to="/contacts" className="block px-3 py-2 rounded-xl bg-green-50 text-[#42b44d]">Контакти</Link>
                        </li>

                        <li><Link to="/faq" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Запитання та відповіді</Link></li>
                        <li><Link to="/delivery" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Доставка та оплата</Link></li>
                        <li><Link to="/installments" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Кредит та оплата частинами</Link></li>
                        <li><Link to="/warranty" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Гарантія</Link></li>
                        <li><Link to="/returns" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Повернення товару</Link></li>
                        <li><Link to="/service" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Сервісні центри</Link></li>
                        <li><Link to="/bonus-centers" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Бонусний рахунок Froggy</Link></li>
                        <li><Link to="/card" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Картка Froggy Place</Link></li>
                        <li><Link to="/gift-cards" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Подарункові сертифікати</Link></li>
                        <li><Link to="/exchange" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Froggy обмін</Link></li>
                        <li><Link to="/corporate" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Корпоративним клієнтам</Link></li>
                        <li><Link to="/sell" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Продавати на Froggy Place</Link></li>
                        <li><Link to="/advertising" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Реклама на сайті</Link></li>
                        <li><Link to="/partnership" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Співпраця з нами</Link></li>
                        <li><Link to="/franchising" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Франчайзинг</Link></li>
                        <li><Link to="/rent" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Оренда приміщень</Link></li>
                    </ul>
                </aside>

                {/* ====== ГОЛОВНИЙ КОНТЕНТ ====== */}
                <main className="flex-1 min-w-0">
                    <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">Контакти</h1>

                    {/* Картки контактів */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                        {/* Картка 1 */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200">
                            <div className="flex items-start justify-between mb-3">
                                <h3 className="font-bold text-gray-900">Довідковий центр</h3>
                                <svg className="w-8 h-8 text-[#42b44d] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="9" strokeWidth="1.6" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M9.5 9a2.5 2.5 0 015 0c0 1.5-2 1.7-2 3.3M12 16.5h.01" />
                                </svg>
                            </div>
                            <p className="text-gray-600 text-[13px] leading-relaxed mb-5 flex-1">
                                Отримайте відповіді на найпоширеніші запитання щодо оплати, доставки, гарантії та роботи наших сервісів
                            </p>
                            <Link to="/faq" className="border border-gray-300 rounded-full text-center py-2.5 font-semibold text-gray-800 text-[13px] hover:border-[#42b44d] hover:text-[#42b44d] hover:bg-[#f0fdf4] transition-all">
                                Перейти
                            </Link>
                        </div>

                        {/* Картка 2 */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200">
                            <div className="flex items-start justify-between mb-3">
                                <h3 className="font-bold text-gray-900">Чат з Froggy Place</h3>
                                <svg className="w-8 h-8 text-[#42b44d] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M8 10h.01M12 10h.01M16 10h.01M21 12a9 9 0 11-4.99-8.06L21 3l-.94 4.06A8.96 8.96 0 0121 12z" />
                                </svg>
                            </div>
                            <p className="text-gray-600 text-[13px] leading-relaxed mb-1 flex-1">
                                <span className="block font-semibold text-gray-800 mb-1">Графік роботи:</span>
                                Пн-Пт 8:00-20:00<br />
                                Сб-Нд 9:00-18:00
                            </p>
                            <button className="border border-gray-300 rounded-full text-center py-2.5 font-semibold text-gray-800 text-[13px] mt-4 hover:border-[#42b44d] hover:text-[#42b44d] hover:bg-[#f0fdf4] transition-all w-full">
                                Написати
                            </button>
                        </div>

                        {/* Картка 3 */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200">
                            <div className="flex items-start justify-between mb-3">
                                <h3 className="font-bold text-gray-900">Кол-центр</h3>
                                <svg className="w-8 h-8 text-[#42b44d] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M3 9a9 9 0 0118 0M3 9v7a2 2 0 002 2h1a1 1 0 001-1v-4a1 1 0 00-1-1H4M21 9v7a2 2 0 01-2 2h-1a1 1 0 01-1-1v-4a1 1 0 011-1h2" />
                                </svg>
                            </div>
                            <p className="text-gray-600 text-[13px] leading-relaxed mb-1 flex-1">
                                <span className="block font-semibold text-gray-800 mb-1">Графік роботи:</span>
                                Пн-Сб 9:00-20:00<br />
                                Нд 9:00-19:00
                            </p>
                            <a href="tel:+380990000000" className="border border-gray-300 rounded-full text-center py-2.5 font-semibold text-gray-800 text-[13px] mt-4 hover:border-[#42b44d] hover:text-[#42b44d] hover:bg-[#f0fdf4] transition-all block">
                                (099) 000 00 00
                            </a>
                        </div>
                    </div>

                    {/* Банер для корпоративних клієнтів */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col sm:flex-row sm:items-center gap-4 mb-8 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200">
                        <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-[#42b44d] shrink-0">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M3 7a2 2 0 012-2h14a2 2 0 012 2v11a2 2 0 01-2 2H5a2 2 0 01-2-2V7zM8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 12h18" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-gray-900 mb-1">Корпоративним клієнтам</h3>
                            <p className="text-gray-600 text-[13px] leading-relaxed">
                                Зареєструйтесь як корпоративний клієнт та отримайте вигідні пропозиції і необхідний супровід при оформленні документів
                            </p>
                        </div>
                        <Link to="/corporate" className="border border-gray-300 rounded-full text-center py-2.5 px-6 font-semibold text-gray-800 text-[13px] shrink-0 whitespace-nowrap hover:border-[#42b44d] hover:text-[#42b44d] hover:bg-[#f0fdf4] transition-all">
                            Зареєструватися
                        </Link>
                    </div>

                    {/* Секція магазинів */}
                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-3">Магазини</h2>
                    <p className="text-gray-700 text-[14px] leading-relaxed mb-5 max-w-3xl">
                        Для максимально зручного шопінгу і швидкого отримання кожного замовлення Froggy Place активно розвиває мережу власних офлайн форматів.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {/* Магазин 1 */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200">
                            <div className="h-[190px] bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center">
                                <img src="/img/shop.png" alt="Магазини Froggy Place" className="h-full object-contain" />
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <h3 className="font-bold text-gray-900 mb-2">Магазини Froggy Place</h3>
                                <p className="text-gray-600 text-[13px] leading-relaxed mb-4 flex-1">
                                    Тут можна забирати оформлені на сайті замовлення, не чекаючи на доставку, купувати товари з полиць та користуватися додатковими сервісами.
                                </p>
                                <Link to="/shops" className="border border-gray-300 rounded-full text-center py-2.5 font-semibold text-gray-800 text-[13px] hover:border-[#42b44d] hover:text-[#42b44d] hover:bg-[#f0fdf4] transition-all">
                                    Дізнатись більше
                                </Link>
                            </div>
                        </div>

                        {/* Магазин 2 */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200">
                            <div className="h-[190px] bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center">
                                <img src="/img/place.png" alt="Точки видачі Froggy Place" className="h-full object-contain" />
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <h3 className="font-bold text-gray-900 mb-2">Точки видачі Froggy Place</h3>
                                <p className="text-gray-600 text-[13px] leading-relaxed mb-4 flex-1">
                                    Розміщені в закладах локальних партнерів, які видають оформлені і передплачені на сайті замовлення певних габаритів.
                                </p>
                                <Link to="/pickup-points" className="border border-gray-300 rounded-full text-center py-2.5 font-semibold text-gray-800 text-[13px] hover:border-[#42b44d] hover:text-[#42b44d] hover:bg-[#f0fdf4] transition-all">
                                    Дізнатись більше
                                </Link>
                            </div>
                        </div>

                        {/* Магазин 3 */}
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200">
                            <div className="h-[190px] bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center">
                                <img src="/img/email.png" alt="Поштомати Froggy Place" className="h-full object-contain" />
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <h3 className="font-bold text-gray-900 mb-2">Поштомати Froggy Place</h3>
                                <p className="text-gray-600 text-[13px] leading-relaxed mb-4 flex-1">
                                    Тут можна коли зручно 24/7/365 забирати оформлені на сайті замовлення певних габаритів.
                                </p>
                                <Link to="/postomats" className="border border-gray-300 rounded-full text-center py-2.5 font-semibold text-gray-800 text-[13px] hover:border-[#42b44d] hover:text-[#42b44d] hover:bg-[#f0fdf4] transition-all">
                                    Дізнатись більше
                                </Link>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}