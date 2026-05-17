import { Button } from "../ui/button";

export default function TodoFilters({ onMarkAllDone, onClearAll, hasTodos, allDone }) {
  return (
    <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
      <Button
        variant="default"
        size="sm"
        onClick={onMarkAllDone}
        disabled={!hasTodos || allDone}
        className="w-full sm:w-auto cursor-pointer !bg-blue-600 !text-white hover:!bg-blue-700 hover:!text-white"
      >
        Mark All as Done
      </Button>
      <Button
        variant="destructive"
        size="sm"
        onClick={onClearAll}
        disabled={!hasTodos}
        className="w-full sm:w-auto cursor-pointer"
      >
        Clear All
      </Button>
    </div>
  );
}
