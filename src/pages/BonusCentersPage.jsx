// src/pages/BonusCentersPage.jsx
import { Link, useLocation } from "react-router-dom";

export default function BonusCentersPage() {
    const location = useLocation();

    // Список посилань для бокового меню (сайдбару)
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
                    <h1 className="text-[28px] md:text-[32px] font-extrabold text-gray-900 mb-6">
                        Бонусний рахунок Froggy
                    </h1>

                    <h2 className="text-[20px] md:text-[24px] font-extrabold text-gray-900 mb-3">
                        Про бонусний рахунок
                    </h2>
                    <p className="text-gray-700 text-[14px] leading-relaxed mb-2">
                        Отримуйте ще більше переваг, коли купуєте на Froggy Place. Накопичуйте бонусні гривні та використовуйте їх для отримання знижок до 99% на покупку товару!
                    </p>
                    <p className="text-gray-700 text-[14px] leading-relaxed mb-6">
                        Легко накопичити, зручно використати!
                    </p>

                    <div className="bg-yellow-100 border border-yellow-200 rounded-2xl px-6 py-5 mb-10 flex items-center gap-4 max-w-[400px] mx-auto">
                        <div className="w-16 h-16 flex items-center justify-center shrink-0">
                            <img src="/img/Vector.png" alt="Coin icon" />
                        </div>
                        <p className="text-gray-800 text-[16px] font-semibold">1 Froggy Coin ₴ = 1 гривня знижки</p>
                    </div>

                    <h2 className="text-[20px] md:text-[24px] font-extrabold text-gray-900 mb-4">
                        Як активувати бонусний рахунок
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                        <div className="bg-white rounded-2xl border border-gray-300 shadow-sm p-5">
                            <h3 className="font-bold text-gray-900 text-[15px] mb-3">Якщо ви новий користувач сайту</h3>
                            <ul className="text-gray-700 text-[13.5px] leading-relaxed space-y-1.5 list-disc list-inside mb-4">
                                <li>Зареєструйтесь на Froggy Place</li>
                                <li>Ваш бонусний рахунок буде активовано автоматично</li>
                            </ul>
                            <Link
                                to="/profile"
                                className="inline-block bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-6 py-2.5 rounded-full transition shadow-md text-[13px]"
                            >
                                Зареєструватись
                            </Link>
                        </div>
                        <div className="bg-white rounded-2xl border border-gray-300 shadow-sm p-5">
                            <h3 className="font-bold text-gray-900 text-[15px] mb-3">Якщо ви авторизований користувач</h3>
                            <p className="text-gray-700 text-[13.5px] leading-relaxed mb-3">Підтвердіть ваш номер телефону.</p>
                            <div className="bg-gray-50 border border-gray-100 rounded-xl px-3 py-2 mb-4">
                                <p className="text-gray-400 text-[11.5px] leading-relaxed">
                                    Для активації рахунку введіть номер телефону, який ви вказали при реєстрації, та підтвердіть його кодом із SMS.
                                </p>
                            </div>
                            <span
                                className="inline-block bg-[#42b44d] text-white font-semibold px-6 py-2.5 rounded-full shadow-md text-[13px] cursor-default"
                            >
                                Активний рахунок
                            </span>
                        </div>
                    </div>

                    <h2 className="text-[20px] md:text-[24px] font-extrabold text-gray-900 mb-3">
                        Як накопичувати Froggy Coins
                    </h2>
                    <p className="text-gray-700 text-[14px] leading-relaxed mb-1">
                        Отримуйте Froggy Coins за покупки, відгуки на сайті.
                    </p>
                    <p className="text-gray-700 text-[14px] leading-relaxed mb-8">
                        Бонусні гривні нараховуються, тільки якщо ви авторизовані на сайті і ваш бонусний рахунок активовано.
                    </p>

                    <h3 className="text-lg font-extrabold text-gray-900 mb-3">Froggy Coins за покупки</h3>
                    <div className="text-gray-700 text-[13.5px] leading-relaxed space-y-3 mb-8">
                        <p>Купуйте через особистий кабінет товари з позначкою Froggy Coin та автоматично отримуйте бонуси на рахунок.</p>
                        <p>Суму Froggy Coins вказано у картці товару.</p>
                        <p>Froggy Coins нараховуються цілим числом без округлення, не враховуючи цифрові після коми.</p>
                        <p>Сума Froggy Coin для нарахування може змінитись, якщо під час оплати товару ви застосували Froggy Coins чи інші знижки.</p>
                        <p>Froggy Coins, нараховані за товар, анулюються, якщо ви не забрали замовлення, відмовилися від нього чи оформили повернення товару.</p>
                    </div>

                    <h3 className="text-lg font-extrabold text-gray-900 mb-3">Froggy Coins за відгуки на сайті</h3>
                    <div className="text-gray-700 text-[13.5px] leading-relaxed space-y-3 mb-8">
                        <p>Шукайте позначку Froggy Coins у блоці «Відгуки покупців» картки товару. Там буде вказано суму Froggy Coins за відгук.</p>
                        <p>Нарахування відбувається, якщо ви:</p>
                        <ul className="list-disc list-inside space-y-1">
                            <li>придбали товар, до якого залишаєте відгук;</li>
                            <li>відгук є унікальним;</li>
                            <li>містите корисну інформацію про товар;</li>
                            <li>відгук не дублює інші коментарі та не містите фото.</li>
                        </ul>
                        <p>За 1 місяць враховується не більше 10 відгуків від користувача.</p>
                        <p>Період нарахування — протягом 4 днів після публікації відгуку на сайті.</p>
                        <p>Усю інформацію про нарахування/анулювання відстежуйте в особистому кабінеті.</p>
                    </div>

                    <h2 className="text-[20px] md:text-[24px] font-extrabold text-gray-900 mb-3">
                        Умови застосування Froggy Coins
                    </h2>
                    <p className="text-gray-700 text-[14px] leading-relaxed mb-8">
                        Froggy Coins на купівлю товару стають доступні через 15-й день з моменту виконання замовлення. До цього ви бачите їх неактивні і використати їх для оплати своїх покупок.
                    </p>

                    <h2 className="text-[20px] md:text-[24px] font-extrabold text-gray-900 mb-3">
                        Термін дії
                    </h2>
                    <p className="text-gray-700 text-[14px] leading-relaxed mb-10">
                        Термін дії Froggy Coins — 180 днів з дати активації. Після закінчення 180 днів невикористані бонусні гривні анулюються. Термін дії Froggy Coins, нарахованих за відгуками чи іншими спецпропозиціями, може бути змінено відповідно до умов акції.
                    </p>

                    <div className="bg-yellow-100 border border-yellow-200 rounded-2xl px-4 py-6 text-center flex flex-col items-center gap-4 mb-8 max-w-xl mx-auto">
                        <h3 className="text-xl font-extrabold text-gray-900">Накопичуйте бонуси</h3>
                        <p className="text-gray-900 text-[16px]">та використовуйте їх як знижку під час оплати своїх покупок</p>
                        <Link
                            to="/profile"
                            className="inline-block bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-8 py-3 rounded-full transition shadow-md text-sm"
                        >
                            Отримати бонуси
                        </Link>
                    </div>
                </main>
            </div>
        </div>
    );
}