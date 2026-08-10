import { Link } from "react-router-dom";

export default function FaqPage() {
    return (
        <div className="bg-[#f5f5f5] text-sm text-gray-800 min-h-screen">
            <div className="max-w-[1320px] mx-auto px-4 py-6 flex gap-6 items-start">

                {/* ====== БОКОВЕ МЕНЮ (SIDEBAR) ====== */}
                <aside className="w-[242px] bg-white rounded-2xl border border-gray-100 p-4 shadow-sm select-none shrink-0 hidden lg:block">
                    <ul className="flex flex-col gap-1 text-[13px] font-medium text-gray-700">
                        <li><Link to="/about" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Про нас</Link></li>
                        <li><Link to="/terms" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Умови використання сайту</Link></li>
                        <li><Link to="/vacancies" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Вакансії</Link></li>
                        <li><Link to="/contacts" className="block px-3 py-2 rounded-xl hover:bg-gray-50 hover:text-purple-600 transition">Контакти</Link></li>

                        {/* Активний пункт меню */}
                        <li>
                            <Link to="/faq" className="block px-3 py-2 rounded-xl bg-[#f0fdf4] text-[#42b44d]">Запитання та відповіді</Link>
                        </li>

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
                    <h1 className="text-3xl font-extrabold text-gray-900 mb-8 tracking-tight">Як ми можемо допомогти?</h1>

                    {/* Пошук (Точно як на фото: кнопка всередині) */}
                    <div className="relative mb-12 max-w-[700px]">
                        <svg className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Пошук..."
                            className="w-full bg-white border border-gray-200 rounded-full pl-12 pr-28 py-3.5 text-[14px] outline-none focus:border-[#42b44d] transition-all shadow-sm"
                        />
                        <button className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#42b44d] text-white px-7 py-2.5 rounded-full font-medium hover:bg-[#39a343] transition">
                            Знайти
                        </button>
                    </div>

                    {/* Найактуальніше */}
                    <div className="flex flex-col md:flex-row md:items-start gap-4 mb-12">
                        <div className="flex items-center gap-3 shrink-0 md:w-[260px] pt-1">
                            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <circle cx="12" cy="12" r="10" strokeWidth="1.8" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3m.01 4h.01" />
                            </svg>
                            <h2 className="text-[17px] font-bold text-gray-900">Найактуальніше</h2>
                        </div>

                        <ul className="flex-1 flex flex-col gap-3.5">
                            <li className="flex items-center gap-3 text-[14px] text-gray-700 hover:text-[#42b44d] transition cursor-pointer">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#42b44d] shrink-0"></span>
                                Як скористатись послугою Оплатити частинами від Froggy Place?
                            </li>
                            <li className="flex items-center gap-3 text-[14px] text-gray-700 hover:text-[#42b44d] transition cursor-pointer">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#42b44d] shrink-0"></span>
                                Як оплатити замовлення при отриманні?
                            </li>
                            <li className="flex items-center gap-3 text-[14px] text-gray-700 hover:text-[#42b44d] transition cursor-pointer">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#42b44d] shrink-0"></span>
                                Застереження щодо шахрайства
                            </li>
                            <li className="flex items-center gap-3 text-[14px] text-gray-700 hover:text-[#42b44d] transition cursor-pointer">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#42b44d] shrink-0"></span>
                                Як продовжити резерв замовлення в магазині?
                            </li>
                            <li className="flex items-center gap-3 text-[14px] text-gray-700 hover:text-[#42b44d] transition cursor-pointer">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#42b44d] shrink-0"></span>
                                Індивідуальний QR code клієнта
                            </li>
                            <li className="flex items-center gap-3 text-[14px] text-gray-700 hover:text-[#42b44d] transition cursor-pointer">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#42b44d] shrink-0"></span>
                                Як підписатися на сповіщення про зміну статусу замовлення в Telegram?
                            </li>
                        </ul>
                    </div>

                    {/* Сітка карток */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        {/* 1. Оплата (Кредитка) */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-6 flex gap-4 shadow-sm hover:shadow-md transition cursor-pointer hover:-translate-y-0.5">
                            <div className="w-11 h-11 rounded-xl bg-[#f0fdf4] flex items-center justify-center text-[#42b44d] shrink-0 border border-green-50">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <rect x="3" y="6" width="18" height="12" rx="2" strokeWidth="1.5" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 10h18" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Оплата</h3>
                                <p className="text-gray-500 text-[13px] leading-relaxed pr-2">
                                    У цьому розділі є необхідна інформація про доступні способи оплати та про те як ними скористатись
                                </p>
                            </div>
                        </div>

                        {/* 2. Доставка (Вантажівка) */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-6 flex gap-4 shadow-sm hover:shadow-md transition cursor-pointer hover:-translate-y-0.5">
                            <div className="w-11 h-11 rounded-xl bg-[#f0fdf4] flex items-center justify-center text-[#42b44d] shrink-0 border border-green-50">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 6h10v12H3V6z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10h4l3 3v5h-7M6 18a2 2 0 100-4 2 2 0 000 4zM17 18a2 2 0 100-4 2 2 0 000 4z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Доставка</h3>
                                <p className="text-gray-500 text-[13px] leading-relaxed pr-2">
                                    Інформацію про терміни та способи доставки, умови отримання і зберігання, можна знайти тут
                                </p>
                            </div>
                        </div>

                        {/* 3. Інформація про товар (Коробка) */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-6 flex gap-4 shadow-sm hover:shadow-md transition cursor-pointer hover:-translate-y-0.5">
                            <div className="w-11 h-11 rounded-xl bg-[#f0fdf4] flex items-center justify-center text-[#42b44d] shrink-0 border border-green-50">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Інформація про товар</h3>
                                <p className="text-gray-500 text-[13px] leading-relaxed pr-2">
                                    Бажаєте придбати товар, але не впевнені, що врахували всі деталі? Не зрозуміло як оформити замовлення? Вам сюди
                                </p>
                            </div>
                        </div>

                        {/* 4. Допомога з замовленням (Документ) */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-6 flex gap-4 shadow-sm hover:shadow-md transition cursor-pointer hover:-translate-y-0.5">
                            <div className="w-11 h-11 rounded-xl bg-[#f0fdf4] flex items-center justify-center text-[#42b44d] shrink-0 border border-green-50">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14 3v5h5M16 13H8M16 17H8M10 9H8" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Допомога з замовленням</h3>
                                <p className="text-gray-500 text-[13px] leading-relaxed pr-2">
                                    Інформація про те, як перевірити статус замовлення, скасувати його, або змінити термін резерву
                                </p>
                            </div>
                        </div>

                        {/* 5. Бонусний рахунок (Жовтий смайлик) */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-6 flex gap-4 shadow-sm hover:shadow-md transition cursor-pointer hover:-translate-y-0.5">
                            <div className="w-11 h-11 rounded-full bg-[#fcd34d] flex items-center justify-center shrink-0">
                                <svg className="w-7 h-7 text-[#c026d3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.857 17.082a23.848 23.848 0 00-5.456 0M9 10.5h.01M15 10.5h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Бонусний рахунок</h3>
                                <p className="text-gray-500 text-[13px] leading-relaxed pr-2">
                                    Хочете менше витрачати та отримувати заохочення від Froggyplace? Вам сюди
                                </p>
                            </div>
                        </div>

                        {/* 6. Особистий кабінет (КЛІКАБЕЛЬНА КАРТКА) */}
                        <Link to="/profile" className="bg-white rounded-2xl border border-gray-100 p-6 flex gap-4 shadow-sm hover:shadow-md transition cursor-pointer hover:-translate-y-0.5 block">
                            <div className="flex gap-4">
                                <div className="w-11 h-11 rounded-xl bg-[#f0fdf4] flex items-center justify-center text-[#42b44d] shrink-0 border border-green-50">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                                        <circle cx="12" cy="7" r="4" strokeWidth="1.5" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 mb-1">Особистий кабінет</h3>
                                    <p className="text-gray-500 text-[13px] leading-relaxed pr-2">
                                        Інформація про реєстрацію на сайті, використання особистого кабінету і функціоналу сайту
                                    </p>
                                </div>
                            </div>
                        </Link>

                        {/* 7. Гарантія (Стрілочка вниз, як на фото) */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-6 flex gap-4 shadow-sm hover:shadow-md transition cursor-pointer hover:-translate-y-0.5">
                            <div className="w-11 h-11 rounded-xl bg-[#f0fdf4] flex items-center justify-center text-[#42b44d] shrink-0 border border-green-50">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Гарантія і повернення товару</h3>
                                <p className="text-gray-500 text-[13px] leading-relaxed pr-2">
                                    Потрібна допомога із вже придбаним товаром? Корисна інформація тут
                                </p>
                            </div>
                        </div>

                        {/* 8. Сторонні продавці (Магазин) */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-6 flex gap-4 shadow-sm hover:shadow-md transition cursor-pointer hover:-translate-y-0.5">
                            <div className="w-11 h-11 rounded-xl bg-[#f0fdf4] flex items-center justify-center text-[#42b44d] shrink-0 border border-green-50">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 22V12h6v10" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Сторонні продавці (Маркетплейс)</h3>
                                <p className="text-gray-500 text-[13px] leading-relaxed pr-2">
                                    Інформація про оформлення і супровід замовлень в інших продавців на Froggy Place
                                </p>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
} 