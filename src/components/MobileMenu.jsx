import { Link } from "react-router-dom";

export default function MobileMenu({ isOpen, onClose }) {
    return (
        <div className={`fixed inset-0 z-[100] ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}>

            {/* Темний фон (Overlay) */}
            <div
                onClick={onClose}
                className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
            ></div>

            {/* Виїзна панель із заокругленим лише нижнім правим кутом */}
            <div
                className={`fixed top-0 left-0 h-full w-[320px] bg-white z-[101] shadow-2xl flex flex-col transition-transform duration-300 ease-in-out transform rounded-br-[24px] overflow-hidden ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                {/* Шапка меню з фіолетовим фоном ("смужка") */}
                <div className="p-5 flex items-center justify-between shrink-0 bg-[#f6f2fe]">
                    <img src="/img/Group 90.png" alt="Froggy Place Logo" className="h-8 object-contain" />
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 p-1 transition-colors"
                        aria-label="Закрити меню"
                    >
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>

                {/* Навігація з кольоровими карточками */}
                <nav className="flex-1 overflow-y-auto px-4 pb-6 pt-4 space-y-4 custom-scrollbar bg-white">

                    {/* Інформація про компанію (Фіолетовий фон) */}
                    <div className="bg-[#f7f6fc] rounded-[24px] p-6">
                        <h3 className="text-[13px] font-extrabold text-gray-900 uppercase tracking-wide mb-4">
                            Інформація про компанію
                        </h3>
                        <ul className="flex flex-col">
                            <li><Link to="/about" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Про нас</Link></li>
                            <li><Link to="/terms" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Умови використання сайту</Link></li>
                            <li><Link to="/vacancies" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Вакансії</Link></li>
                            <li><Link to="/contacts" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Контакти</Link></li>
                            <li><Link to="/categories" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Всі категорії</Link></li>
                        </ul>
                    </div>

                    {/* Допомога (Зелений фон) */}
                    <div className="bg-[#f4faf6] rounded-[24px] p-6">
                        <h3 className="text-[13px] font-extrabold text-gray-900 uppercase tracking-wide mb-4">
                            Допомога
                        </h3>
                        <ul className="flex flex-col">
                            <li><Link to="/delivery" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Доставка та оплата</Link></li>
                            <li><Link to="/installments" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Кредит та оплата частинами</Link></li>
                            <li><Link to="/warranty" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Гарантія</Link></li>
                            <li><Link to="/returns" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Повернення товару</Link></li>
                            <li><Link to="/service-centers" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Сервісні центри</Link></li>
                        </ul>
                    </div>

                    {/* Сервіси (Фіолетовий фон) */}
                    <div className="bg-[#f7f6fc] rounded-[24px] p-6">
                        <h3 className="text-[13px] font-extrabold text-gray-900 uppercase tracking-wide mb-4">
                            Сервіси
                        </h3>
                        <ul className="flex flex-col">
                            <li><Link to="/bonus-centers" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Бонусні центри</Link></li>
                            <li><Link to="/card" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Картка Froggy Place</Link></li>
                            <li><Link to="/gift-cards" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Подарункові сертифікати</Link></li>
                            <li><Link to="/exchange" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Froggy обмін</Link></li>
                        </ul>
                    </div>

                    {/* Партнерам (Зелений фон) */}
                    <div className="bg-[#f4faf6] rounded-[24px] p-6">
                        <h3 className="text-[13px] font-extrabold text-gray-900 uppercase tracking-wide mb-4">
                            Партнерам
                        </h3>
                        <ul className="flex flex-col">
                            <li><Link to="/corporate" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Корпоративним клієнтам</Link></li>
                            <li><Link to="/sell" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Продавати на Froggy Place</Link></li>
                            <li><Link to="/advertising" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Реклама на сайті</Link></li>
                            <li><Link to="/partnership" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Співпраця з нами</Link></li>
                            <li><Link to="/franchising" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Франчайзинг</Link></li>
                            <li><Link to="/rent" onClick={onClose} className="block py-2.5 text-[15px] font-medium text-gray-500 hover:text-[#39a343] transition-colors">Оренда приміщень</Link></li>
                        </ul>
                    </div>

                </nav>

                {/* Футер меню */}
                <div className="p-5 text-center shrink-0 z-10 border-t border-gray-100 bg-white">
                    <span className="text-[12px] font-medium text-gray-500">© 2026 FROGGYplace. Всі права захищені.</span>
                </div>
            </div>
        </div>
    );
}