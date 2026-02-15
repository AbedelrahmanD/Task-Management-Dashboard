<script setup lang="ts">
import TaskBlock from '@/components/tasks/TaskBlock.vue';
import SearchForm from '@/components/tasks/SearchForm.vue';
import { useTaskStore } from '@/stores/task';
import Spinner from '@/components/ui/Spinner.vue';
import TaskForm from '@/components/tasks/TaskForm.vue';
import { ref } from 'vue';

const showTaskForm = ref(false);
const taskStore = useTaskStore();
taskStore.fetch();


</script>

<template>

  <TaskForm v-if="showTaskForm" @close="showTaskForm = false" />
  <div class="p-2 md:p-0">
    <div class="md:w-3/4 lg:w-1/2 w-full mx-auto shadow my-3 bg-white py-2 rounded-2xl">

      <div class="flex justify-between px-2">
        <div class="font-bold text-2xl">
          Tasks List
        </div>

        <button @click="showTaskForm = true" class="bg-blue-500 text-white rounded-3xl px-5 cursor-pointer">
          Add New
        </button>
      </div>

      <div class="p-2">
        <div class="border-t-1 border-t-gray-200">

          <SearchForm />

          <div v-show="taskStore.isLoading" class="flex justify-center p-3">
            <Spinner />
          </div>

          <div v-show="!taskStore.isLoading">

            <div v-show="taskStore.filteredTasks.length == 0" class="font-bold text-center my-3 text-gray-500 text-sm">
              No Tasks Found
            </div>

            <div v-for="task in taskStore.filteredTasks" :key="task.id" class="my-2">

              <TaskBlock :task="task" />

            </div>

          </div>
        </div>
      </div>
    </div>
  </div>
</template>
