import { Link, useLocation } from "react-router-dom";

export default function CreditPage() {
    const location = useLocation();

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
        { path: "/service-centers", label: "Бонусний рахунок Froggy" },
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

    const installmentBanks = [
        { name: "ПриватБанк", logo: "/img/logo_PrivatBank.png", payments: "До 25", monthlyFee: "0,01% річних", oneTimeFee: "Немає", firstPayment: "В день оформлення", license: "№22 від 05.10.2011 р." },
        { name: "monobank", logo: "/img/Monobank_iduos_jwZX_1.svg", payments: "До 25", monthlyFee: "0,000001% річних", oneTimeFee: "Немає", firstPayment: "В день оформлення", license: "№92 від 10.10.2011 р." },
        { name: "abank", logo: "/img/abank.png", payments: "До 25", monthlyFee: "0,00001% річних", oneTimeFee: "Немає", firstPayment: "В день оформлення", license: "№15 від 26.10.2011 р." },
        { name: "ТАСКОМБАНК", logo: "/img/tac.png", payments: "До 25", monthlyFee: "0,0031% річних", oneTimeFee: "Немає", firstPayment: "В день оформлення", license: "№84 від 25.10.2011 р." },
        { name: "sense bank", logo: "/img/sence_bank.png", payments: "До 24", monthlyFee: "0,01% річних", oneTimeFee: "Немає", firstPayment: "Через місяць", license: "№61 від 01.12.2022 р." },
        { name: "ПУМБ", logo: "/img/pumb.png", payments: "До 24", monthlyFee: "0,00001% річних", oneTimeFee: "Немає", firstPayment: "Через місяць", license: "№8 від 06.10.2011 р." },
        { name: "ОЩАДБАНК", logo: "/img/ощад.png", payments: "До 24", monthlyFee: "0,001% річних", oneTimeFee: "Немає", firstPayment: "Через місяць", license: "№148 від 05.10.2011 р." },
        { name: "otpbank", logo: "/img/otpbank.png", payments: "До 24", monthlyFee: "0,0001% річних", oneTimeFee: "Немає", firstPayment: "Через місяць", license: "№191 від 05.10.2011 р." },
        { name: "UKRSIBBANK", logo: "/img/ukrsibbank.png", payments: "До 12", monthlyFee: "0,0001% річних", oneTimeFee: "Немає", firstPayment: "Через місяць", license: "№75 від 03.10.2011 р." },
        { name: "Unex Bank", logo: "/img/unex_bank.png", payments: "До 5", monthlyFee: "0,001% річних", oneTimeFee: "Немає", firstPayment: "Через місяць", license: "№56 від 28.10.2011 р." }
    ];

    return (
        <div className="bg-[#f5f5f5] text-sm text-gray-800 min-h-screen flex flex-col">
            <div className="max-w-[1320px] mx-auto px-4 py-4 flex gap-4 items-start flex-1 w-full">
                {/* Сайдбар */}
                <aside className="w-[242px] bg-white rounded-2xl border border-gray-100 p-4 shadow-sm select-none shrink-0 hidden lg:block">
                    <ul className="flex flex-col gap-1 text-[13px] font-medium text-gray-700">
                        {sidebarLinks.map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className={`block px-3 py-2 rounded-xl transition ${isActive
                                            ? "bg-green-50 text-[#42b44d]"
                                            : "hover:bg-gray-50 hover:text-purple-600"
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </aside>

                {/* Основний контент */}
                <main className="flex-1 min-w-0 lg:min-w-[1230px] bg-transparent">
                    <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-5">
                        Кредитні пропозиції від Froggy Place та партнерів
                    </h1>

                    <p className="text-gray-700 text-[14px] leading-relaxed mb-8">
                        Для купівлі товарів на сайті можна скористатися одним із наступних кредитних рішень:
                    </p>

                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-4">
                        Оплатити частинами від Froggy Place
                    </h2>

                    <p className="text-gray-700 text-[14px] leading-relaxed mb-3">
                        «Оплатити частинами від Froggy Place» — це можливість придбати все необхідне на виплат до 24 місяців без першого внеску та прихованих комісій.
                    </p>
                    <p className="text-gray-700 text-[14px] leading-relaxed mb-3">
                        Оформлення відбувається повністю онлайн відразу на сайті. Банківські картки не потрібні.
                    </p>
                    <p className="text-gray-700 text-[14px] leading-relaxed mb-3">
                        Щоб скористатись послугою необхідно мати застосунок Дія та пройти ідентифікацію особи для отримання індивідуального кредитного ліміту.
                    </p>
                    <p className="text-gray-700 text-[14px] leading-relaxed mb-6">
                        Після оформлення вам буде відкрито рахунок у платіжному сервісі FroggyPay та у банку, що кредитує. Відкриття та утримання рахунків повністю безкоштовні.
                    </p>

                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto mb-10">
                        <table className="w-full text-left border-collapse min-w-[900px]">
                            <thead>
                                <tr className="text-[10px] uppercase tracking-wide text-gray-400 border-b border-gray-100">
                                    <th className="px-5 py-4 font-semibold">Послуга</th>
                                    <th className="px-5 py-4 font-semibold">Банк що кредитує</th>
                                    <th className="px-5 py-4 font-semibold">Максимальна кількість платежів, шт.</th>
                                    <th className="px-5 py-4 font-semibold">Можлива сума кредиту</th>
                                    <th className="px-5 py-4 font-semibold">Щомісячна комісія</th>
                                    <th className="px-5 py-4 font-semibold">Відсоткова річна ставка кредиту</th>
                                    <th className="px-5 py-4 font-semibold">Разова комісія</th>
                                    <th className="px-5 py-4 font-semibold">Перелік необхідних документів</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="px-5 py-5 align-top">
                                        <div className="flex flex-col items-center text-center gap-2 w-28">
                                            <div className="w-14 h-14 flex items-center justify-center">
                                                <img src="/img/logo.png" alt="Froggy Logo" className="object-contain max-h-full" />
                                            </div>
                                            <p className="text-gray-900 text-[12px] font-semibold leading-snug">
                                                Оплатити частинами від Froggy Place
                                            </p>
                                        </div>
                                    </td>
                                    <td className="px-5 py-5 align-top text-gray-700 text-[13px]">
                                        OTP Bank, Sense Bank, Unex Bank
                                    </td>
                                    <td className="px-5 py-5 align-top text-gray-700 text-[13px]">24</td>
                                    <td className="px-5 py-5 align-top text-gray-700 text-[13px]">700 ₴ - 100 000 ₴</td>
                                    <td className="px-5 py-5 align-top text-gray-700 text-[13px]">—</td>
                                    <td className="px-5 py-5 align-top text-gray-700 text-[13px]">0,01%</td>
                                    <td className="px-5 py-5 align-top text-gray-700 text-[13px]">немає</td>
                                    <td className="px-5 py-5 align-top text-gray-700 text-[13px] leading-relaxed">
                                        <ol className="list-decimal list-inside space-y-0.5">
                                            <li>Застосунок Дія</li>
                                            <li>Паспорт або ID-картка</li>
                                            <li>ІПН (РНОКПП)</li>
                                        </ol>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-4">
                        Безпаперова розстрочка
                    </h2>

                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[900px]">
                            <thead>
                                <tr className="text-[11px] uppercase tracking-wide text-gray-400 border-b border-gray-100">
                                    <th className="px-5 py-4 font-semibold">Найменування банку</th>
                                    <th className="px-5 py-4 font-semibold">Кількість платежів, шт.</th>
                                    <th className="px-5 py-4 font-semibold">Щомісячна комісія, % від суми кредиту</th>
                                    <th className="px-5 py-4 font-semibold">Разова комісія, % від суми кредиту</th>
                                    <th className="px-5 py-4 font-semibold">Перший платіж</th>
                                    <th className="px-5 py-4 font-semibold">Ліцензія НБУ</th>
                                </tr>
                            </thead>
                            <tbody>
                                {installmentBanks.map((b, index) => (
                                    <tr key={index} className="border-b border-gray-100 last:border-b-0">
                                        <td className="px-5 py-4">
                                            <img src={b.logo} alt={b.name} className="h-6 max-w-[120px] object-contain" />
                                        </td>
                                        <td className="px-5 py-4 text-gray-700 text-[13px]">{b.payments}</td>
                                        <td className="px-5 py-4 text-gray-700 text-[13px]">{b.monthlyFee}</td>
                                        <td className="px-5 py-4 text-gray-700 text-[13px]">{b.oneTimeFee}</td>
                                        <td className="px-5 py-4 text-gray-700 text-[13px]">{b.firstPayment}</td>
                                        <td className="px-5 py-4 text-gray-700 text-[13px]">{b.license}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="text-center py-10 border-t border-gray-100 mt-8">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Все ще потрібна наша допомога?</h3>
                        <Link
                            to="/contacts"
                            className="inline-block bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-8 py-3 rounded-full transition shadow-md text-sm"
                        >
                            Зв'язатись з нами
                        </Link>
                    </div>
                </main>
            </div>
        </div>
    );
}