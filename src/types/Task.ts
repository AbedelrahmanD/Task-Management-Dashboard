import type { TASK_PRIORITIES, TASKS_STATUSES } from "@/utils/constants";

export type Task = {
    id: number;
    title: string;
    status: TaskStatus;
    assignee: string;
    createdAt: string;
    priority: TaskPriority;
}

export type TaskStatus = typeof TASKS_STATUSES[number];
export type OptionalTaskStatus = typeof TASKS_STATUSES[number] | '';
export type TaskPriority = typeof TASK_PRIORITIES[number];
