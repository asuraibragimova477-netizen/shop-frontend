// src/pages/LoginPage.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuthStore from "../stores/authStore";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { login, isLoading, error } = useAuthStore();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await login(email, password);
        if (success) {
            navigate("/");
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
            <div className="max-w-md w-full bg-white rounded-2xl border border-gray-100 shadow-xl p-8">

                {/* Заголовок */}
                <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-900">Вхід в особистий кабінет</h1>
                </div>

                {/* Перемикач Вхід / Реєстрація (обидва елементи клікабельні) */}
                <div className="flex border-b border-gray-200 mb-6">
                    <div className="w-1/2 pb-3 text-center text-[#22c55e] font-semibold border-b-2 border-[#22c55e]">
                        Вхід
                    </div>
                    <Link
                        to="/register"
                        className="w-1/2 pb-3 text-center text-gray-400 font-medium hover:text-gray-600 transition-colors"
                    >
                        Реєстрація
                    </Link>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Email:</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="example@gmail.com"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#22c55e] transition-colors text-gray-800"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600 mb-1">Пароль:</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#22c55e] transition-colors text-gray-800"
                        />
                    </div>

                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-3.5 bg-[#22c55e] hover:bg-[#16a34a] text-white font-medium rounded-xl shadow-lg shadow-green-600/20 transition-all duration-200 disabled:opacity-50 mt-2 cursor-pointer"
                    >
                        {isLoading ? "Завантаження..." : "Увійти"}
                    </button>
                </form>

                {/* Текст угоди */}
                <p className="text-xs text-gray-400 text-center mt-4">
                    Продовжуючи, ви підтверджуєте, що згодні увійти до облікового запису Froggy Place та надаєте згоду на обробку персональних даних.
                </p>

                {/* Розділювач */}
                <div className="relative flex py-4 items-center">
                    <div className="flex-grow border-t border-gray-200"></div>
                    <span className="flex-shrink mx-4 text-gray-400 text-xs">або увійдіть за допомогою</span>
                    <div className="flex-grow border-t border-gray-200"></div>
                </div>

                {/* Кнопки соцмереж */}
                <div className="space-y-2.5">
                    <button type="button" className="w-full flex items-center justify-center gap-3 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700 cursor-pointer">
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.15c.62-.75 1.04-1.79.93-2.83-.92.04-2.03.62-2.69 1.37-.58.67-1.09 1.74-.95 2.78 1.03.08 2.09-.53 2.71-1.32z" /></svg>
                        Продовжити через Apple
                    </button>
                    <button type="button" className="w-full flex items-center justify-center gap-3 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700 cursor-pointer">
                        <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z" /><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.19v3.15C3.17 21.32 7.24 24 12 24z" /><path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.19C.43 8.12 0 9.87 0 12s.43 3.88 1.19 5.42l4.09-3.15z" /><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.24 0 3.17 2.68 1.19 6.58l4.09 3.15c.95-2.83 3.6-4.98 6.72-4.98z" /></svg>
                        Продовжити через Google
                    </button>
                    <button type="button" className="w-full flex items-center justify-center gap-3 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700 cursor-pointer">
                        <svg className="w-5 h-5 fill-[#1877F2]" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                        Продовжити через Facebook
                    </button>
                </div>
            </div>
        </div>
    );
}