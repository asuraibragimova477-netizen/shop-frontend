// src/pages/AboutPage.jsx
import { Link, useLocation } from "react-router-dom";

export default function AboutPage() {
    const location = useLocation();

    // Список посилань для бокового меню (сайдбару)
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
        { path: "/bonus-centers", label: "Бонусні центри" },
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

    return (
        <div className="bg-[#f6f8fa] min-h-screen py-8">
            <div className="w-full max-w-[1320px] mx-auto px-4 flex flex-col lg:flex-row gap-8">

                {/* САЙДБАР (Бокове меню) */}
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

                {/* ГОЛОВНИЙ КОНТЕНТ (Про нас) */}
                <main className="flex-1 bg-white rounded-2xl shadow-sm p-6 md:p-10">
                    <h1 className="text-[32px] font-bold text-gray-900 mb-8">Про нас</h1>

                    {/* Секція: Ласкаво просимо */}
                    <section className="mb-10">
                        <h2 className="text-[22px] font-bold text-gray-900 mb-4">Ласкаво просимо до Froggy Place</h2>
                        <div className="text-[15px] text-gray-600 leading-[1.8] space-y-4">
                            <p>Froggy Place — це маркетплейс для тих, хто любить купувати розумно. Ми створили місце, де можна знайти потрібні товари, порівняти пропозиції та обрати найвигідніший варіант без довгих пошуків.</p>
                            <p>Наша жабка стала символом економних покупок. Вона нагадує просту істину: якщо переплачувати, то потім може «душити жаба». Тому ми робимо все, щоб ваші покупки були вигідними, зручними та приносили задоволення.</p>
                        </div>
                    </section>

                    {/* Великий сірий блок з логотипом */}
                    <div className="bg-[#f5f6f8] rounded-3xl p-10 flex flex-col items-center justify-center mb-10 min-h-[300px]">
                        <img src="/img/Group 90.png" alt="Froggy Place Logo" className="h-24 md:h-32 object-contain" />
                    </div>

                    {/* Секція: Наша місія */}
                    <section className="mb-10">
                        <h3 className="text-[22px] font-bold text-gray-900 mb-3">Наша місія</h3>
                        <p className="text-[#39a343] font-semibold text-[16px] mb-2">Допомагати людям знаходити найкращі пропозиції та купувати впевнено.</p>
                        <p className="text-[15px] text-gray-600 leading-[1.8]">Ми прагнемо створити платформу, де покупець завжди почувається комфортно: легко знаходить потрібний товар, бачить чесну інформацію та отримує якісний сервіс.</p>
                    </section>

                    {/* Секція: Чому саме жабка? (Зелений блок) */}
                    <section className="bg-[#f4fbf5] rounded-3xl p-6 md:p-8 mb-10">
                        <h3 className="text-[22px] font-bold text-gray-900 mb-4">Чому саме жабка?</h3>
                        <p className="text-[15px] text-gray-700 mb-6">Жабка Froggy — стоїть на варті ваших грошей і завжди шукає найкращі пропозиції.</p>
                        <ul className="space-y-4 text-[15px] text-gray-700">
                            <li className="flex items-center gap-3">
                                <span className="text-[20px]">🐸</span>
                                <span><strong>Допомагає знаходити</strong> вигідні ціни</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-[20px]">🐸</span>
                                <span><strong>Нагадує</strong> купувати розумно</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-[20px]">🐸</span>
                                <span><strong>Робить шопінг</strong> трохи веселішим</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-[20px]">🐸</span>
                                <span><strong>Символізує нашу головну ідею</strong> — «Купуй у нас, щоб жаба не душила»</span>
                            </li>
                        </ul>
                    </section>

                    {/* Секція: Наші цінності */}
                    <section className="mb-10">
                        <h3 className="text-[22px] font-bold text-gray-900 mb-6">Наші цінності</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="bg-[#f5f6f8] rounded-2xl p-6">
                                <h4 className="font-bold text-gray-900 mb-2">Вигода</h4>
                                <p className="text-[14px] text-gray-600">Хороші покупки не повинні коштувати зайвого.</p>
                            </div>
                            <div className="bg-[#f5f6f8] rounded-2xl p-6">
                                <h4 className="font-bold text-gray-900 mb-2">Довіра</h4>
                                <p className="text-[14px] text-gray-600">Ми цінуємо чесність і прозорість у всьому.</p>
                            </div>
                            <div className="bg-[#f5f6f8] rounded-2xl p-6">
                                <h4 className="font-bold text-gray-900 mb-2">Зручність</h4>
                                <p className="text-[14px] text-gray-600">Менше кліків, більше задоволення від результату.</p>
                            </div>
                            <div className="bg-[#f5f6f8] rounded-2xl p-6">
                                <h4 className="font-bold text-gray-900 mb-2">Розвиток</h4>
                                <p className="text-[14px] text-gray-600">Щодня покращуємо платформу для покупців і продавців.</p>
                            </div>
                        </div>
                    </section>

                    {/* Секція: Froggy Place сьогодні */}
                    <section className="mb-10">
                        <h3 className="text-[22px] font-bold text-gray-900 mb-4">Froggy Place сьогодні</h3>
                        <div className="text-[15px] text-gray-600 leading-[1.8] space-y-4">
                            <p>Ми будуємо не просто магазин, а цілу екосистему вигідних покупок. Тут зустрічаються покупці, які хочуть заощаджувати, і продавці, які готові запропонувати свої найкращі товари.</p>
                            <p className="font-bold text-gray-900">І поки інші шукають, де дешевше, наша жабка вже знайшла це місце для вас. 💚 🐸</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                            <div className="bg-[#f5f6f8] rounded-3xl p-6 md:p-8 flex flex-col justify-between">
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-3 text-[17px]">Зручна доставка</h4>
                                    <p className="text-[14px] text-gray-600 leading-relaxed mb-6">Ми знаємо, що знайти товар — це лише половина справи. Тому Froggy Place співпрацює з надійними службами доставки по всій Україні, щоб ваші замовлення прибували швидко та безпечно. Від великого міста до маленького селища — ми допомагаємо доставляти покупки туди, де вони потрібні.</p>
                                </div>
                                <Link to="/delivery" className="text-[#39a343] text-[14px] font-semibold flex items-center gap-1.5 hover:underline w-max">
                                    Доставка та оплата
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path></svg>
                                </Link>
                            </div>
                            <div className="bg-[#f5f6f8] rounded-3xl p-6 md:p-8 flex flex-col justify-between">
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-3 text-[17px]">Повернення та підтримка</h4>
                                    <p className="text-[14px] text-gray-600 leading-relaxed mb-6">Якщо товар не підійшов або виникли питання щодо замовлення, наша команда підтримки завжди готова допомогти. Ми прагнемо зробити покупки на Froggy Place максимально комфортними та прозорими для кожного нашого користувача.</p>
                                </div>
                                <Link to="/returns" className="text-[#39a343] text-[14px] font-semibold flex items-center gap-1.5 hover:underline w-max">
                                    Умови повернення
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"></path></svg>
                                </Link>
                            </div>
                        </div>
                    </section>

                    {/* Секція: Чекаємо саме на вас! */}
                    <section className="text-center py-8">
                        <h3 className="text-[24px] font-bold text-gray-900 mb-3">Чекаємо саме на вас!</h3>
                        <p className="text-[15px] text-gray-600 mb-4">Приєднуйтеся до тисяч покупців, які вже обирають вигідний шопінг разом із Froggy Place.</p>
                        <p className="font-bold text-gray-900 text-[16px] mb-8">Купуй у нас, щоб жаба не душила.</p>

                        <Link to="/catalog" className="inline-flex items-center justify-center bg-[#39a343] text-white font-semibold text-[15px] px-8 py-3.5 rounded-full hover:bg-[#328f3a] transition shadow-sm">
                            Стрибнути до покупок
                        </Link>
                    </section>
                </main>
            </div>
        </div>
    );
}