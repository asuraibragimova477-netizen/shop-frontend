import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function WarrantyPage() {
    const location = useLocation();
    const [isAccordionOpen, setIsAccordionOpen] = useState(true);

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

    return (
        <div className="bg-[#f6f8fa] min-h-screen py-8">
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
                    <h1 className="text-[32px] font-extrabold text-gray-900 mb-4">Гарантія</h1>
                    <p className="text-gray-600 text-[14px] leading-relaxed mb-6">
                        З Froggy Place ви можете бути впевнені в легальності та якість товару!
                    </p>

                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
                        <div className={`accordion-item ${isAccordionOpen ? 'open' : ''}`}>
                            <div
                                className="accordion-header flex items-center justify-between px-6 py-5 cursor-pointer select-none"
                                onClick={() => setIsAccordionOpen(!isAccordionOpen)}
                            >
                                <h2 className="font-bold text-gray-900 text-[16px]">Якість, гарантія і сервіс замовлення</h2>
                                <svg
                                    className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${isAccordionOpen ? 'rotate-180' : ''}`}
                                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>

                            {isAccordionOpen && (
                                <div className="px-6 pb-8 text-[14px] text-gray-700 leading-relaxed space-y-4">
                                    <p>Всі товари, що продаються в інтернет-магазині Froggy Place ввезені в Україну легально, сертифіковані для використання на території України і мають необхідні свідоцтва.</p>
                                    <p>Ми несемо повну відповідальність за якість товару, тому разом із ним завжди надаємо гарантію виробника або гарантію Froggy Place, що свідчить про те, що наша компанія бере на себе всі гарантійні зобов'язання на тому ж рівні, що і виробник техніки.</p>
                                    <p>Всі товари в інтернет-магазині Froggy Place перевірені на комплектацію і надаються безпосередньо з нашого складу в оригінальній упаковці виробника.</p>
                                    <p>Ви можете повернути куплені в нашому інтернет магазині товари, якщо вони не були в експлуатації, протягом 14 днів з моменту покупки, без пояснення причин за умови відсутності потертостей, подряпин і інших пошкоджень відповідно до <a href="#" className="text-[#2bb35a] hover:underline">Закону України «Про захист прав споживачів»</a>.</p>
                                    <p>У разі виявлення недоліків товару, обмін, повернення та ремонт товарів проводиться відповідно до Закону України <a href="#" className="text-[#2bb35a] hover:underline">«Про захист прав споживачів»</a>.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}