import React, { useState, useEffect } from "react";

export default function DeliveryPage() {
    const [activeFaq, setActiveFaq] = useState(null);

    const [activeTabs, setActiveTabs] = useState({
        courier: "froggy",
        eQueue: "site",
        seller: "np",
        postomat: "froggy"
    });

    const [queueScreen, setQueueScreen] = useState("default");
    const [accordions, setAccordions] = useState({});

    useEffect(() => {
        if (activeTabs.eQueue === "app") {
            setQueueScreen("default");
        }
    }, [activeTabs.eQueue]);

    const setTab = (section, tabId) => {
        setActiveTabs(prev => ({ ...prev, [section]: tabId }));
    };

    const toggleAccordion = (key) => {
        setAccordions(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const faqList = [
        { id: "courier", title: "Як діє кур'єрська доставка?" },
        { id: "store-delivery", title: "Як діє доставка до магазинів Froggy Place?" },
        { id: "e-queue", title: "Як скористатися електронною чергою в магазині?" },
        { id: "order-timing", title: "Хочу зробити замовлення. Коли його зможуть доставити?" },
        { id: "seller-delivery", title: "Як діє доставка товарів продавця Froggy Place до відділень служб доставки?" },
        { id: "postomat", title: "Як отримати замовлення в поштоматах Froggy Place та Нова Пошта?" },
        { id: "meest-branch", title: "Які умови доставки до відділень Meest Пошта?" },
        { id: "documents", title: "Які документи потрібні для отримання замовлення?" }
    ];

    const TabButton = ({ isActive, onClick, children }) => (
        <button
            onClick={onClick}
            className={`transition-all duration-150 cursor-pointer border rounded-full px-5 py-2 text-[13px] font-semibold ${isActive
                ? "bg-[#42b44d] text-white border-[#42b44d]"
                : "border-gray-200 text-gray-700 hover:border-[#42b44d] hover:text-[#42b44d]"
                }`}
        >
            {children}
        </button>
    );

    const CheckRow = ({ children }) => (
        <div className="flex gap-3 py-4 border-b border-[#91d990] last:border-0">
            <svg className="w-5 h-5 text-[#42b44d] border border-[#42b44d] rounded-full p-[3px] shrink-0 mt-0.5 box-border" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            <p className="text-gray-700 text-[14px] leading-relaxed">{children}</p>
        </div>
    );

    const CrossRow = ({ children }) => (
        <div className="flex gap-3 py-4 border-b border-[#91d990] last:border-0">
            <svg className="w-5 h-5 text-red-500 border border-red-500 rounded-full p-[3px] shrink-0 mt-0.5 box-border" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
            <p className="text-gray-700 text-[14px] leading-relaxed">{children}</p>
        </div>
    );

    const StepRow = ({ num, children }) => (
        <div className="flex gap-3 py-4 border-b border-[#91d990] last:border-0">
            <span className="w-[22px] h-[22px] rounded-full border border-[#42b44d] text-[#42b44d] flex items-center justify-center text-[12px] font-bold shrink-0 mt-0.5">{num}</span>
            <p className="text-gray-700 text-[14px] leading-relaxed">{children}</p>
        </div>
    );

    const AccordionItem = ({ id, title, children }) => {
        const isOpen = accordions[id];
        return (
            <div className="border-b border-[#e5e7eb] last:border-0">
                <button onClick={() => toggleAccordion(id)} className="flex items-center justify-between w-full py-4 cursor-pointer text-left group">
                    <p className="font-semibold text-gray-800 text-[13.5px] pr-4 group-hover:text-[#42b44d] transition-colors">{title}</p>
                    <svg className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-200 group-hover:text-[#42b44d] ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
                {isOpen && <div className="pb-4 text-gray-600 text-[13px] leading-relaxed animate-fade-in">{children}</div>}
            </div>
        );
    };

    const HelpFooter = () => (
        <div className="text-center py-8 border-t border-gray-100 mt-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Все ще потрібна наша допомога?</h3>
            <a href="/contacts" className="inline-block bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-8 py-3 rounded-full transition shadow-md text-sm">Зв'язатись з нами</a>
        </div>
    );

    const renderContent = () => {
        switch (activeFaq) {
            case "courier":
                return (
                    <div className="animate-fade-in">
                        <h1 className="text-2xl md:text-[32px] tracking-tight font-extrabold text-gray-900 mb-6">Як діє кур'єрська доставка?</h1>
                        <div className="bg-[#fdf2f2] border border-red-50 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 mb-6">
                            Перевіряйте відсутність пошкоджень і комплектацію при отриманні замовлення в присутності працівника служби доставки.
                            Froggy Place не гарантує вирішення спірних ситуацій, якщо товар не був перевірений при отриманні.
                        </div>

                        <div className="flex flex-wrap gap-3 mb-6">
                            <TabButton isActive={activeTabs.courier === "froggy"} onClick={() => setTab('courier', 'froggy')}>Кур'єр Froggy Place</TabButton>
                            <TabButton isActive={activeTabs.courier === "np"} onClick={() => setTab('courier', 'np')}>Нова Пошта</TabButton>
                            <TabButton isActive={activeTabs.courier === "meest"} onClick={() => setTab('courier', 'meest')}>Meest Пошта</TabButton>
                        </div>

                        {activeTabs.courier === "froggy" && (
                            <div className="animate-fade-in">
                                <div className="border-t border-gray-100">
                                    <CheckRow>Послуга доступна лише в деяких містах і областях. Інформація вказана на сторінці товару або в блоці доставки при оформленні.</CheckRow>
                                    <CheckRow>Вартість доставки — від 99 до 699 грн залежно від населеного пункту, ваги та габаритів.</CheckRow>
                                    <CheckRow>Оплата готівкою або карткою при отриманні.</CheckRow>
                                    <CheckRow>Занос/підйом до дверей розраховується автоматично залежно від розміру, ваги, поверху та наявності ліфта.</CheckRow>
                                </div>
                                <div className="bg-[#fef9c3] border border-yellow-100 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 my-6">
                                    Переконайтеся, що у вказаний час отримувач зможе відповісти на дзвінок кур'єра. У разі відсутності зв'язку замовлення буде повернуто на склад.
                                </div>
                                <div className="border-t border-gray-100">
                                    <CrossRow>Алкогольні та тютюнові вироби не можна оплатити карткою при доставці.</CrossRow>
                                    <CrossRow>Товари від 100 кг — не піднімаються/не заносятся.</CrossRow>
                                    <CrossRow>Кур'єр не заносить товари в торговельні та розважальні центри, лікарні, гуртожитки, навчальні заклади, ринки, парки, станції метро, аеропорти, вокзали.</CrossRow>
                                    <CrossRow>В офісні будівлі — лише за наявності парковки та в супроводі отримувача.</CrossRow>
                                </div>
                            </div>
                        )}

                        {activeTabs.courier === "np" && (
                            <div className="animate-fade-in">
                                <div className="border-t border-gray-100">
                                    <CheckRow>Термін доставки: 3–5 днів.</CheckRow>
                                    <CheckRow>Коли замовлення надійде, з вами зв'яжеться працівник Нової Пошти для узгодження часу доставки.</CheckRow>
                                    <CheckRow>Можна використати подарунковий сертифікат (додати при підтвердженні замовлення).</CheckRow>
                                    <CheckRow>Максимальна сума оплати готівкою — 74 999 грн.</CheckRow>
                                    <CheckRow>Замовлення до 30 кг — спуск з авто та підйом на поверх безплатні (до 5-го поверху без вантажного ліфта).</CheckRow>
                                    <CheckRow>Від 30 до 100 кг — можливе платне підіймання за наявності вантажного ліфта.</CheckRow>
                                </div>
                                <div className="bg-[#fef9c3] border border-yellow-100 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 my-6">
                                    Підіймання габаритних вантажів оплачується окремо.
                                </div>
                                <div className="border-t border-gray-100">
                                    <CrossRow>Від 100 кг — підіймання недоступне. Вивантаження з авто — самостійно.</CrossRow>
                                    <CrossRow>Алкогольні напої доставляються лише за передоплати: безготівковим розрахунком або карткою/GPay/ApplePay.</CrossRow>
                                </div>
                            </div>
                        )}

                        {activeTabs.courier === "meest" && (
                            <div className="animate-fade-in">
                                <div className="border-t border-gray-100">
                                    <CheckRow>Термін доставки: до 5 робочих днів.</CheckRow>
                                    <CheckRow>Коли замовлення надійде, з вами зв'яжеться працівник Meest для узгодження часу доставки.</CheckRow>
                                    <CheckRow>Можна використати електронний подарунковий сертифікат.</CheckRow>
                                    <CheckRow>Максимальна сума оплати готівкою — 29 999 грн.</CheckRow>
                                </div>
                                <div className="bg-[#fef9c3] border border-yellow-100 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 my-6">
                                    Актуальні умови підйому на поверх — на сайті Meest Пошта у розділі «Підйом посилки на поверх».
                                </div>
                                <div className="border-t border-gray-100">
                                    <CrossRow>Алкогольні напої — лише за передоплати: безготівковим розрахунком або карткою/GPay/ApplePay.</CrossRow>
                                </div>
                            </div>
                        )}
                        <HelpFooter />
                    </div>
                );

            case "store-delivery":
                return (
                    <div className="animate-fade-in">
                        <h1 className="text-2xl md:text-[32px] tracking-tight font-extrabold text-gray-900 mb-6">Як діє доставка до магазинів Froggy Place?</h1>
                        <div className="bg-[#fdf2f2] border border-red-50 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 mb-6">
                            Перевіряйте відсутність механічних пошкоджень і комплектацію при отриманні замовлення.
                        </div>
                        <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-5 mt-8">Загальні умови</h3>
                        <div className="border-t border-gray-100">
                            <CheckRow>Термін резерву — 2 дні від планованої дати видачі. Дата вказується при підтвердженні замовлення.</CheckRow>
                            <CheckRow>Оплата подарунковим сертифікатом доступна.</CheckRow>
                            <CheckRow>Оплата в магазині карткою або готівкою.</CheckRow>
                            <CheckRow>Безкоштовна доставка для покупок від 1000 грн.</CheckRow>
                            <CheckRow>Можна відмовитися від частини замовлення — оплачуєте лише те, що забираєте. Вартість послуги доставки при цьому не повертається.</CheckRow>
                            <CheckRow>У всіх магазинах є примірювальні.</CheckRow>
                        </div>
                        <div className="bg-[#f0fdf4] border border-green-50 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 my-6">
                            Послуга доставки в магазин — 49 грн (з усього кошика) — сплачується лише при замовленні товарів продавця Froggyplace на суму до 1000 грн (999 грн включно, після всіх знижок).
                        </div>
                        <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-5 mt-8">Алкоголь і велика побутова техніка</h3>
                        <div className="bg-[#fef9c3] border border-yellow-100 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 mb-6">
                            Алкогольні напої та велика побутова техніка доставляються не у всі магазини. Доступні магазини відображаються в кошику на етапі оформлення замовлення.
                        </div>
                        <HelpFooter />
                    </div>
                );

            case "e-queue":
                return (
                    <div className="animate-fade-in">
                        {queueScreen === "default" && (
                            <>
                                <h1 className="text-2xl md:text-[32px] tracking-tight font-extrabold text-gray-900 mb-6">Як скористатися електронною чергою в магазині?</h1>
                                <div className="bg-[#f0fdf4] border border-green-50 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 mb-6">
                                    Щоб заощадити ваш час, ми додали можливість реєстрації в черзі онлайн. Замовлення почнуть готувати до видачі заздалегідь — скористайтесь цим, коли ви вже поруч із магазином (наприклад, на парковці).
                                </div>
                                <div className="flex flex-wrap gap-3 mb-6">
                                    <TabButton isActive={activeTabs.eQueue === "site"} onClick={() => setTab('eQueue', 'site')}>Сайт</TabButton>
                                    <TabButton isActive={activeTabs.eQueue === "app"} onClick={() => setTab('eQueue', 'app')}>Застосунок</TabButton>
                                </div>
                                <div className="border-t border-gray-100 pt-6">
                                    {activeTabs.eQueue === "site" && (
                                        <div className="animate-fade-in">
                                            <p className="text-gray-700 text-[14px] leading-relaxed mb-6">Сайту знадобляться дані про ваше місцеперебування.</p>
                                            <div className="flex justify-center">
                                                <button onClick={() => setQueueScreen("pickup")} className="border border-[#42b44d] text-[#42b44d] bg-white font-semibold px-10 py-3 rounded-full hover:bg-green-50 transition text-sm">Стати в чергу</button>
                                            </div>
                                        </div>
                                    )}
                                    {activeTabs.eQueue === "app" && (
                                        <div className="animate-fade-in">
                                            <h3 className="text-lg font-bold text-gray-900 mb-4">Отримати кілька замовлень за номером телефону</h3>
                                            <div className="border-t border-gray-100 mb-8">
                                                <StepRow num="1">Увійдіть до розділу «Мої замовлення».</StepRow>
                                                <StepRow num="2">Натисніть кнопку «Забрати замовлення за телефоном».</StepRow>
                                                <StepRow num="3">Вкажіть номер телефону, що зазначений при оформленні замовлення.</StepRow>
                                                <StepRow num="4">Отримайте номер електронної черги.</StepRow>
                                            </div>
                                            <h3 className="text-lg font-bold text-gray-900 mb-4">Якщо ви були авторизовані під час покупки</h3>
                                            <div className="border-t border-gray-100">
                                                <StepRow num="1">Увійдіть до особистого кабінету.</StepRow>
                                                <StepRow num="2">Відкрийте розділ «Мої замовлення».</StepRow>
                                                <StepRow num="3">Відкрийте замовлення, що готове для отримання в магазині.</StepRow>
                                                <StepRow num="4">Натисніть «Стати в чергу» та отримайте номер електронної черги.</StepRow>
                                                <StepRow num="5">Дочекайтеся, коли на електронному табло з'явиться ваш номер, і отримайте замовлення як звичайно.</StepRow>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <HelpFooter />
                            </>
                        )}
                        {queueScreen === "pickup" && (
                            <div className="animate-fade-in">
                                <h1 className="text-2xl md:text-[32px] tracking-tight font-extrabold text-gray-900 mb-6">Забрати замовлення</h1>
                                <div className="bg-[#f0fdf4] border border-green-50 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 mb-8">
                                    Для того, щоб забрати замовлення, на наступному кроці необхідно дозволити браузеру отримання даних про місцезнаходження
                                </div>
                                <div className="flex justify-center">
                                    <button onClick={() => setQueueScreen("error")} className="bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-10 py-3 rounded-full transition shadow-md text-sm">Забрати замовлення</button>
                                </div>
                            </div>
                        )}
                        {queueScreen === "error" && (
                            <div className="animate-fade-in">
                                <h1 className="text-2xl md:text-[32px] tracking-tight font-extrabold text-gray-900 mb-6">Забрати замовлення</h1>
                                <div className="bg-gray-50 border border-gray-100 rounded-2xl px-8 py-10 flex flex-col items-center text-center mb-8">
                                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-6">Упс! Реєстрація в черзі недоступна</h2>
                                    <div className="border-2 border-[#42b44d] rounded-xl overflow-hidden mb-4 bg-white flex items-center justify-center w-36 h-36">
                                        <img src="img/frog_oops.png" alt="Froggy Oops" className="w-full h-full object-cover" />
                                    </div>
                                    <p className="text-gray-500 text-[13px]">Звертайтеся безпосередньо до менеджера видачі товару в магазині</p>
                                </div>
                                <div className="flex justify-center">
                                    <button onClick={() => setQueueScreen("default")} className="bg-[#42b44d] hover:bg-[#39a343] text-white font-semibold px-10 py-3 rounded-full transition shadow-md text-sm">Перезавантажити</button>
                                </div>
                            </div>
                        )}
                    </div>
                );

            case "order-timing":
                return (
                    <div className="animate-fade-in">
                        <h1 className="text-2xl md:text-[32px] tracking-tight font-extrabold text-gray-900 mb-6">Хочу зробити замовлення. Коли його зможуть доставити?</h1>
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Як дізнатися найближчий час доставки товару</h3>
                        <div className="border-t border-gray-100 mb-6">
                            <StepRow num="1">Відкрийте сторінку товару.</StepRow>
                            <StepRow num="2">Перейдіть до блоку «Доставка». На сайті він розміщений праворуч від зображення товару, під ціною та інформацією про продавця. У додатку — під описом товару.</StepRow>
                            <StepRow num="3">Виберіть ваше місто. Або вкажіть місто доставки в меню сайту.</StepRow>
                            <StepRow num="4">Перегляньте доступні способи доставки. Для товарів продавця Froggy Place вказується дата відправлення до поштових відділень та найближчий час отримання для кур'єрської доставки і самовивозу.</StepRow>
                        </div>
                        <div className="bg-[#f0fdf4] border border-green-50 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 mb-6">
                            Для товарів інших продавців доступна лише інформація про способи доставки. Також ви можете поставити запитання продавцеві.
                        </div>
                        <p className="text-gray-700 text-[14px] leading-relaxed">Вибрати найзручніший час видачі чи доставки можна під час оформлення замовлення.</p>
                        <HelpFooter />
                    </div>
                );

            case "seller-delivery":
                return (
                    <div className="animate-fade-in">
                        <h1 className="text-2xl md:text-[32px] tracking-tight font-extrabold text-gray-900 mb-6">Як діє доставка товарів продавця Froggy Place до відділень служб доставки?</h1>
                        <div className="bg-[#fdf2f2] border border-red-50 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 mb-6">
                            Перевіряйте відсутність механічних пошкоджень і комплектацію при отриманні замовлення в присутності працівника служби доставки. Froggy Place не гарантує вирішення спірних ситуацій, якщо товар не був перевірений при отриманні.
                        </div>

                        <div className="flex flex-wrap gap-3 mb-6">
                            <TabButton isActive={activeTabs.seller === "np"} onClick={() => setTab('seller', 'np')}>Нова Пошта</TabButton>
                            <TabButton isActive={activeTabs.seller === "ukr"} onClick={() => setTab('seller', 'ukr')}>Укрпошта</TabButton>
                            <TabButton isActive={activeTabs.seller === "meest"} onClick={() => setTab('seller', 'meest')}>Meest Пошта</TabButton>
                        </div>

                        {activeTabs.seller === "np" && (
                            <div className="animate-fade-in">
                                <div className="border-t border-gray-100">
                                    <CheckRow>Термін доставки: 1–3 дні.</CheckRow>
                                    <CheckRow>Термін зберігання: 3 робочі дні.</CheckRow>
                                    <CheckRow>Доступна оплата платіжною карткою та електронним подарунковим сертифікатом.</CheckRow>
                                    <CheckRow>Коли замовлення надійде до відділення — ви отримаєте SMS-сповіщення.</CheckRow>
                                </div>
                                <div className="bg-[#fef9c3] border border-yellow-100 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 my-6">
                                    Комісія за грошовий переказ при оплаті: 20 ₴ + 2% від суми замовлення. Остаточна сума нараховується при підтвердженні замовлення.
                                </div>
                                <div className="border-t border-gray-100">
                                    <CrossRow>Алкогольні напої та тютюнові вироби — лише за оплати наперед онлайн, GPay, ApplePay або безготівковим розрахунком.</CrossRow>
                                    <CrossRow>Відмовитися від частини замовлення неможливо.</CrossRow>
                                </div>
                                <p className="text-gray-700 text-[14px] leading-relaxed mt-5">Вартість доставки залежить від ваги та габаритів. При купівлі кількох товарів вартість перераховується. Умови доставки інших продавців можуть відрізнятися.</p>
                            </div>
                        )}

                        {activeTabs.seller === "ukr" && (
                            <div className="animate-fade-in">
                                <div className="border-t border-gray-100">
                                    <CheckRow>Термін доставки: 2–5 робочих днів.</CheckRow>
                                    <CheckRow>Термін зберігання: 3 робочих дні.</CheckRow>
                                    <CheckRow>Вартість доставки залежить від ваги та габаритів.</CheckRow>
                                    <CheckRow>Коли замовлення надійде до відділення — ви отримаєте SMS-сповіщення.</CheckRow>
                                </div>
                                <div className="bg-[#fef9c3] border border-yellow-100 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 my-6">
                                    Відділення Froggy Place + УКРПОШТА: умови аналогічні. Виняток — замовлення від 1000 грн доставляються безплатно (крім алкогольної та тютюнової продукції). До 1000 грн — вартість залежить від ваги та габаритів.
                                </div>
                                <div className="border-t border-gray-100">
                                    <CrossRow>Максимальна вартість замовлення: 25 000 грн.</CrossRow>
                                    <CrossRow>Максимальна вага: 30 кг. Максимальна довжина найбільшої сторони: 90 см.</CrossRow>
                                    <CrossRow>Крихкі товари не доставляються.</CrossRow>
                                    <CrossRow>Алкогольні напої — лише за оплати карткою онлайн, GPay або ApplePay.</CrossRow>
                                    <CrossRow>Відмовитися від частини замовлення неможливо.</CrossRow>
                                </div>
                            </div>
                        )}

                        {activeTabs.seller === "meest" && (
                            <div className="animate-fade-in">
                                <div className="border-t border-gray-100">
                                    <div className="bg-[#fdf2f2] border border-red-50 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 my-6">
                                        Готівкова оплата та оплата терміналом у відділенні недоступна.
                                    </div>
                                    <p className="mt-5 mb-8 text-[14px] text-gray-700 leading-relaxed">
                                        Доступні варіанти оплати: картою онлайн на сайті при оформленні; через інтернет-банкінг/клієнт-банк; карткою при отриманні через SMS-посилання або термінали ПриватБанк, Easy PAY, IBox; через сайт чи додаток Meest.
                                    </p>
                                    <CheckRow>Термін доставки: 1–3 робочих дні (може змінюватися залежно від відстані).</CheckRow>
                                    <CheckRow>Термін зберігання: 5 робочих днів.</CheckRow>
                                    <CheckRow>Вартість доставки: від 55 грн.</CheckRow>
                                    <CheckRow>Коли замовлення надійде до відділення — ви отримаєте SMS з датою закінчення зберігання.</CheckRow>
                                </div>
                                <div className="border-t border-gray-100">
                                    <CrossRow>При сумі замовлення понад 15 000 грн — доступні не всі відділення.</CrossRow>
                                    <CrossRow>Оплата подарунковим сертифікатом недоступна.</CrossRow>
                                    <CrossRow>Максимальна довжина товару: 61 см. Крихкі товари не доставляються.</CrossRow>
                                    <CrossRow>Алкогольні напої — лише за оплати карткою онлайн, GPay або ApplePay.</CrossRow>
                                    <CrossRow>Відмовитися від частини замовлення неможливо.</CrossRow>
                                </div>
                            </div>
                        )}
                        <HelpFooter />
                    </div>
                );

            case "postomat":
                return (
                    <div className="animate-fade-in w-full">
                        <h1 className="text-2xl md:text-[32px] tracking-tight font-extrabold text-gray-900 mb-6">Як отримати замовлення в поштоматах Froggy Place та Нова Пошта?</h1>
                        <div className="flex flex-wrap gap-3 mb-8">
                            <TabButton isActive={activeTabs.postomat === "froggy"} onClick={() => setTab('postomat', 'froggy')}>Поштомат Froggy Place</TabButton>
                            <TabButton isActive={activeTabs.postomat === "np"} onClick={() => setTab('postomat', 'np')}>Поштомат "Нова пошта"</TabButton>
                        </div>

                        {activeTabs.postomat === "froggy" && (
                            <div className="animate-fade-in w-full">
                                <div className="bg-[#eafbef] rounded-2xl p-6 md:p-8 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
                                    <div className="flex-1">
                                        <h3 className="text-[20px] font-bold text-gray-900 mb-2">Заберіть замовлення у зручний час</h3>
                                        <p className="text-[14px] text-gray-700 leading-relaxed">Замовлення вже в поштоматі — введіть пароль із SMS та заберіть посилку будь-коли упродовж 4 днів.</p>
                                    </div>
                                    <div className="shrink-0 flex items-center justify-center w-[120px] md:w-[150px]">
                                        <img src="img/box.png" alt="Postomat" className="w-full h-auto object-contain" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                                    <div className="border border-[#eef2f0] rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-2">
                                        <svg className="w-6 h-6 text-[#42b44d]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 10h18M7 15h1m4 0h1m-9 4h16a1 1 0 001-1V6a1 1 0 00-1-1H4a1 1 0 00-1 1v12a1 1 0 001 1z" /></svg>
                                        <p className="font-extrabold text-gray-900 text-[15px] mt-1">49 грн</p>
                                        <p className="text-gray-400 text-[12px]">Вартість доставки</p>
                                    </div>
                                    <div className="border border-[#eef2f0] rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-2">
                                        <svg className="w-6 h-6 text-[#42b44d]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 4h16v16H4V4zm4 0v16m8-16v16" /></svg>
                                        <p className="font-extrabold text-gray-900 text-[15px] mt-1">105×370 ×550 мм</p>
                                        <p className="text-gray-400 text-[12px]">Макс. габарити</p>
                                    </div>
                                    <div className="border border-[#eef2f0] rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-2">
                                        <svg className="w-6 h-6 text-[#42b44d]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        <p className="font-extrabold text-gray-900 text-[15px] mt-1">4 дні</p>
                                        <p className="text-gray-400 text-[12px]">Термін зберігання</p>
                                    </div>
                                    <div className="border border-[#eef2f0] rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-2">
                                        <svg className="w-6 h-6 text-[#42b44d]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 7h6m-6 4h6m-6 4h4M5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1z" /></svg>
                                        <p className="font-extrabold text-gray-900 text-[15px] mt-1">Онлайн</p>
                                        <p className="text-gray-400 text-[12px]">Тільки онлайн оплата</p>
                                    </div>
                                </div>

                                <h3 className="text-xl md:text-[22px] font-extrabold text-gray-900 mb-6">Як отримати замовлення?</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                                    <div className="border border-[#eef2f0] rounded-2xl p-6 text-center">
                                        <div className="w-[24px] h-[24px] rounded-full border border-[#42b44d] text-[#42b44d] flex items-center justify-center text-[12px] font-bold mx-auto mb-3">1</div>
                                        <p className="text-gray-800 text-[13px] font-medium leading-snug mb-2">Отримайте SMS із паролем</p>
                                        <p className="text-gray-400 text-[11.5px] leading-relaxed">Прийде повідомлення з паролем для відкриття комірки та адресою поштомату</p>
                                    </div>
                                    <div className="border border-[#eef2f0] rounded-2xl p-6 text-center">
                                        <div className="w-[24px] h-[24px] rounded-full border border-[#42b44d] text-[#42b44d] flex items-center justify-center text-[12px] font-bold mx-auto mb-3">2</div>
                                        <p className="text-gray-800 text-[13px] font-medium leading-snug mb-2">Підійдіть до поштомату</p>
                                        <p className="text-gray-400 text-[11.5px] leading-relaxed">Прийдіть до поштомату Froggy Place, куди доставлено замовлення</p>
                                    </div>
                                    <div className="border border-[#eef2f0] rounded-2xl p-6 text-center">
                                        <div className="w-[24px] h-[24px] rounded-full border border-[#42b44d] text-[#42b44d] flex items-center justify-center text-[12px] font-bold mx-auto mb-3">3</div>
                                        <p className="text-gray-800 text-[13px] font-medium leading-snug mb-2">Введіть пароль</p>
                                        <p className="text-gray-400 text-[11.5px] leading-relaxed">Введіть код із SMS на екрані поштомату для підтвердження</p>
                                    </div>
                                    <div className="border border-[#eef2f0] rounded-2xl p-6 text-center">
                                        <div className="w-[24px] h-[24px] rounded-full border border-[#42b44d] text-[#42b44d] flex items-center justify-center text-[12px] font-bold mx-auto mb-3">4</div>
                                        <p className="text-gray-800 text-[13px] font-medium leading-snug mb-2">Заберіть замовлення</p>
                                        <p className="text-gray-400 text-[11.5px] leading-relaxed">Комірка відкриється — заберіть посилку і зачиніть дверцята</p>
                                    </div>
                                </div>

                                <div className="bg-[#fef9c3] border border-yellow-100 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 mb-5">
                                    <span className="font-bold">Забули пароль?</span> Оберіть «Забув код» на екрані поштомату — новий пароль надійде на номер телефону, вказаний при оформленні замовлення.
                                </div>
                                <div className="bg-[#fdf2f2] border border-red-50 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 mb-8">
                                    <span className="font-bold">Комірка не відкрилась?</span> Повторіть спробу не пізніше ніж 5 хвилин. Якщо проблема залишається — зверніться до підтримки.
                                </div>

                                <div className="border border-dashed border-[#d1d5db] bg-[#fafafa] rounded-2xl p-6 mb-6">
                                    <h4 className="font-extrabold text-gray-900 text-[15px] mb-4">Як оформити доставку в поштомат Froggy Place?</h4>
                                    <ol className="list-decimal list-outside ml-4 text-gray-700 text-[14px] leading-relaxed space-y-2">
                                        <li>Виберіть товар і можливість самовивозу.</li>
                                        <li>Оберіть один із варіантів онлайн-оплати на сайті.</li>
                                        <li>Виберіть спосіб доставки «Самовивіз з поштомату» та вкажіть адресу зі списку доступних поштоматів.</li>
                                    </ol>
                                </div>
                            </div>
                        )}

                        {activeTabs.postomat === "np" && (
                            <div className="animate-fade-in w-full">
                                <div className="bg-[#fdf2f2] border border-red-50 rounded-2xl p-6 md:p-8 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
                                    <div className="flex-1">
                                        <h3 className="text-[20px] font-bold text-gray-900 mb-2">Заберіть замовлення через застосунок Нової Пошти</h3>
                                        <p className="text-[14px] text-gray-700 leading-relaxed">Замовлення вже в поштоматі — відкрийте комірку через застосунок Нової Пошти за допомогою Bluetooth.</p>
                                    </div>
                                    <div className="shrink-0 flex items-center justify-center w-[120px] md:w-[150px]">
                                        <img src="img/place.png" alt="Postomat NP" className="w-full h-auto object-contain" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                                    <div className="border border-[#eef2f0] rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-2">
                                        <svg className="w-6 h-6 text-[#42b44d]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 10h18M7 15h1m4 0h1m-9 4h16a1 1 0 001-1V6a1 1 0 00-1-1H4a1 1 0 00-1 1v12a1 1 0 001 1z" /></svg>
                                        <p className="font-extrabold text-gray-900 text-[15px] mt-1">до 29 000 грн</p>
                                        <p className="text-gray-400 text-[12px]">Макс. вартість замовлення</p>
                                    </div>
                                    <div className="border border-[#eef2f0] rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-2">
                                        <svg className="w-6 h-6 text-[#42b44d]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 4h16v16H4V4zm4 0v16m8-16v16" /></svg>
                                        <p className="font-extrabold text-gray-900 text-[15px] mt-1">40×60×30 см до 20 кг</p>
                                        <p className="text-gray-400 text-[12px]">Макс. габарит</p>
                                    </div>
                                    <div className="border border-[#eef2f0] rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-2">
                                        <svg className="w-6 h-6 text-[#42b44d]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        <p className="font-extrabold text-gray-900 text-[15px] mt-1">3 дні</p>
                                        <p className="text-gray-400 text-[12px]">Термін зберігання</p>
                                    </div>
                                    <div className="border border-[#eef2f0] rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-2">
                                        <svg className="w-6 h-6 text-[#42b44d]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                        <p className="font-extrabold text-gray-900 text-[15px] mt-1">1–3 дні</p>
                                        <p className="text-gray-400 text-[12px]">Термін доставки</p>
                                    </div>
                                </div>

                                <h3 className="text-xl md:text-[22px] font-extrabold text-gray-900 mb-6">Як отримати замовлення?</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                                    <div className="border border-[#eef2f0] rounded-2xl p-6 text-center flex flex-col items-center">
                                        <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center mb-4">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                                            </svg>
                                        </div>
                                        <p className="text-gray-800 text-[13px] font-medium leading-snug mb-2">1. Завантажте застосунок «Нова пошта»</p>
                                        <p className="text-gray-400 text-[11.5px] leading-relaxed">Встановіть мобільний застосунок Нової Пошти — це обов'язково</p>
                                    </div>
                                    <div className="border border-[#eef2f0] rounded-2xl p-6 text-center flex flex-col items-center">
                                        <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center mb-4">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <p className="text-gray-800 text-[13px] font-medium leading-snug mb-2">2. Отримайте сповіщення</p>
                                        <p className="text-gray-400 text-[11.5px] leading-relaxed">Дочекайтеся push-повідомлення у застосунку або SMS про доставлене замовлення</p>
                                    </div>
                                    <div className="border border-[#eef2f0] rounded-2xl p-6 text-center flex flex-col items-center">
                                        <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center mb-4">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                                            </svg>
                                        </div>
                                        <p className="text-gray-800 text-[13px] font-medium leading-snug mb-2">3. Відкрийте комірку у застосунку</p>
                                        <p className="text-gray-400 text-[11.5px] leading-relaxed">Знайдіть посилку у застосунку і натисніть «Відкрити комірку» (потрібен Bluetooth)</p>
                                    </div>
                                    <div className="border border-[#eef2f0] rounded-2xl p-6 text-center flex flex-col items-center">
                                        <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center mb-4">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                            </svg>
                                        </div>
                                        <p className="text-gray-800 text-[13px] font-medium leading-snug mb-2">4. Заберіть замовлення</p>
                                        <p className="text-gray-400 text-[11.5px] leading-relaxed">Відчиніть комірку, заберіть замовлення та зачиніть дверцята комірки</p>
                                    </div>
                                </div>

                                <div className="bg-[#f0fdf4] border border-green-50 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 mb-5">
                                    Після 3 днів зберігання посилку буде переміщено до найближчого відділення Нової Пошти. Ви отримаєте SMS-сповіщення з адресою відділення.
                                </div>
                                <div className="bg-[#fdf2f2] border border-red-50 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 mb-8">
                                    Відмова після огляду товару неможлива. Якщо товар не підійшов — поверніть його через сервісний відділ магазину.
                                </div>

                                <div className="border border-dashed border-[#d1d5db] bg-[#fafafa] rounded-2xl p-6 mb-10">
                                    <h4 className="font-extrabold text-gray-900 text-[15px] mb-4">Як оформити доставку в поштомат Нової Пошти?</h4>
                                    <ol className="list-decimal list-outside ml-4 text-gray-700 text-[14px] leading-relaxed space-y-2 mb-4">
                                        <li>Виберіть товар і можливість самовивозу.</li>
                                        <li>Оберіть один із варіантів онлайн-оплати на сайті.</li>
                                        <li>Виберіть спосіб доставки «Самовивіз з поштомату Нової Пошти» та вкажіть адресу зі списку доступних поштоматів.</li>
                                    </ol>
                                    <p className="text-gray-500 text-[13px] leading-relaxed">Оплата подарунковим сертифікатом недоступна. Максимальна вартість замовлення — 29 000 грн.</p>
                                </div>

                                <h3 className="text-xl md:text-[22px] font-extrabold text-gray-900 mb-6">Поширені запитання</h3>
                                <div className="border-t border-gray-100">
                                    <AccordionItem id="np1" title="Чи обов'язково завантажувати застосунок «Нова пошта»?">
                                        Так, для отримання замовлення з поштомату Нової Пошти потрібен мобільний застосунок Нової Пошти — саме через нього відкривається комірка за допомогою Bluetooth.
                                    </AccordionItem>
                                    <AccordionItem id="np2" title="Скільки часу зберігається замовлення в поштоматі «Нова пошта»?">
                                        Термін зберігання — 3 дні з моменту надходження замовлення в поштомат. Після завершення терміну посилку буде переміщено до найближчого відділення Нової Пошти.
                                    </AccordionItem>
                                    <AccordionItem id="np3" title="Що потрібно для відкриття комірки через застосунок?">
                                        Потрібен встановлений застосунок Нової Пошти, авторизація в ньому та увімкнений Bluetooth на смартфоні — комірка відкривається безпосередньо через застосунок, стоячи поруч із поштоматом.
                                    </AccordionItem>
                                    <AccordionItem id="np4" title="Чи можна відмовитися від частини замовлення?">
                                        Ні, при доставці в поштомат Нової Пошти замовлення видається одним пакунком і забрати можна лише все замовлення повністю. Відмова після огляду товару неможлива.
                                    </AccordionItem>
                                    <AccordionItem id="np5" title="Які габарити та вага допустимі для поштомата «Нова пошта»?">
                                        Максимальні габарити комірки — 40×60×30 см, максимальна вага — 20 кг. Якщо товар не поміщається, система автоматично запропонує альтернативний спосіб доставки під час оформлення.
                                    </AccordionItem>
                                    <AccordionItem id="np6" title="Що робити, якщо товар прийшов пошкодженим?">
                                        Зверніться до сервісного відділу магазину або служби підтримки Froggy Place — вкажіть номер замовлення та опишіть пошкодження, разом з фото упаковки та товару.
                                    </AccordionItem>
                                </div>
                            </div>
                        )}
                        <HelpFooter />
                    </div>
                );

            case "meest-branch":
                return (
                    <div className="animate-fade-in">
                        <h1 className="text-2xl md:text-[32px] tracking-tight font-extrabold text-gray-900 mb-6">Які умови доставки до відділень Meest Пошта?</h1>
                        <div className="bg-[#fdf2f2] border border-red-50 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 mb-6">
                            Перевіряйте відсутність механічних пошкоджень і комплектацію при отриманні замовлення в присутності працівника служби доставки. Froggy Place не гарантує вирішення спірних ситуацій, якщо товар не був перевірений при отриманні.
                        </div>

                        <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-5 mt-8">Варіанти оплати</h3>
                        <div className="bg-[#fdf2f2] border border-red-50 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 mb-6">
                            Готівкова оплата та оплата терміналом у відділенні недоступна.
                        </div>
                        <div className="border-t border-gray-100">
                            <CheckRow>Карткою онлайн на сайті при оформленні замовлення.</CheckRow>
                            <CheckRow>Через інтернет-банкінг / клієнт-банк.</CheckRow>
                            <CheckRow>Карткою при отриманні: отримайте SMS з посиланням або оплатіть через сайт чи додаток Meest, термінали ПриватБанку, Easy PAY, IBox.</CheckRow>
                        </div>

                        <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-5 mt-10">Загальні умови</h3>
                        <div className="border-t border-gray-100">
                            <CheckRow>Термін доставки: 1–3 робочих дні (може змінюватися залежно від відстані).</CheckRow>
                            <CheckRow>Термін зберігання: 5 робочих днів.</CheckRow>
                            <CheckRow>Вартість доставки: від 55 грн.</CheckRow>
                            <CheckRow>Коли замовлення надійде до відділення — ви отримаєте SMS з датою закінчення зберігання.</CheckRow>
                            <CrossRow>При сумі замовлення понад 15 000 грн — доступні не всі відділення.</CrossRow>
                            <CrossRow>Оплата подарунковим сертифікатом недоступна.</CrossRow>
                            <CrossRow>Відмовитися від частини замовлення неможливо.</CrossRow>
                        </div>

                        <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-5 mt-10">Які товари доставляються</h3>
                        <div className="border-t border-gray-100">
                            <CheckRow>Максимальна довжина товару: 70 см.</CheckRow>
                            <CrossRow>Крихкі товари не доставляються.</CrossRow>
                            <CrossRow>Алкогольні напої — лише за оплати карткою онлайн, GPay або ApplePay.</CrossRow>
                        </div>
                        <HelpFooter />
                    </div>
                );

            case "documents":
                return (
                    <div className="animate-fade-in">
                        <h1 className="text-2xl md:text-[32px] tracking-tight font-extrabold text-gray-900 mb-6">Які документи потрібні для отримання замовлення?</h1>
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Які документи потрібні для отримання</h3>

                        <div className="border-t border-gray-100">
                            <AccordionItem id="doc1" title="Оплата готівкою на суму від 5 000 до 29 999 ₴">
                                Крім документа, що посвідчує особу, знадобиться ідентифікаційний код (РНОКПП). Дані вносяться у видатковий касовий ордер відповідно до вимог фінансового моніторингу.
                            </AccordionItem>
                            <AccordionItem id="doc2" title="Оплата готівкою на суму від 30 000 ₴ і більше">
                                Додатково до документа, що посвідчує особу, та ідентифікаційного коду може знадобитися підтвердження джерела походження коштів згідно з вимогами фінансового моніторингу.
                            </AccordionItem>
                            <AccordionItem id="doc3" title="Доставка кур'єром (оплата понад 30 000 ₴)">
                                При оплаті готівкою кур'єру на суму понад 30 000 ₴ отримувач має пред'явити документ, що посвідчує особу, та ідентифікаційний код — дані вносяться у супровідні документи.
                            </AccordionItem>
                            <AccordionItem id="doc4" title="Оплата за реквізитами (рахунок-фактура)">
                                Для отримання достатньо номера замовлення та документа, що посвідчує особу. Для юридичних осіб додатково знадобиться довіреність на отримання товару.
                            </AccordionItem>
                            <AccordionItem id="doc5" title="Оплата карткою онлайн">
                                Для отримання достатньо номера замовлення та документа, що посвідчує особу (паспорт або ID-картка). Якщо замовлення отримує інша людина — знадобиться довіреність або доступ до коду замовлення.
                            </AccordionItem>
                        </div>

                        <div className="bg-[#fdf2f2] border border-red-50 text-gray-800 text-[14px] leading-relaxed rounded-2xl p-5 mt-8">
                            Продаж алкоголю та тютюнових виробів неповнолітнім не здійснюється. Якщо у працівників магазину виникнуть сумніви — для отримання може знадобитися документ, що підтверджує вік.
                        </div>
                        <HelpFooter />
                    </div>
                );

            default:
                return (
                    <div className="animate-fade-in">
                        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6">Доставка</h1>
                        <ul className="space-y-4">
                            {faqList.map(item => (
                                <li key={item.id}>
                                    <button
                                        onClick={() => setActiveFaq(item.id)}
                                        className="group flex w-full text-left items-center gap-2 text-gray-800 text-[15px] hover:text-[#42b44d] transition-all duration-150 cursor-pointer"
                                    >
                                        {item.title}
                                        <svg className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7-7 7M21 12H3" />
                                        </svg>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                );
        }
    };

    return (
        <div className="bg-[#f5f5f5] text-sm text-gray-800 min-h-screen">
            <style>{`
                ::-webkit-scrollbar { width: 6px; }
                ::-webkit-scrollbar-thumb { background: #ddd; border-radius: 3px; }
            `}</style>

            <div className="max-w-[1320px] mx-auto px-4 py-6 flex flex-col md:flex-row gap-6 items-start w-full">
                {/* Бокова панель з питаннями */}
                <aside className="w-full md:w-[280px] bg-white rounded-2xl border border-gray-100 p-2 shadow-sm select-none shrink-0">
                    {faqList.map(item => (
                        <div
                            key={item.id}
                            onClick={() => setActiveFaq(item.id)}
                            className={`transition-all duration-150 cursor-pointer rounded-xl px-4 py-3 text-[13px] font-medium leading-snug mb-1 last:mb-0 hover:bg-gray-50 ${activeFaq === item.id ? 'bg-[#eafbef] text-[#2bb35a] font-semibold' : ''}`}
                        >
                            {item.title}
                        </div>
                    ))}
                </aside>

                {/* Головна зона контенту */}
                <main className="flex-1 min-w-0 bg-white rounded-2xl border border-gray-100 p-6 md:p-8 lg:p-10 shadow-sm w-full">
                    {activeFaq && (
                        <button
                            onClick={() => setActiveFaq(null)}
                            className="group flex items-center gap-2 text-gray-500 hover:text-[#42b44d] transition-colors mb-6 text-sm font-medium cursor-pointer"
                        >
                            <svg className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Всі питання
                        </button>
                    )}
                    {renderContent()}
                </main>
            </div>
        </div>
    );
}