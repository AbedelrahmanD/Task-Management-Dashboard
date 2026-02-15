<script setup lang="ts">
import { useTaskStore } from '@/stores/task';
import type { TaskPriority, TaskStatus } from '@/types/Task';
import { isEmpty, isEmptyObject, displayName } from '@/utils/common';
import { TASK_PRIORITIES, TASKS_STATUSES } from '@/utils/constants';
import { ref } from 'vue';
import Spinner from '../ui/Spinner.vue';
const taskStore = useTaskStore();
const form = ref({
    title: '',
    assignee: '',
    status: 'todo' as TaskStatus,
    priority: '' as TaskPriority
});

const errors = ref({
    title: '',
    assignee: '',
});

const emit = defineEmits(['close']);

async function addTask() {
    errors.value.title = isEmpty(form.value.title) ? 'Title is required' : '';
    errors.value.assignee = isEmpty(form.value.assignee) ? 'Assignee is required' : '';

    if (!isEmptyObject(errors.value)) {
        return;
    }

    await taskStore.add(form.value);
    emit('close');


}

</script>
<template>
    <div class="fixed start-0 end-0 top-0 bottom-0 z-10 flex justify-center items-center p-2"
        style="background-color: #04040442;">
        <form @submit.prevent="addTask" class="bg-white shadow rounded-2xl p-2 w-full mx-auto"
            style="max-width: 500px;">
            <div class="font-bold border-b-1 border-b-gray-200 text-2xl py-4">
                Add New Task
            </div>
            <div class="form-group">
                <label class="form-label required">Title</label>
                <input class="form-control" type="text" v-model="form.title" placeholder="Title">
                <span class="text-red-500 text-sm">{{ errors.title }}</span>
            </div>

            <div class="form-group">
                <label class="form-label required">Assignee</label>
                <input class="form-control" type="text" v-model="form.assignee" placeholder="Assignee">
                <span class="text-red-500 text-sm">{{ errors.assignee }}</span>
            </div>

            <div class="form-group">
                <label class="form-label required">Status</label>
                <select class="form-control" v-model="form.status">
                    <option v-for="status in TASKS_STATUSES" :key="status" :value="status">
                        {{ displayName(status) }}
                    </option>
                </select>
            </div>

            <div class="form-group">
                <label class="form-label">Priority(optional)</label>
                <select class="form-control" v-model="form.priority">
                    <option value=""></option>
                    <option v-for="priority in TASK_PRIORITIES" :key="priority" :value="priority">
                        {{ displayName(priority) }}
                    </option>
                </select>
            </div>

            <div class="flex justify-end gap-3 py-2">
                <div v-show="taskStore.isAdding">
                    <Spinner />
                </div>
                <div v-show="!taskStore.isAdding" class="flex gap-3">
                    <button @click="emit('close')" type="button"
                        class="bg-gray-200 text-black rounded-4xl p-2 px-4 cursor-pointer">
                        Cancel
                    </button>
                    <button type="submit" class="bg-green-400 text-white rounded-4xl p-2 px-4 cursor-pointer">
                        Save
                    </button>
                </div>
            </div>
        </form>
    </div>
</template>