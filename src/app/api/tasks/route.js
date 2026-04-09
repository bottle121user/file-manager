import { NextResponse } from 'next/server';
import { getTasks, saveTasks } from '@/lib/db';
import crypto from 'crypto';

export async function GET() {
    const tasks = getTasks();
    return NextResponse.json(tasks);
}

export async function POST(request) {
    try {
        const body = await request.json();
        if (!body.title || typeof body.title !== 'string') {
            return NextResponse.json({ error: 'Invalid title' }, { status: 400 });
        }

        const tasks = getTasks();
        const newTask = {
            id: crypto.randomUUID(),
            title: body.title.trim(),
            completed: false,
            createdAt: new Date().toISOString()
        };

        tasks.push(newTask);
        saveTasks(tasks);

        return NextResponse.json(newTask, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}
