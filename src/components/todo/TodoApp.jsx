import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";
import TodoFilters from "./TodoFilters";

const STORAGE_KEY = "todo-app-tasks";

function loadTodos() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore parse errors
  }
  return [];
}

export default function TodoApp() {
  const [todos, setTodos] = useState(loadTodos);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function addTodo(text) {
    const newTodo = {
      id: Date.now().toString(),
      text,
      completed: false,
    };
    setTodos((prev) => [newTodo, ...prev]);
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  function markAllDone() {
    setTodos((prev) =>
      prev.map((todo) => ({ ...todo, completed: true }))
    );
  }

  function clearAll() {
    setTodos([]);
  }

  const hasTodos = todos.length > 0;
  const allDone = hasTodos && todos.every((t) => t.completed);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-start justify-center p-4 sm:p-6 md:p-8">
      <Card className="w-full max-w-lg shadow-lg border-0 sm:border">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <CardTitle className="text-2xl font-bold tracking-tight">
              Todo App
            </CardTitle>
            <TodoFilters
              onMarkAllDone={markAllDone}
              onClearAll={clearAll}
              hasTodos={hasTodos}
              allDone={allDone}
            />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <TodoInput onAdd={addTodo} />
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        </CardContent>
      </Card>
    </div>
  );
}