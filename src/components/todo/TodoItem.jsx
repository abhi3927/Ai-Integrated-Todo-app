import { Checkbox } from "../ui/checkbox";
import { Button } from "../ui/button";
import { X } from "lucide-react";

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div
      className={`group flex items-center gap-3 rounded-lg border p-3 transition-all duration-200 hover:shadow-sm ${
        todo.completed
          ? "bg-gray-50 border-gray-200"
          : "bg-white border-gray-200 hover:border-gray-400"
      }`}
    >
      <Checkbox
        id={`todo-${todo.id}`}
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
        className="cursor-pointer"
      />
      <label
        htmlFor={`todo-${todo.id}`}
        className={`flex-1 cursor-pointer text-sm font-medium leading-none select-none ${
          todo.completed
            ? "line-through text-gray-400 opacity-60"
            : "text-gray-900"
        }`}
      >
        {todo.text}
      </label>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete(todo.id)}
        className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-gray-500 hover:text-red-600 hover:bg-red-50 cursor-pointer"
      >
        <X className="h-4 w-4" />
        <span className="sr-only">Delete task</span>
      </Button>
    </div>
  );
}