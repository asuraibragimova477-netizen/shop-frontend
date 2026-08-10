import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../stores/authStore";

const INITIAL_CONVERSATIONS = [
    {
        id: 'idealprice', seller: 'Ideal Price', date: '02.12.2025', orderNum: '788107157',
        messages: [
            { id: 1, from: 'system', time: '10:20', text: 'Вітаємо в службі підтримки Ideal Price!' },
            { id: 2, from: 'them', time: '10:22', text: 'Ваше замовлення №788107157 передано у службу доставки.' }
        ]
    },
    {
        id: 'marione', seller: 'MarioOne', date: '04.10.2024', orderNum: '784415531',
        messages: [
            { id: 1, from: 'system', time: '09:05', text: 'Дякуємо за замовлення в MarioOne!' },
            { id: 2, from: 'them', time: '09:10', text: 'Товар вже на складі, очікуйте відправку.' }
        ]
    },
    {
        id: 'yourfriend', seller: 'YouFriend', date: '03.02.2024', orderNum: '784415530',
        messages: [
            { id: 1, from: 'system', time: '14:00', text: 'Вітаємо в службі підтримки YouFriend!' },
            { id: 2, from: 'them', time: '14:05', text: 'Ваше замовлення обробляється.' }
        ]
    },
    {
        id: 'venom758240163', seller: 'Venom', date: '12.08.2023', orderNum: '758240163',
        messages: [
            { id: 1, from: 'system', time: '10:30', text: 'Вітаємо в службі підтримки Venom!' },
            { id: 2, from: 'them', time: '10:35', text: 'Ваше замовлення №758240163 підтверджено та готується до відправки.' }
        ]
    },
    {
        id: 'venom758068480', seller: 'Venom', date: '02.12.2023', orderNum: '758068480',
        messages: [
            { id: 1, from: 'system', time: '10:30', text: 'Вітаємо в службі підтримки Venom!' },
            {
                id: 2, from: 'them', time: '10:32', text:
                    `Шановний (-а), ПІБ!\n\nВітаємо! Ваша заявка (№ 758068480) для продавця Venom прийнята.\nЗагальні дані по заявці:\nВсього товарів: 1\n1. Фігурка "Веном" (світлові та звукові ефекти), висота 30 см V-Toy\nКількість: 1\nЦіна: 495.00 грн.\nСума: 495 грн.\nВсього: 495.00 грн.\n\nДякуємо за Вашу заявку. Продавець Venom зв'яжеться з Вами для підтвердження.\n\nЗ повагою, команда Froggy Place`
            }
        ]
    },
    {
        id: 'printini', seller: 'PRINTINI', date: '02.12.2022', orderNum: '710559956',
        messages: [
            { id: 1, from: 'system', time: '11:00', text: 'Вітаємо в службі підтримки PRINTINI!' },
            { id: 2, from: 'them', time: '11:05', text: 'Ваше замовлення №710559956 виконано.' }
        ]
    }
];

