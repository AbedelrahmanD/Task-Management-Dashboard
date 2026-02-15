<script setup lang="ts">
import { useTaskStore } from '@/stores/task';
import type { OptionalTaskStatus } from '@/types/Task';
import { displayName } from '@/utils/common';
import { TASKS_STATUSES } from '@/utils/constants';
import { ref } from 'vue';
const taskStore = useTaskStore();
const filteredStatus = ref<OptionalTaskStatus>('');
const filteredSearch = ref('');
</script>

<template>
    <div class="flex flex-col border-b border-b-gray-200 py-2">

        <div class="flex gap-3">
            <div class="w-3/4">
                <label>Search</label>
                <input v-model="filteredSearch" @input="taskStore.setSearch(filteredSearch);" type="text"
                    placeholder="By title or assignee" class="w-full block bg-gray-100 rounded-2xl p-2">
            </div>


            <div class="w-2/4 md:w-1/4">
                <label>Status</label>
                <select v-model="filteredStatus" @change="taskStore.setFilteredStatus(filteredStatus);"
                    class="block bg-gray-100 rounded-2xl p-2 w-full">
                    <option value="" selected>All</option>
                    <option v-for="status in TASKS_STATUSES" :key="status" :value="status">
                        {{ displayName(status) }}
                    </option>
                </select>
            </div>

        </div>

    </div>
</template>