// src/pages/RegisterPage.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuthStore from "../stores/authStore";

export default function RegisterPage() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");

    const { register, isLoading, error } = useAuthStore();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await register(firstName, lastName, email, password, phoneNumber);
        if (success) {
            navigate("/");
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
            <div className="max-w-md w-full bg-white rounded-2xl border border-gray-100 shadow-xl p-8">

                {/* Заголовок у стилі Froggy Place */}
                <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">Реєстрація</h1>
                </div>

                {/* Перемикач Вхід / Реєстрація */}
                <div className="flex border-b border-gray-200 mb-6">
                    <Link
                        to="/login"
                        className="w-1/2 pb-3 text-center text-gray-400 font-medium hover:text-gray-600 transition-colors"
                    >
                        Вхід
                    </Link>
                    <div className="w-1/2 pb-3 text-center text-[#22c55e] font-semibold border-b-2 border-[#22c55e]">
                        Реєстрація
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Ім'я:</label>
                        <input
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#22c55e] transition-colors text-gray-800"
                            placeholder="Введіть ім'я"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Прізвище:</label>
                        <input
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#22c55e] transition-colors text-gray-800"
                            placeholder="Введіть прізвище"
                        />
                    </div>

                    {/* Поле Email (як ви просили замість телефона вище) */}
                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Email:</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#22c55e] transition-colors text-gray-800"
                            placeholder="example@gmail.com"
                        />
                    </div>

                    {/* Поле Номер телефону */}
                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Номер телефону:</label>
                        <input
                            type="tel"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#22c55e] transition-colors text-gray-800"
                            placeholder="+380..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Пароль:</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#22c55e] transition-colors text-gray-800"
                            placeholder="••••••••"
                        />
                    </div>

                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-3.5 bg-[#22c55e] hover:bg-[#16a34a] text-white font-medium rounded-xl shadow-lg shadow-green-600/20 transition-all duration-200 disabled:opacity-50 mt-2"
                    >
                        {isLoading ? "Реєстрація..." : "Створити акаунт"}
                    </button>
                </form>

                <p className="text-xs text-gray-400 text-center mt-4">
                    Продовжуючи, ви підтверджуєте, що згодні увійти до облікового запису Froggy Place та надаєте згоду на обробку персональних даних.
                </p>

                <div className="relative flex py-4 items-center">
                    <div className="flex-grow border-t border-gray-200"></div>
                    <span className="flex-shrink mx-4 text-gray-400 text-xs">або увійдіть за допомогою</span>
                    <div className="flex-grow border-t border-gray-200"></div>
                </div>

                <div className="space-y-2.5">
                    <button type="button" className="w-full flex items-center justify-center py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
                        Продовжити через Apple
                    </button>
                    <button type="button" className="w-full flex items-center justify-center py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
                        Продовжити через Google
                    </button>
                    <button type="button" className="w-full flex items-center justify-center py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
                        Продовжити через Facebook
                    </button>
                </div>
            </div>
        </div>
    );
}