export default function MessagePage() {
    const { customer } = useAuthStore();
    const navigate = useNavigate();

    const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);
    const [activeConvId, setActiveConvId] = useState(INITIAL_CONVERSATIONS[3]?.id || null);
    const [inputText, setInputText] = useState("");

    const chatScrollRef = useRef(null);
    const activeConv = conversations.find(c => c.id === activeConvId);

    useEffect(() => {
        if (chatScrollRef.current) {
            chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
        }
    }, [activeConvId, conversations]);

    const handleSendMessage = () => {
        if (!inputText.trim() || !activeConvId) return;
        const now = new Date();
        const time = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

        const newMessage = { id: Date.now(), from: 'me', time, text: inputText.trim() };

        setConversations(prev => prev.map(conv =>
            conv.id === activeConvId ? { ...conv, messages: [...conv.messages, newMessage] } : conv
        ));
        setInputText("");
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const handleClearChat = () => {
        setConversations(prev => prev.map(conv =>
            conv.id === activeConvId ? { ...conv, messages: [] } : conv
        ));
    };

    const handleDeleteChat = (targetId, e) => {
        if (e) e.stopPropagation();
        const updated = conversations.filter(c => c.id !== targetId);
        setConversations(updated);
        if (activeConvId === targetId) {
            setActiveConvId(updated[0]?.id || null);
        }
    };

    const navItems = [
        { name: "Профіль і ім'я", path: "/profile", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg> },
        { name: "Бонусний рахунок", path: "/bonus", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" /></svg> },
        { name: "Замовлення", path: "/orders", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg> },
        { name: "Листування", path: "/messages", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>, isActive: true },
        { name: "Пропозиції", path: "/offers", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg> },
        { name: "Кошик", path: "/cart", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" /></svg> },
        { name: "Списки бажань", path: "/wishlist", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg> },
        { name: "Порівняння", path: "/compare", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg> },
        { name: "Сервіс", path: "/service", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><circle cx="12" cy="12" r="3" /></svg> },
        { name: "Переглянуті товари", path: "/viewed", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
        { name: "Участь в акціях", path: "/promotions", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M20.59 13.41L12 22l-8.59-8.59A2 2 0 013 12V6a3 3 0 013-3h6a2 2 0 011.41.59l7.18 7.18a2 2 0 010 2.83z" /></svg> },
        { name: "Відгуки", path: "/reviews", icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg> }
    ];

    if (!customer) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-[#f5f5f5]">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Ви не авторизовані</h2>
                <button onClick={() => navigate("/login")} className="bg-[#42b44d] text-white px-6 py-2 rounded-xl text-[14px] font-semibold hover:bg-[#39a343] transition">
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
                            <p className="text-[12px] font-semibold text-gray-800 truncate">Привіт, {customer.firstName || "ім'я"}</p>
                            <p className="text-[11px] text-gray-400 truncate">{customer.email || 'test124@gmail.com'}</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                        <nav>
                            {navItems.map((item, index) => {
                                const isActive = item.name === "Листування";
                                return (
                                    <Link
                                        key={index}
                                        to={item.path}
                                        className={`flex items-center justify-between px-3.5 py-2.5 border-b border-gray-50 transition ${isActive ? 'bg-[#eafbef] text-[#2bb35a] font-semibold' : 'hover:bg-[#f3f4f6] hover:text-[#42b44d]'
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className={isActive ? 'text-[#2bb35a]' : 'text-gray-500'}>{item.icon}</span>
                                            <span className="text-[13px]">{item.name}</span>
                                        </div>
                                        <svg className="w-3 h-3 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                </aside>

                {/* ====== ГОЛОВНИЙ КОНТЕНТ ====== */}
                <main className="flex-1 flex flex-col gap-4 min-w-0">

                    {/* Telegram promo banner */}
                    <div className="bg-[#eef6ff] border border-[#d3e6fb] rounded-2xl p-4 flex items-center gap-3">
                        <div className="w-9 h-9 bg-[#2aabee] rounded-full flex items-center justify-center shrink-0">
                            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M21.6 3.6L2.9 10.9c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.2-2.1 4.6 3.4c.8.5 1.4.2 1.6-.7l3-14.1c.3-1.2-.4-1.7-1.5-1.2zM8.6 13.6l9-5.7c.4-.3.8-.1.5.2l-7.4 6.7-.3 3.1-1.5-4.3z" />
                            </svg>
                        </div>
                        <p className="text-[13px] text-gray-700 flex-1">Отримуйте сповіщення про замовлення та спілкуйтесь з Froggyplace у нашому Telegram-боті</p>
                        <button className="bg-[#42b44d] text-white text-[12px] font-semibold px-5 py-2 rounded-full hover:bg-[#39a343] transition shrink-0">Підписатись</button>
                    </div>

                    <h1 className="text-lg font-semibold mt-1">Листування з продавцями</h1>

                    {/* Messenger card */}
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex h-[560px]">

                        {/* Conversations list */}
                        <div className="w-[280px] shrink-0 border-r border-gray-200 overflow-y-auto">
                            <div className="flex flex-col">
                                {conversations.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center text-center px-4 py-10 text-gray-500">
                                        <div className="text-[24px]">🐸</div>
                                        <p className="text-[12px] font-semibold text-gray-700 mt-3">Поки що немає чатів</p>
                                        <p className="text-[11px] text-gray-400 mt-1">Ваші листи з продавцями з'являться тут.</p>
                                    </div>
                                ) : (
                                    conversations.map(c => (
                                        <div
                                            key={c.id}
                                            onClick={() => setActiveConvId(c.id)}
                                            className={`px-4 py-3 border-b border-gray-50 transition cursor-pointer hover:bg-[#fafafa] ${c.id === activeConvId ? 'bg-[#eafbef]' : ''}`}
                                        >
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="min-w-0 flex-1">
                                                    <p className={`text-[13px] font-bold ${c.id === activeConvId ? 'text-[#1f7a33]' : 'text-gray-900'}`}>{c.seller}</p>
                                                    <p className="text-[11px] text-gray-500 mt-0.5">{c.date}</p>
                                                    <p className="text-[11px] text-gray-500 mt-0.5">Замовлення №{c.orderNum}</p>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={(e) => handleDeleteChat(c.id, e)}
                                                    className="text-gray-900 hover:text-rose-500 transition text-[16px] leading-none px-1"
                                                    aria-label="Видалити чат"
                                                >
                                                    ×
                                                </button>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Chat panel */}
                        <div className="flex-1 flex flex-col min-w-0">
                            {/* Chat header */}
                            <div className="h-[52px] shrink-0 border-b border-gray-200 px-5 flex items-center justify-between gap-3">
                                <p className="text-[13px] text-gray-800">
                                    Продавець: <span className="font-semibold">{activeConv ? activeConv.seller : '—'}</span>
                                </p>
                                <div className="flex items-center gap-2 shrink-0">
                                    <button
                                        type="button"
                                        onClick={handleClearChat}
                                        className="text-[11px] text-gray-600 hover:text-[#42b44d] transition"
                                    >
                                        Очистити
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => activeConvId && handleDeleteChat(activeConvId)}
                                        className="text-[11px] text-rose-500 hover:text-rose-700 transition"
                                    >
                                        Видалити
                                    </button>
                                </div>
                            </div>

                            {/* Messages */}
                            <div ref={chatScrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
                                {!activeConv || !activeConv.messages || activeConv.messages.length === 0 ? (
                                    <div className="flex h-full items-center justify-center">
                                        <div className="flex flex-col items-center text-center px-4">
                                            <p className="text-[14px] font-semibold text-gray-800">Поки що немає повідомлень</p>
                                            <p className="text-[12px] text-gray-500 mt-1">Тут з'являться ваші листи з продавцем.</p>
                                        </div>
                                    </div>
                                ) : (
                                    activeConv.messages.map(m => {
                                        if (m.from === 'system') {
                                            return (
                                                <div key={m.id} className="flex justify-center">
                                                    <div className="bg-[#eef2f7] text-gray-800 text-[12px] rounded-xl px-4 py-2.5 max-w-[75%] text-center">
                                                        {m.text}
                                                        <div className="text-[10px] text-gray-400 mt-1">{m.time}</div>
                                                    </div>
                                                </div>
                                            );
                                        }
                                        if (m.from === 'me') {
                                            return (
                                                <div key={m.id} className="flex justify-end">
                                                    <div className="bg-[#42b44d] text-white text-[12px] rounded-xl rounded-tr-sm px-4 py-3 max-w-[80%] whitespace-pre-line leading-relaxed">
                                                        {m.text}
                                                        <div className="text-[10px] text-white/80 mt-1.5 text-right">{m.time}</div>
                                                    </div>
                                                </div>
                                            );
                                        }
                                        return (
                                            <div key={m.id} className="flex justify-start">
                                                <div className="bg-[#f1f2f4] text-gray-800 text-[12px] rounded-xl rounded-tl-sm px-4 py-3 max-w-[80%] whitespace-pre-line leading-relaxed">
                                                    {m.text}
                                                    <div className="text-[10px] text-gray-400 mt-1.5 text-right">{m.time}</div>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>

                            {/* Input */}
                            <div className="border-t border-gray-200 px-4 py-3 flex items-center gap-2 shrink-0">
                                <button className="text-gray-400 hover:text-[#42b44d] transition p-1.5 shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M21.44 11.05l-9.19 9.19a5 5 0 01-7.07-7.07l9.19-9.19a3.5 3.5 0 014.95 4.95l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
                                    </svg>
                                </button>
                                <input
                                    type="text"
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Напишіть ваше повідомлення"
                                    className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-2.5 text-[13px] outline-none focus:border-[#42b44d] transition"
                                />
                                <button
                                    type="button"
                                    onClick={handleSendMessage}
                                    className="hover:text-[#42b44d] transition p-1"
                                >
                                    <svg className="w-[19px] h-[19px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M12 19l9-9-9-9-1.414 1.414L17.172 10H3v2h14.172l-6.586 6.586L12 19z" />
                                    </svg>
                                </button>
                                <Link to="/offers" className="hover:text-[#42b44d] transition p-1">
                                    <svg className="w-[19px] h-[19px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}