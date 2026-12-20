import { computed, ref, watch } from 'vue';
import { defineStore } from 'pinia';

const titles = {
    1: 'Подготовиться к защите проекта',
    2: 'Повторить конспект по Vue Router',
    3: 'Купить продукты на ужин',
    4: 'Сдать книгу в библиотеку',
    5: 'Записаться на тренировку',
    6: 'Оплатить интернет',
    7: 'Составить план на неделю',
    8: 'Отправить домашнее задание',
    9: 'Забрать заказ',
    10: 'Проверить расписание пар',
};

function withRussianTitle(task) {
    return { ...task, title: titles[task.id] || task.title };
}

export const useTasksStore = defineStore('tasks', () => {
    const tasks = ref([]);
    const deletedIds = ref([]);
    const loading = ref(false);
    const error = ref(false);
    const storageError = ref(false);

    try {
        const savedTasks = JSON.parse(localStorage.getItem('my-tasks'));
        if (Array.isArray(savedTasks)) {
            tasks.value = savedTasks.map(withRussianTitle);
        } else if (savedTasks && Array.isArray(savedTasks.tasks) && Array.isArray(savedTasks.deletedIds)) {
            tasks.value = savedTasks.tasks;
            deletedIds.value = savedTasks.deletedIds;
        }
    } catch {
        storageError.value = true;
    }

    watch([tasks, deletedIds], () => {
        try {
            const data = { tasks: tasks.value, deletedIds: deletedIds.value };
            localStorage.setItem('my-tasks', JSON.stringify(data));
            storageError.value = false;
        } catch {
            storageError.value = true;
        }
    }, { deep: true });

    const currentTasks = computed(() => tasks.value.filter(task => !task.completed));
    const completedTasks = computed(() => tasks.value.filter(task => task.completed));

    async function loadTasks() {
        loading.value = true;
        error.value = false;
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10');
            if (!response.ok) {
                throw new Error('Ошибка загрузки задач');
            }
            const data = await response.json();

            for (const task of data) {
                const exists = tasks.value.some(item => item.id === task.id);
                if (!exists && !deletedIds.value.includes(task.id)) {
                    tasks.value.push(withRussianTitle(task));
                }
            }
        } catch {
            error.value = true;
        } finally {
            loading.value = false;
        }
    }

    function addTask(title) {
        tasks.value.unshift({ id: Date.now(), title, completed: false });
    }

    function toggleTask(id) {
        const task = tasks.value.find(item => item.id === id);
        task.completed = !task.completed;
    }

    function deleteTask(id) {
        if (titles[id]) {
            deletedIds.value.push(id);
        }
        tasks.value = tasks.value.filter(task => task.id !== id);
    }

    return {
        tasks,
        currentTasks,
        completedTasks,
        loading,
        error,
        storageError,
        loadTasks,
        addTask,
        toggleTask,
        deleteTask,
    };
});
