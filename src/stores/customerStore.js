import { create } from "zustand";
import api from "../api/axios";

const useCustomerStore = create((set) => ({
    users: [],
    isLoading: false,
    error: null,

    fetchUsers: async () => {
        set({ isLoading: true, error: null });
        const endpoints = ["/admin/users", "/customers", "/users"];
        for (const endpoint of endpoints) {
            try {
                const { data } = await api.get(endpoint);
                const users = Array.isArray(data) ? data : (data.items || data.users || []);
                if (users.length > 0) {
                    set({ users, isLoading: false });
                    return;
                }
            } catch (err) {
                // continue to next endpoint
            }
        }
        set({ error: "Не вдалося завантажити користувачів", isLoading: false });
    },

    // НОВА ФУНКЦІЯ: Відправка заявки корпоративного клієнта
    submitCorporateApplication: async (formData) => {
        set({ isLoading: true, error: null });
        try {
            // Звертаємося до ендпоінту, який налаштований на вашому бекенді
            // Якщо шлях інший, замініть "/corporate-clients" на потрібний
            const response = await api.post("/corporate-clients", formData);
            set({ isLoading: false });
            return response.data;
        } catch (error) {
            set({
                error: error.response?.data?.message || "Не вдалося відправити заявку. Спробуйте пізніше.",
                isLoading: false
            });
            throw error; // Прокидаємо помилку далі, щоб компонент міг на неї відреагувати
        }
    }
}));

export default useCustomerStore;