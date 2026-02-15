<script setup lang="ts">
import { useTaskStore } from '@/stores/task';
import type { OptionalTaskStatus, Task, TaskStatus } from '@/types/Task';
import { displayName } from '@/utils/common';
import { TASKS_STATUSES } from '@/utils/constants';
import { ref } from 'vue';
import Spinner from '@/components/ui/Spinner.vue';

defineProps<{ task: Task }>();

const newStatus = ref<OptionalTaskStatus>('')
const taskStore = useTaskStore();
const isUpdating = ref(false);

async function updateTaskStatus(id: number) {
    if (newStatus.value === '') {
        return;

    }
    isUpdating.value = true;
    await taskStore.updateStatus(id, newStatus.value as TaskStatus);
    isUpdating.value = false;
}

</script>

<template>
    <div :key="task.id" class="bg-white border-gray-200 border p-2 my-2 relative" :class="`task-block-${task.status}`">
        <h5 class="font-bold">
            {{ task.title }}
        </h5>
        <div class="text-sm text-gray-500 flex flex-col">
            <div>
                Status:{{ displayName(task.status) }}
            </div>
            <div>
                Assignee:{{ task.assignee }}
            </div>
        </div>


        <div class="flex justify-end text-sm">
            Change Status:
            <select v-model="newStatus" @change="updateTaskStatus(task.id)" class="border-b-1 border-b-gray-400">
                <option disabled selected></option>
                <option v-for="status in TASKS_STATUSES" :key="status" :value="status" v-show="task.status !== status">
                    {{ displayName(status) }}
                </option>
            </select>
        </div>

        <div v-show="isUpdating" class="absolute top-0 end-0 p-1">
            <Spinner />
        </div>
    </div>
</template>