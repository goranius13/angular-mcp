import { Injectable, signal, computed, type Signal } from '@angular/core';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class TodoService {
  private readonly _todos = signal<Todo[]>([
    { id: '1', title: 'Set up project', completed: true, createdAt: new Date().toISOString() },
    { id: '2', title: 'Implement todos service', completed: false, createdAt: new Date().toISOString() },
    { id: '3', title: 'Write tests', completed: false, createdAt: new Date().toISOString() },
  ]);

  readonly todos: Signal<Todo[]> = computed(() => this._todos());

  getAll(): Todo[] {
    return this._todos();
  }

  getSignal(): Signal<Todo[]> {
    return this.todos;
  }

  add(title: string): void {
    const newTodo: Todo = {
      id: (Date.now() + Math.random()).toString(36),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    this._todos.update((list) => [...list, newTodo]);
  }

  toggle(id: string): void {
    this._todos.update((list) => list.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  remove(id: string): void {
    this._todos.update((list) => list.filter((t) => t.id !== id));
  }

  getTodoById(id: string): Todo | undefined {
    return this._todos().find((t) => t.id === id);
  }
}
