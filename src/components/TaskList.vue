<script>
export default {
    props: {
        tasks: { type: Array, required: true },
    },
    emits: ['toggle', 'delete'],
};
</script>

<template>
    <ul>
        <li v-for="task in tasks" :key="task.id" :class="{ completed: task.completed }">
            <span>{{ task.title }}</span>
            <button @click="$emit('toggle', task.id)">
                {{ task.completed ? 'Вернуть' : 'Готово' }}
            </button>
            <button v-if="task.completed" class="delete" @click="$emit('delete', task.id)">
                Удалить
            </button>
        </li>
    </ul>
</template>
