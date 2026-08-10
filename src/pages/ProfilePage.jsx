import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../stores/authStore";

export default function ProfilePage() {
    const { customer, logout, updateProfile, isLoading } = useAuthStore();
    const navigate = useNavigate();

    // Стан для керування акордеонами (відкриття/закриття)
    const [accordions, setAccordions] = useState({
        account: true,
        personal: true,
        recipients: true,
        contacts: true,
        address: true,
        hobby: true,
        pets: true,
        extra: true,
    });

    const toggleAcc = (section) => {
        setAccordions((prev) => ({ ...prev, [section]: !prev[section] }));
    };

    // Стан для редагування особистих даних
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        firstName: customer?.firstName || "",
        lastName: customer?.lastName || "",
        phoneNumber: customer?.phoneNumber || ""
    });

    // Адреса доставки (локальний стан для інпутів)
    const [addressData, setAddressData] = useState({
        city: "Полтава",
        street: "Електропольська, 11"
    });

    useEffect(() => {
        if (customer) {
            setFormData({
                firstName: customer.firstName || "",
                lastName: customer.lastName || "",
                phoneNumber: customer.phoneNumber || ""
            });
        }
    }, [customer]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAddressChange = (e) => {
        setAddressData({ ...addressData, [e.target.name]: e.target.value });
    };

    const handleSaveProfile = async () => {
        const success = await updateProfile(formData);
        if (success) {
            setIsEditing(false);
            alert("Особисті дані успішно збережено!");
        }
    };

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    // Стан для захоплень (Хобі)
    const [hobbies, setHobbies] = useState({
        "Кібер спорт": false,
        "Рибальство": false,
        "Полювання": false,
        "Садівництво": false,
        "Фітнес": true,
        "Йога": false,
        "Біг": false,
        "Велосипед": false,
        "Hand made": false,
        "Музика": false,
        "Туризм": false,
    });

    const handleHobbyChange = (hobby) => {
        setHobbies((prev) => ({ ...prev, [hobby]: !prev[hobby] }));
    };

    const handleSaveHobbies = () => {
        alert("Захоплення успішно збережено!");
    };

    // Стан для домашніх тварин
    const [pets, setPets] = useState({
        "Собака": true,
        "Кіт": true,
        "Рибки": false,
        "Пташка": false,
        "Плазун": false,
        "Гризун": true,
    });

    const handlePetChange = (pet) => {
        setPets((prev) => ({ ...prev, [pet]: !prev[pet] }));
    };

    const handleSavePets = () => {
        alert("Дані про домашніх тварин збережено!");
    };

    // Стан для додаткової інформації
    const [extras, setExtras] = useState({
        legal: false,
        child: false,
        noCards: false,
        noPaper: false,
        car: false,
    });

    const handleExtraChange = (key) => {
        setExtras((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const isExtraChanged = Object.values(extras).some(Boolean);

    const handleSaveExtras = () => {
        alert("Додаткову інформацію збережено!");
    };

    // Обробка додавання отримувача (приклад модального вікна / промта)
    const handleAddRecipient = () => {
        const name = prompt("Введіть ім'я нового отримувача:");
        const phone = prompt("Введіть номер телефону отримувача:");
        if (name && phone) {
            alert(`Отримувача ${name} (${phone}) додано!`);
        }
    };

    // Навігаційне меню сайдбару
    const navItems = [
        { name: "Профіль і ім'я", path: "/profile", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>, isActive: true },
        { name: "Бонусний рахунок", path: "/bonus", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" /></svg>, isActive: false },
        { name: "Замовлення", path: "/orders", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>, isActive: false },
        { name: "Листування", path: "/messages", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>, isActive: false },
        { name: "Пропозиції", path: "/offers", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>, isActive: false },
        { name: "Кошик", path: "/cart", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" /></svg>, isActive: false },
        { name: "Списки бажань", path: "/wishlist", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>, isActive: false },
        { name: "Порівняння", path: "/compare", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>, isActive: false },
        { name: "Сервіс", path: "/service", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><circle cx="12" cy="12" r="3" /></svg>, isActive: false },
        { name: "Переглянуті товари", path: "/viewed", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, isActive: false },
        { name: "Участь в акціях", path: "/promotions", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M20.59 13.41L12 22l-8.59-8.59A2 2 0 013 12V6a3 3 0 013-3h6a2 2 0 011.41.59l7.18 7.18a2 2 0 010 2.83z" /></svg>, isActive: false },
        { name: "Відгуки", path: "/reviews", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>, isActive: false },
        { name: "Розміри", path: "/sizes", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 6h16M4 10h16M4 14h16M4 18h7" /></svg>, isActive: false },
        { name: "Посилки", path: "/parcels", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, isActive: false },
        { name: "Гаманець", path: "/wallet", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2" /><path strokeLinecap="round" strokeLinejoin="round" d="M2 10h20" /></svg>, isActive: false },
        { name: "Підписки", path: "/subscriptions", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>, isActive: false },
    ];

    if (!customer) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-[#f5f5f5]">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Ви не авторизовані</h2>
                <button
                    onClick={() => navigate("/login")}
                    className="bg-[#42b44d] text-white px-6 py-2 rounded-xl text-[14px] font-semibold hover:bg-[#39a343] transition"
                >
                    Перейти до входу
                </button>
            </div>
        );
    }

    return (
        <div className="bg-[#f5f5f5] text-sm text-gray-800 min-h-screen pb-10">
            <div className="max-w-[1320px] mx-auto px-4 py-4 flex gap-4 items-start">

                {/* ====== ЛІВИЙ САЙДБАР ====== */}
                <aside className="w-[230px] shrink-0 hidden lg:flex flex-col gap-2">
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#42b44d] rounded-full flex items-center justify-center text-white font-bold text-[15px] shrink-0">
                            {customer.firstName ? customer.firstName.charAt(0).toUpperCase() : 'T'}
                        </div>
                        <div className="min-w-0">
                            <p className="text-[12px] font-semibold text-gray-800 truncate">
                                Привіт, {customer.firstName || "ім'я"}
                            </p>
                            <p className="text-[11px] text-gray-400 truncate">
                                {customer.email || 'test124@gmail.com'}
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                        <nav>
                            {navItems.map((item, index) => (
                                <Link
                                    key={index}
                                    to={item.path || "#"}
                                    className={`nav-item flex items-center justify-between px-3.5 py-2.5 border-b border-gray-50 transition-all hover:bg-gray-50 ${item.isActive ? "bg-[#eafbef] text-[#2bb35a] font-semibold" : "text-gray-600"
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className={item.isActive ? "text-[#2bb35a]" : "text-gray-500"}>{item.icon}</span>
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

                {/* ====== ГОЛОВНИЙ КОНТЕНТ ====== */}
                <main className="flex-1 min-w-0">
                    <h1 className="text-2xl font-extrabold text-gray-900 mb-4">Особисті дані</h1>

                    <div className="space-y-3">

                        {/* ── Мій акаунт Froggy ── */}
                        <div className="border border-gray-100 rounded-xl overflow-hidden bg-white">
                            <button
                                onClick={() => toggleAcc('account')}
                                className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition"
                            >
                                <span className="text-[13px] font-semibold text-gray-800">Мій акаунт Froggy</span>
                                <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${accordions.account ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {accordions.account && (
                                <div className="px-4 pb-4">
                                    <div className="pt-3 space-y-1">
                                        <p className="text-[12px] text-gray-400">{customer.lastName || "Іванов"} {customer.firstName || "Іван"} {customer.middleName || "Іванович"}</p>
                                        <p className="text-[12px] text-gray-400">{customer.phoneNumber || "+38 098 765 43 21"}</p>
                                        <p className="text-[12px] text-gray-400">{customer.email || "ivanov.ivan@example.com"}</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* ── Особисті дані ── */}
                        <div className="border border-gray-100 rounded-xl overflow-hidden bg-white">
                            <button
                                onClick={() => toggleAcc('personal')}
                                className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition"
                            >
                                <span className="text-[13px] font-semibold text-gray-800">Особисті дані</span>
                                <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${accordions.personal ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {accordions.personal && (
                                <div className="px-4 pb-4">
                                    {isEditing ? (
                                        <div className="pt-3 space-y-3">
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                                <div>
                                                    <label className="text-[11px] text-gray-400 block mb-1">Ім'я</label>
                                                    <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-[13px] focus:outline-none focus:border-[#42b44d]" />
                                                </div>
                                                <div>
                                                    <label className="text-[11px] text-gray-400 block mb-1">Прізвище</label>
                                                    <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-[13px] focus:outline-none focus:border-[#42b44d]" />
                                                </div>
                                                <div>
                                                    <label className="text-[11px] text-gray-400 block mb-1">Телефон</label>
                                                    <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-[13px] focus:outline-none focus:border-[#42b44d]" />
                                                </div>
                                            </div>
                                            <div className="flex gap-2 mt-3">
                                                <button onClick={handleSaveProfile} disabled={isLoading} className="bg-[#42b44d] text-white px-5 py-2 rounded-xl text-[13px] font-semibold hover:bg-[#39a343] transition">
                                                    {isLoading ? "Збереження..." : "Зберегти"}
                                                </button>
                                                <button onClick={() => setIsEditing(false)} className="bg-gray-200 text-gray-700 px-5 py-2 rounded-xl text-[13px] font-semibold hover:bg-gray-300 transition">
                                                    Скасувати
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="pt-3">
                                            <div className="grid grid-cols-2 gap-4 mb-4">
                                                <div>
                                                    <p className="text-[11px] text-gray-400 mb-1">Повне ім'я</p>
                                                    <p className="text-[13px] font-medium text-gray-800">{customer.firstName || "Іван"} {customer.lastName || "Іванов"}</p>
                                                </div>
                                                <div>
                                                    <p className="text-[11px] text-gray-400 mb-1">Телефон</p>
                                                    <p className="text-[13px] font-medium text-gray-800">{customer.phoneNumber || "Не вказано"}</p>
                                                </div>
                                            </div>
                                            <button onClick={() => setIsEditing(true)} className="bg-[#42b44d] text-white px-5 py-2 rounded-xl text-[13px] font-semibold hover:bg-[#39a343] transition">
                                                Редагувати
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* ── Мої отримувачі замовлень ── */}
                        <div className="border border-gray-100 rounded-xl overflow-hidden bg-white">
                            <button
                                onClick={() => toggleAcc('recipients')}
                                className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition"
                            >
                                <span className="text-[13px] font-semibold text-gray-800">Мої отримувачі замовлень</span>
                                <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${accordions.recipients ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {accordions.recipients && (
                                <div className="px-4 pb-4">
                                    <div className="pt-3 space-y-2">
                                        <div className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2.5">
                                            <div>
                                                <p className="text-[13px] font-medium text-gray-800">Отримувач 1</p>
                                                <p className="text-[11px] text-gray-400">+380 (00) 000-00-00</p>
                                            </div>
                                            <button onClick={() => alert("Редагування отримувача")} className="text-gray-400 hover:text-[#42b44d] transition">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                            </button>
                                        </div>
                                        <button onClick={handleAddRecipient} className="flex items-center gap-2 text-[13px] text-[#42b44d] hover:underline mt-1">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                            </svg>
                                            Додати отримувача
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* ── Контакти ── */}
                        <div className="border border-gray-100 rounded-xl overflow-hidden bg-white">
                            <button
                                onClick={() => toggleAcc('contacts')}
                                className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition"
                            >
                                <span className="text-[13px] font-semibold text-gray-800">Контакти</span>
                                <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${accordions.contacts ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {accordions.contacts && (
                                <div className="px-4 pb-4">
                                    <div className="pt-3 space-y-1">
                                        <p className="text-[13px] text-gray-800">{customer.phoneNumber || "+38 098 765 43 21"}</p>
                                        <p className="text-[13px] text-gray-400">{customer.email || "test124@gmail.com"} <span className="text-gray-400">(логін)</span></p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* ── Адреса доставки ── */}
                        <div className="border border-gray-100 rounded-xl overflow-hidden bg-white">
                            <button
                                onClick={() => toggleAcc('address')}
                                className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition"
                            >
                                <span className="text-[13px] font-semibold text-gray-800">Адреса доставки</span>
                                <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${accordions.address ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {accordions.address && (
                                <div className="px-4 pb-4">
                                    <div className="pt-3 grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="text-[11px] text-gray-400 block mb-1">Місто</label>
                                            <input type="text" name="city" value={addressData.city} onChange={handleAddressChange} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-[13px] focus:outline-none focus:border-[#42b44d] transition" />
                                        </div>
                                        <div>
                                            <label className="text-[11px] text-gray-400 block mb-1">Вулиця</label>
                                            <input type="text" name="street" value={addressData.street} onChange={handleAddressChange} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-[13px] focus:outline-none focus:border-[#42b44d] transition" />
                                        </div>
                                    </div>
                                    <button onClick={() => alert("Адресу збережено!")} className="mt-3 bg-[#42b44d] text-white px-5 py-2 rounded-xl text-[13px] font-semibold hover:bg-[#39a343] transition">
                                        Зберегти адресу
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* ── Захоплення ── */}
                        <div className="border border-gray-100 rounded-xl overflow-hidden bg-white">
                            <button
                                onClick={() => toggleAcc('hobby')}
                                className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition"
                            >
                                <span className="text-[13px] font-semibold text-gray-800">Захоплення</span>
                                <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${accordions.hobby ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {accordions.hobby && (
                                <div className="px-4 pb-4">
                                    <div className="pt-3 grid grid-cols-3 gap-x-6 gap-y-3">
                                        {Object.keys(hobbies).map((hobby) => (
                                            <label key={hobby} className="flex items-center gap-2 cursor-pointer text-[12px] text-gray-700">
                                                <input
                                                    type="checkbox"
                                                    checked={hobbies[hobby]}
                                                    onChange={() => handleHobbyChange(hobby)}
                                                    className="appearance-none w-4 h-4 rounded-full border-[1.5px] border-gray-300 relative cursor-pointer shrink-0 m-0 transition-colors checked:border-[#42b44d] after:content-[''] after:absolute after:top-[2.5px] after:left-[2.5px] after:w-2 after:h-2 after:rounded-full after:bg-transparent checked:after:bg-[#42b44d]"
                                                />
                                                {hobby}
                                            </label>
                                        ))}
                                    </div>
                                    <button onClick={handleSaveHobbies} className="mt-4 bg-[#42b44d] text-white px-5 py-2 rounded-xl text-[13px] font-semibold hover:bg-[#39a343] transition">
                                        Зберегти
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* ── Домашні тварини ── */}
                        <div className="border border-gray-100 rounded-xl overflow-hidden bg-white">
                            <button
                                onClick={() => toggleAcc('pets')}
                                className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition"
                            >
                                <span className="text-[13px] font-semibold text-gray-800">Домашні тварини</span>
                                <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${accordions.pets ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {accordions.pets && (
                                <div className="px-4 pb-4">
                                    <div className="pt-3 grid grid-cols-3 gap-x-6 gap-y-3">
                                        {Object.keys(pets).map((pet) => (
                                            <label key={pet} className="flex items-center gap-2 cursor-pointer text-[12px] text-gray-700">
                                                <input
                                                    type="checkbox"
                                                    checked={pets[pet]}
                                                    onChange={() => handlePetChange(pet)}
                                                    className="appearance-none w-4 h-4 rounded-full border-[1.5px] border-gray-300 relative cursor-pointer shrink-0 m-0 transition-colors checked:border-[#42b44d] after:content-[''] after:absolute after:top-[2.5px] after:left-[2.5px] after:w-2 after:h-2 after:rounded-full after:bg-transparent checked:after:bg-[#42b44d]"
                                                />
                                                {pet}
                                            </label>
                                        ))}
                                    </div>
                                    <button onClick={handleSavePets} className="mt-4 bg-[#42b44d] text-white px-5 py-2 rounded-xl text-[13px] font-semibold hover:bg-[#39a343] transition">
                                        Зберегти
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* ── Додаткова інформація ── */}
                        <div className="border border-gray-100 rounded-xl overflow-hidden bg-white">
                            <button
                                onClick={() => toggleAcc('extra')}
                                className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition"
                            >
                                <span className="text-[13px] font-semibold text-gray-800">Додаткова інформація</span>
                                <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${accordions.extra ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {accordions.extra && (
                                <div className="px-4 pb-4">
                                    <div className="pt-3 space-y-3">
                                        <label className="flex items-start gap-2.5 cursor-pointer">
                                            <input type="checkbox" checked={extras.legal} onChange={() => handleExtraChange('legal')} className="mt-0.5 shrink-0 accent-[#42b44d]" />
                                            <span className="text-[12px] text-gray-600">Цей акаунт використовується юридичною особою, представником компанії або приватним підприємцем</span>
                                        </label>
                                        <label className="flex items-start gap-2.5 cursor-pointer">
                                            <input type="checkbox" checked={extras.child} onChange={() => handleExtraChange('child')} className="mt-0.5 shrink-0 accent-[#42b44d]" />
                                            <span className="text-[12px] text-gray-600">Я маю дитину</span>
                                        </label>
                                        <label className="flex items-start gap-2.5 cursor-pointer">
                                            <input type="checkbox" checked={extras.noCards} onChange={() => handleExtraChange('noCards')} className="mt-0.5 shrink-0 accent-[#42b44d]" />
                                            <span className="text-[12px] text-gray-600">Не зберігати мої карти для оплати онлайн (раніше додані картки можна видалити в розділі «Гаманець»)</span>
                                        </label>
                                        <label className="flex items-start gap-2.5 cursor-pointer">
                                            <input type="checkbox" checked={extras.noPaper} onChange={() => handleExtraChange('noPaper')} className="mt-0.5 shrink-0 accent-[#42b44d]" />
                                            <span className="text-[12px] text-gray-600">Не друкувати паперові чеки та гарантійні талони</span>
                                        </label>
                                        <label className="flex items-start gap-2.5 cursor-pointer">
                                            <input type="checkbox" checked={extras.car} onChange={() => handleExtraChange('car')} className="mt-0.5 shrink-0 accent-[#42b44d]" />
                                            <span className="text-[12px] text-gray-600">Я маю автомобіль</span>
                                        </label>
                                    </div>
                                    <button
                                        onClick={handleSaveExtras}
                                        disabled={!isExtraChanged}
                                        className={`mt-4 px-5 py-2 rounded-xl text-[13px] font-semibold transition ${isExtraChanged ? "bg-[#42b44d] text-white hover:bg-[#39a343]" : "bg-gray-300 text-white cursor-not-allowed"
                                            }`}
                                    >
                                        Зберегти
                                    </button>
                                </div>
                            )}
                        </div>

                    </div>

                    {/* Зв'язані акаунти */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mt-3">
                        <p className="text-[12px] text-gray-500 mb-3">
                            Зв'яжіть обліковий запис Froggy Place з обліковими записами соціальних мереж і заходьте на сайт, як користувач Google або Apple
                        </p>
                        <div className="flex flex-wrap gap-3 mb-4">
                            <button onClick={() => alert("Google акаунт підключено")} className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 hover:border-[#42b44d] transition">
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M23.52 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.47a5.54 5.54 0 01-2.4 3.63v3h3.87c2.27-2.09 3.58-5.17 3.58-8.66z" />
                                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.94-2.92l-3.87-3c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1A12 12 0 0012 24z" />
                                    <path fill="#FBBC05" d="M5.27 14.27a7.2 7.2 0 010-4.54v-3.1H1.27a12 12 0 000 10.74l4-3.1z" />
                                    <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.6 4.58 1.79l3.44-3.44C17.94 1.19 15.24 0 12 0A12 12 0 001.27 6.63l4 3.1C6.22 6.88 8.87 4.77 12 4.77z" />
                                </svg>
                                <span className="text-left">
                                    <span className="block text-[12px] font-semibold text-gray-800">Google</span>
                                    <span className="block text-[11px] text-gray-400">Скасувати зв'язок</span>
                                </span>
                            </button>
                            <button onClick={() => alert("Apple акаунт підключено")} className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 hover:border-[#42b44d] transition">
                                <svg className="w-5 h-5 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M16.365 1.43c0 1.14-.42 2.02-1.26 2.83-.9.86-1.99 1.33-3.15 1.24-.05-1.12.43-2.15 1.28-2.98.87-.85 2-1.34 3.13-1.09zM20.86 17.3c-.53 1.22-1.16 2.34-1.98 3.4-.9 1.17-1.65 1.99-2.79 2.02-1.06.03-1.4-.68-2.9-.68-1.5 0-1.89.66-2.88.7-1.1.05-1.94-1.27-2.85-2.44-1.86-2.43-3.28-6.87-1.37-9.87.94-1.48 2.63-2.42 4.46-2.45 1.06-.02 2.06.71 2.71.71.65 0 1.86-.88 3.14-.75.53.02 2.03.22 3 1.65-.08.05-1.79 1.05-1.77 3.13.02 2.48 2.18 3.31 2.23 3.34-.02.06-.35 1.2-.9 2.24z" />
                                </svg>
                                <span className="text-left">
                                    <span className="block text-[12px] font-semibold text-gray-800">Apple</span>
                                    <span className="block text-[11px] text-gray-400">Скасувати зв'язок</span>
                                </span>
                            </button>
                            <button onClick={() => alert("Facebook акаунт підключено")} className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 hover:border-[#42b44d] transition">
                                <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                                    <path d="M22.675 0h-21.35C.6 0 0 .6 0 1.326v21.348C0 23.4.6 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.464.099 2.795.143v3.24h-1.919c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.4 24 24 23.4 24 22.674V1.326C24 .6 23.4 0 22.675 0z" />
                                </svg>
                                <span className="text-left">
                                    <span className="block text-[12px] font-semibold text-gray-800">Facebook</span>
                                    <span className="block text-[11px] text-gray-400">Скасувати зв'язок</span>
                                </span>
                            </button>
                        </div>
                        <button onClick={handleLogout} className="text-[12px] text-[#42b44d] hover:underline block font-medium">
                            Вихід
                        </button>
                    </div>
                </main>
            </div>
        </div>
    );
}