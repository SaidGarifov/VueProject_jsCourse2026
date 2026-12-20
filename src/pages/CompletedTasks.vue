<script setup>
import { useTasksStore } from '../stores/tasks';
import TaskList from '../components/TaskList.vue';

const store = useTasksStore();
</script>

<template>
    <TaskList
        v-if="store.completedTasks.length"
        :tasks="store.completedTasks"
        @toggle="store.toggleTask"
        @delete="store.deleteTask"
    />
    <p v-else-if="!store.loading">Пока нет выполненных задач</p>
</template>
