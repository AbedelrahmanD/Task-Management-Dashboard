import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { OptionalTaskStatus, Task, TaskStatus } from '@/types/Task'
import { getCurrentDate, sleep } from '@/utils/common'
import tasksList from '../json/tasks.json';


export const useTaskStore = defineStore('task', () => {
  const tasks = ref<Task[]>([])
  const isLoading = ref(false);
  const isAdding = ref(false);
  const search = ref('');
  const filteredStatus = ref<OptionalTaskStatus>('');

  const filteredTasks = computed(() => {
    return tasks.value.filter(task => {
      const foundBySearch = task.title.toLowerCase().includes(search.value) || task.assignee.toLowerCase().includes(search.value);
      const foundByStatus = task.status === filteredStatus.value || filteredStatus.value == '';
      return foundBySearch && foundByStatus;
    });
  });

  function setSearch(newSearch: string) {
    search.value = newSearch.toLowerCase();
  }

  function setFilteredStatus(newStatus: TaskStatus | '') {
    filteredStatus.value = newStatus;
  }


  async function fetch() {
    isLoading.value = true;
    await sleep(1);
    isLoading.value = false;

    tasks.value = tasksList as Task[];

  }

  async function updateStatus(id: number, newStatus: TaskStatus) {
    await sleep();

    const task = tasks.value.find(task => task.id === id)
    if (task) {
      task.status = newStatus
    }
  }

  async function add(task: Omit<Task, 'id' | 'createdAt'>) {
    isAdding.value = true;
    await sleep();
    tasks.value.unshift({
      ...task,
      id: tasks.value.length + 1,
      createdAt: getCurrentDate()
    });
    isAdding.value = false;
  }


  return { tasks, isLoading, isAdding, filteredTasks, fetch, updateStatus, setSearch, setFilteredStatus, add }
})
