<script setup>
import { ref } from 'vue';
import { useTasksStore } from '../stores/tasks';
import TaskList from '../components/TaskList.vue';

const store = useTasksStore();
const newTask = ref('');

function addTask() {
    const title = newTask.value.trim();
    if (title) {
        store.addTask(title);
        newTask.value = '';
    }
}
</script>

<template>
    <form @submit.prevent="addTask">
        <input v-model="newTask" aria-label="Новая задача" placeholder="Что нужно сделать?">
        <button type="submit">Добавить</button>
    </form>
    <TaskList v-if="store.currentTasks.length" :tasks="store.currentTasks" @toggle="store.toggleTask" />
    <p v-else-if="!store.loading">Текущих задач нет</p>
</template>
