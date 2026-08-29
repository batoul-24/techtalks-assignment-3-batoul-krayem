import { NextResponse } from "next/server";
import { tasks } from "@/data/tasks";

type RouteParams = {
    params: Promise<{
        id: string;
    }>;
};

export async function GET(
    request: Request,
    { params }: RouteParams
) {
    try {
        const { id } = await params;
        const taskId = Number(id);

        if (!Number.isInteger(taskId)) {
            return NextResponse.json(
                {
                    error: "Invalid task ID",
                },
                { status: 400 }
            );
        }

        const task = tasks.find((task) => task.id === taskId);

        if (!task) {
            return NextResponse.json(
                {
                    error: "Task not found",
                },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                data: task,
            },
            { status: 200 }
        );
    } catch {
        return NextResponse.json(
            {
                error: "Internal server error",
            },
            { status: 500 }
        );
    }
}

export async function PATCH(
    request: Request,
    { params }: RouteParams
) {
    try {
        const { id } = await params;
        const taskId = Number(id);

        if (!Number.isInteger(taskId)) {
            return NextResponse.json(
                {
                    error: "Invalid task ID",
                },
                { status: 400 }
            );
        }

        const task = tasks.find((task) => task.id === taskId);

        if (!task) {
            return NextResponse.json(
                {
                    error: "Task not found",
                },
                { status: 404 }
            );
        }

        const body = await request.json();

        if (!body || Object.keys(body).length === 0) {
            return NextResponse.json(
                {
                    error: "Update body cannot be empty",
                },
                { status: 400 }
            );
        }

        if ("title" in body) {
            if (
                typeof body.title !== "string" ||
                body.title.trim() === ""
            ) {
                return NextResponse.json(
                    {
                        error: "Title must be a non-empty string",
                    },
                    { status: 400 }
                );
            }

            task.title = body.title.trim();
        }

        if ("completed" in body) {
            if (typeof body.completed !== "boolean") {
                return NextResponse.json(
                    {
                        error: "Completed must be a boolean",
                    },
                    { status: 400 }
                );
            }

            task.completed = body.completed;
        }

        return NextResponse.json(
            {
                data: task,
            },
            { status: 200 }
        );
    } catch {
        return NextResponse.json(
            {
                error: "Invalid request body",
            },
            { status: 400 }
        );
    }
}

export async function DELETE(
    request: Request,
    { params }: RouteParams
) {
    try {
        const { id } = await params;
        const taskId = Number(id);

        if (!Number.isInteger(taskId)) {
            return NextResponse.json(
                {
                    error: "Invalid task ID",
                },
                { status: 400 }
            );
        }

        const taskIndex = tasks.findIndex(
            (task) => task.id === taskId
        );

        if (taskIndex === -1) {
            return NextResponse.json(
                {
                    error: "Task not found",
                },
                { status: 404 }
            );
        }

        const deletedTask = tasks.splice(taskIndex, 1)[0];

        return NextResponse.json(
            {
                data: deletedTask,
            },
            { status: 200 }
        );
    } catch {
        return NextResponse.json(
            {
                error: "Internal server error",
            },
            { status: 500 }
        );
    }
}