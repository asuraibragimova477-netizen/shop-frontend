import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useOrderStore from "../stores/orderStore";
import useAuthStore from "../stores/authStore";

const navItems = [
    { name: "Профіль і ім'я", path: "/profile", icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></>, isActive: false },
    { name: "Бонусний рахунок", path: "/bonus", icon: <><circle cx="12" cy="12" r="9" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" /></>, isActive: false },
    { name: "Замовлення", path: "/orders", icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></>, isActive: true },
    { name: "Листування", path: "/messages", icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></>, isActive: false },
    { name: "Пропозиції", path: "/offers", icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></>, isActive: false },
    { name: "Кошик", path: "/cart", icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" /></>, isActive: false },
    { name: "Списки бажань", path: "/wishlist", icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></>, isActive: false },
    { name: "Порівняння", path: "/compare", icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></>, isActive: false },
    { name: "Сервіс", path: "/service", icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><circle cx="12" cy="12" r="3" /></>, isActive: false },
    { name: "Переглянуті товари", path: "/viewed", icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></>, isActive: false },
    { name: "Участь в акціях", path: "/promotions", icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M20.59 13.41L12 22l-8.59-8.59A2 2 0 013 12V6a3 3 0 013-3h6a2 2 0 011.41.59l7.18 7.18a2 2 0 010 2.83z" /><circle cx="7.5" cy="7.5" r="1.2" fill="currentColor" stroke="none" /></>, isActive: false },
    { name: "Відгуки", path: "/reviews", icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></>, isActive: false },
];

export default function OrdersPage() {
    const { orders, isLoading, fetchMyOrders } = useOrderStore();
    const { customer } = useAuthStore();
    const [searchQuery, setSearchQuery] = useState("");
    const [expandedOrders, setExpandedOrders] = useState({});
    const [localOrders, setLocalOrders] = useState([]);

    useEffect(() => {
        fetchMyOrders();
    }, [fetchMyOrders]);

    useEffect(() => {
        if (orders) {
            setLocalOrders(orders);
        }
    }, [orders]);

    const toggleOrder = (orderId) => {
        setExpandedOrders((prev) => ({ ...prev, [orderId]: !prev[orderId] }));
    };

    const removeOrder = (orderId) => {
        setLocalOrders((prev) => prev.filter(o => o.id !== orderId));
    };

    const filteredOrders = localOrders.filter((order) => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return true;
        const orderIdStr = order.id ? order.id.toString().toLowerCase() : "";
        const itemsList = order.items || order.products || order.orderItems || [];
        const hasMatchingItem = itemsList.some(it => (it.name || it.title || "").toLowerCase().includes(q));
        return orderIdStr.includes(q) || hasMatchingItem;
    });

    const fmtPrice = (n) => (n ? n.toLocaleString('uk-UA') + ' ₴' : '0 ₴');

    const getStatusClass = (status) => {
        if (status === "Виконано" || status === "completed" || status === "done") return "text-[#2bb35a]";
        if (status === "В дорозі" || status === "transit" || status === "shipping" || status === "Pending") return "text-[#f59e0b]";
        if (status === "Скасовано" || status === "canceled") return "text-[#ef4444]";
        return "text-[#2bb35a]";
    };

    return (
        <div className="bg-[#f5f5f5] min-h-screen pb-10 text-sm text-gray-800 font-sans">
            <div className="max-w-[1320px] mx-auto px-4 py-4 flex gap-4 items-start">

                {/* ====== LEFT SIDEBAR NAV ====== */}
                <aside className="w-[230px] shrink-0 hidden lg:flex flex-col gap-2">
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#42b44d] rounded-full flex items-center justify-center text-white font-bold text-[15px] shrink-0">
                            {customer?.firstName ? customer.firstName.charAt(0).toUpperCase() : 'T'}
                        </div>
                        <div className="min-w-0">
                            <p className="text-[12px] font-semibold text-gray-800 truncate">Привіт, {customer?.firstName || "ім'я"}</p>
                            <p className="text-[11px] text-gray-400 truncate">{customer?.email || "test124@gmail.com"}</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                        <nav>
                            {navItems.map((item, index) => (
                                <Link
                                    key={index}
                                    to={item.path || "#"}
                                    className={`flex items-center justify-between px-3.5 py-2.5 border-b border-gray-50 transition ${item.isActive ? "bg-[#eafbef] text-[#2bb35a] font-semibold" : "text-gray-600 hover:bg-[#f3f4f6]"
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <svg className={`w-4 h-4 ${item.isActive ? 'text-[#2bb35a]' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            {item.icon}
                                        </svg>
                                        <span className="text-[13px]">{item.name}</span>
                                    </div>
                                    <svg className={`w-3 h-3 ${item.isActive ? 'text-[#2bb35a]' : 'text-gray-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            ))}
                        </nav>
                    </div>
                </aside>

                {/* ====== MAIN CONTENT ====== */}
                <main className="flex-1 flex flex-col gap-4 min-w-0">

                    <div className="bg-[#fffdf2] border border-[#f4e9b5] rounded-2xl p-4 flex items-center gap-4">
                        <img src="img/happy_frog.png" alt="Happy Frog" className="w-20 h-20 shrink-0 object-contain" />
                        <div className="flex flex-col items-stretch gap-2.5 w-full max-w-3xl">
                            <p className="text-[15px] text-gray-700 w-full">
                                Отримуйте електронні чеки, гарантійні талони і персональну вигоду додавши свою електронну пошту!
                            </p>
                            <div className="flex items-center gap-2 w-full">
                                <input type="email" placeholder="Email"
                                    className="flex-1 border border-gray-200 rounded-md px-3 py-1 text-[12px] focus:outline-none focus:border-[#42b44d] transition placeholder:text-gray-400" />
                                <button className="bg-white border border-gray-200 text-gray-600 text-[12px] font-semibold px-3.5 py-1 rounded-md hover:border-[#42b44d] hover:text-[#42b44d] transition shrink-0">
                                    Додати
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="w-full rounded-2xl overflow-hidden flex items-center justify-center">
                        <img src="img/Frame 2439.png" alt="App Promo" className="w-full h-auto object-contain" />
                    </div>

                    <h1 className="text-lg font-semibold mt-1">Замовлення</h1>

                    <div className="flex items-center gap-2">
                        <div className="relative flex-1 flex items-center bg-white border border-gray-300 rounded-full pl-3 pr-1 py-0.5 shadow-sm h-9 focus-within:border-[#42b44d] transition overflow-hidden">
                            <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Пошук за номером замовлення або товаром..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-transparent text-xs text-gray-700 px-2 outline-none placeholder-gray-400"
                            />
                            <button className="bg-[#42b44d] text-white text-[11px] font-medium px-6 h-7 rounded-full hover:bg-[#39a343] transition shrink-0 shadow-sm">
                                Знайти
                            </button>
                        </div>
                        <select className="border border-gray-300 rounded-full text-xs px-4 py-2 h-9 bg-white text-gray-600 focus:outline-none focus:border-[#42b44d] transition shrink-0">
                            <option>За весь час</option>
                            <option>За останній місяць</option>
                            <option>За останні 3 місяці</option>
                            <option>За останній рік</option>
                        </select>
                    </div>

                    <div className="flex flex-col gap-2.5">
                        {isLoading ? (
                            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center text-gray-500">
                                Завантаження замовлень...
                            </div>
                        ) : filteredOrders.length === 0 ? (
                            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center">
                                <div className="flex flex-col items-center gap-3">
                                    <p className="text-[28px] font-semibold text-gray-800">Порожньо</p>
                                    <img src="img/sad_frog.png" alt="Froggy Place" className="w-64 h-64 object-contain" />
                                    <p className="text-sm text-gray-800">Ви ще нічого не замовляли</p>
                                </div>
                            </div>
                        ) : (
                            filteredOrders.map((order) => {
                                const isOpen = !!expandedOrders[order.id];
                                // Перевіряємо різні можливі ключі, куди бекенд може складати товари
                                const itemsArray = order.items || order.products || order.orderItems || [];
                                const total = itemsArray.reduce((s, it) => s + (it.qty || it.quantity || 1) * (it.price || 0), order.totalPrice || order.total || 0);

                                return (
                                    <div key={order.id} className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition hover:border-[#42b44d]">
                                        <div className="flex items-center gap-2 px-4 py-3.5">
                                            <button
                                                onClick={() => toggleOrder(order.id)}
                                                className="flex-1 flex items-center justify-between text-left focus:outline-none"
                                            >
                                                <div>
                                                    <p className="text-[13px] font-semibold text-gray-900">
                                                        № {order.id} від {order.date || order.createdAt ? new Date(order.date || order.createdAt).toLocaleDateString('uk-UA', { day: 'numeric', month: 'long', year: 'numeric' }) : 'нещодавно'}
                                                    </p>
                                                    <p className={`text-[12px] mt-0.5 font-medium ${getStatusClass(order.status)}`}>
                                                        {order.status || 'Виконано'}
                                                    </p>
                                                </div>
                                                <svg className={`w-4 h-4 text-gray-400 shrink-0 transform transition-transform duration-250 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </button>
                                            <button
                                                onClick={() => removeOrder(order.id)}
                                                className="text-gray-400 hover:text-[#42b44d] transition text-lg leading-none p-1 shrink-0"
                                                aria-label="Видалити замовлення"
                                            >
                                                ✕
                                            </button>
                                        </div>

                                        <div className={`px-4 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[400px] opacity-100 pb-3' : 'max-h-0 opacity-0'}`}>
                                            <div className="border-t border-gray-100 pt-3 pb-4 space-y-2">
                                                {itemsArray.length > 0 ? (
                                                    itemsArray.map((it, idx) => {
                                                        const qty = it.qty || it.quantity || 1;
                                                        const price = it.price || 0;
                                                        return (
                                                            <div key={idx} className="flex items-center justify-between text-[12px] text-gray-600">
                                                                <span>{it.name || it.title || 'Товар'} × {qty}</span>
                                                                <span className="font-medium text-gray-800">{fmtPrice(qty * price)}</span>
                                                            </div>
                                                        );
                                                    })
                                                ) : (
                                                    <div className="text-[12px] text-gray-500">Деталі товарів відсутні</div>
                                                )}

                                                <div className="flex items-center justify-between text-[13px] font-semibold text-gray-900 pt-2 border-t border-gray-100">
                                                    <span>Разом</span>
                                                    <span>{fmtPrice(total)}</span>
                                                </div>
                                                <div className="flex gap-2 pt-2">
                                                    <button className="flex-1 bg-[#42b44d] text-white text-[12px] font-semibold py-2 rounded-lg hover:bg-[#39a343] transition">Повторити замовлення</button>
                                                    <button className="flex-1 bg-white border border-gray-300 text-gray-700 text-[12px] font-semibold py-2 rounded-lg hover:border-[#42b44d] hover:text-[#42b44d] transition">Деталі</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>

                </main>

            </div>
        </div>
    );
}