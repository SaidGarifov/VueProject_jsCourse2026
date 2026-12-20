import { createRouter, createWebHistory } from 'vue-router';
import CurrentTasks from '../pages/CurrentTasks.vue';
import CompletedTasks from '../pages/CompletedTasks.vue';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: CurrentTasks },
        { path: '/completed', component: CompletedTasks },
    ],
});

export default router;
