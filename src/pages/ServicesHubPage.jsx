// src/pages/ServiceCentersPage.jsx
import { useState, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";

export default function ServiceCentersPage() {
    const location = useLocation();

    // Стани для пошуку та вибраної літери
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedLetter, setSelectedLetter] = useState(null);

    // Повний список посилань для бокового меню (всі 20 пунктів)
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

    // Алфавіти
    const enAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    const ukAlphabet = "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ".split("");

    // Топ-виробники (для стартового екрану)
    const topBrands = [
        "Apple", "Bosch", "Lenovo", "Nokia", "Samsung",
        "Asus", "Canon", "LG", "Philips", "Sony"
    ];

    // Розширена "база даних" усіх брендів для роботи пошуку
    const allBrands = [
        ...topBrands,
        "Acer", "AMD", "AOC", "Beko", "Braun", "Brother", "Casio", "Cisco", "Dell",
        "Dyson", "Electrolux", "Epson", "Gorenje", "HP", "Huawei", "Indesit",
        "JBL", "Karcher", "Logitech", "Makita", "Motorola", "Nikon", "Nintendo",
        "Panasonic", "Pioneer", "Redmi", "Rowenta", "Sennheiser", "Sharp", "Tefal",
        "Whirlpool", "Xiaomi", "Yamaha", "Zelmer", "Атлант", "Аквафор", "Електрон"
    ].sort();

    // Обробники дій користувача
    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
        setSelectedLetter(null);
    };

    const handleLetterClick = (letter) => {
        if (selectedLetter === letter) {
            setSelectedLetter(null);
        } else {
            setSelectedLetter(letter);
            setSearchQuery("");
        }
    };

    // Логіка фільтрації брендів
    const { displayedBrands, displayTitle } = useMemo(() => {
        if (searchQuery.trim()) {
            return {
                displayedBrands: allBrands.filter(brand =>
                    brand.toLowerCase().includes(searchQuery.toLowerCase())
                ),
                displayTitle: "Результати пошуку"
            };
        }

        if (selectedLetter) {
            return {
                displayedBrands: allBrands.filter(brand =>
                    brand.charAt(0).toUpperCase() === selectedLetter.toUpperCase()
                ),
                displayTitle: `Виробники на літеру «${selectedLetter}»`
            };
        }

        return {
            displayedBrands: topBrands,
            displayTitle: "Топ виробників"
        };
    }, [searchQuery, selectedLetter]);

    return (
        <div className="bg-[#f6f8fa] min-h-screen py-8 text-gray-800">
            <div className="w-full max-w-[1320px] mx-auto px-4 flex flex-col lg:flex-row gap-8">

                {/* САЙДБАР (Бокове меню) */}
                <aside className="w-full lg:w-[280px] shrink-0 hidden md:block">
                    <div className="bg-white rounded-3xl shadow-sm p-3 sticky top-[80px]">
                        <ul className="flex flex-col gap-0.5">
                            {sidebarLinks.map((link) => {
                                const isActive = link.path === "/service-centers" || location.pathname === link.path;

                                return (
                                    <li key={link.path}>
                                        <Link
                                            to={link.path}
                                            className={`block px-4 py-2 rounded-xl text-[13px] font-medium transition-colors ${isActive
                                                ? "bg-[#eafbef] text-[#2bb35a]"
                                                : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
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
                <main className="flex-1 min-w-0">
                    <h1 className="text-[32px] font-bold text-gray-900 mb-6">Сервісні центри</h1>

                    {/* Поле пошуку */}
                    <div className="relative max-w-xl mb-10">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Пошук виробника..."
                            value={searchQuery}
                            onChange={handleSearchChange}
                            className="w-full pl-11 pr-4 py-3.5 bg-white border-none rounded-2xl shadow-sm text-[15px] text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2bb35a] transition-shadow"
                        />
                    </div>

                    {/* Алфавітний покажчик */}
                    <div className="mb-12 select-none">
                        {/* Англійський алфавіт */}
                        <div className="flex flex-wrap gap-x-2 gap-y-2 mb-3">
                            {enAlphabet.map((letter) => {
                                const isSelected = selectedLetter === letter;
                                return (
                                    <button
                                        key={letter}
                                        onClick={() => handleLetterClick(letter)}
                                        className={`w-7 h-7 flex items-center justify-center rounded font-bold text-[17px] transition-colors ${isSelected
                                            ? "bg-[#2bb35a] text-white"
                                            : "text-[#2bb35a] hover:bg-green-100"
                                            }`}
                                    >
                                        {letter}
                                    </button>
                                );
                            })}
                        </div>
                        {/* Український алфавіт */}
                        <div className="flex flex-wrap gap-x-2 gap-y-2">
                            {ukAlphabet.map((letter) => {
                                const isSelected = selectedLetter === letter;
                                return (
                                    <button
                                        key={letter}
                                        onClick={() => handleLetterClick(letter)}
                                        className={`w-7 h-7 flex items-center justify-center rounded font-bold text-[17px] transition-colors ${isSelected
                                            ? "bg-[#2bb35a] text-white"
                                            : "text-[#2bb35a] hover:bg-green-100"
                                            }`}
                                    >
                                        {letter}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Результати */}
                    <div>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-[26px] font-bold text-gray-900">{displayTitle}</h2>

                            {(searchQuery || selectedLetter) && (
                                <button
                                    onClick={() => { setSearchQuery(""); setSelectedLetter(null); }}
                                    className="text-[13px] text-gray-500 hover:text-gray-900 transition-colors"
                                >
                                    Скинути фільтр ✕
                                </button>
                            )}
                        </div>

                        {displayedBrands.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-5 gap-x-4 animate-fade-in">
                                {displayedBrands.map((brand, index) => (
                                    <Link
                                        key={index}
                                        to={`/service-centers/${brand.toLowerCase()}`}
                                        className="text-[#2bb35a] text-[15px] font-medium hover:underline hover:text-[#1e8b3f] w-max transition-colors"
                                    >
                                        {brand}
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white rounded-3xl p-10 text-center shadow-sm">
                                <div className="text-4xl mb-4">🐸</div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">Нічого не знайдено</h3>
                                <p className="text-[14px] text-gray-500">Спробуйте ввести іншу назву або обрати іншу літеру.</p>
                            </div>
                        )}
                    </div>

                </main>
            </div>

            <style>{`
                .animate-fade-in {
                    animation: fadeIn 0.3s ease-in-out;
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(5px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
}