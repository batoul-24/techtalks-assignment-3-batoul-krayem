export type Task = {
    id: number;
    title: string;
    completed: boolean;
};

export const tasks: Task[] = [
    {
        id: 1,
        title: "Review Route Handlers",
        completed: false,
    },
    {
        id: 2,
        title: "Test the API",
        completed: false,
    },
    {
        id: 3,
        title: "Complete Assignment 3",
        completed: true,
    },
];