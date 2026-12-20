<script setup>
import { onMounted } from 'vue';
import { useTasksStore } from './stores/tasks';

const store = useTasksStore();
onMounted(store.loadTasks);
</script>

<template>
    <header>
        <h1>Мои задачи</h1>
        <nav>
            <router-link to="/">Текущие <span>{{ store.currentTasks.length }}</span></router-link>
            <router-link to="/completed">Выполненные <span>{{ store.completedTasks.length }}</span></router-link>
        </nav>
    </header>

    <main>
        <p v-if="store.loading" role="status">Загрузка задач…</p>
        <p v-else-if="store.error" role="alert">
            Не удалось загрузить задачи.
            <button @click="store.loadTasks">Повторить</button>
        </p>
        <p v-if="store.storageError" role="alert">Не удалось сохранить задачи в браузере.</p>
        <router-view />
    </main>
</template>
