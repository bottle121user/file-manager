import { NextResponse } from 'next/server';
import { getTasks, saveTasks } from '@/lib/db';

export async function PATCH(request, { params }) {
    try {
        const { id } = params;
        const tasks = getTasks();
        const index = tasks.findIndex(t => t.id === id);

        if (index === -1) {
            return NextResponse.json({ error: 'Not found' }, { status: 404 });
        }

        const body = await request.json();
        
        // Update task
        tasks[index] = { ...tasks[index], ...body };
        saveTasks(tasks);

        return NextResponse.json(tasks[index]);
    } catch (error) {
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}

export async function DELETE(request, { params }) {
    try {
        const { id } = params;
        let tasks = getTasks();
        
        const initialLength = tasks.length;
        tasks = tasks.filter(t => t.id !== id);

        if (tasks.length === initialLength) {
            return NextResponse.json({ error: 'Not found' }, { status: 404 });
        }

        saveTasks(tasks);
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}
