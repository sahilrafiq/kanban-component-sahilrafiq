import React, { useRef, useState } from 'react';
import { KanbanColumn as KanbanColumnType, KanbanTask } from './KanbanBoard.types';
import { KanbanCard } from './KanbanCard';
import { Button } from '../primitives/Button';
import { isNearWIPLimit, isAtWIPLimit } from '../../utils/column.utils';

interface KanbanColumnProps {
  column: KanbanColumnType;
  tasks: KanbanTask[];
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, columnId: string) => void;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDragEnd: () => void;
  onTaskClick: (task: KanbanTask) => void;
  onAddTask: () => void;
  isDragOver: boolean;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  column,
  tasks,
  onDragOver,
  onDrop,
  onDragStart,
  onDragEnd,
  onTaskClick,
  onAddTask,
  isDragOver,
}) => {
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const columnRef = useRef<HTMLDivElement>(null);

  const handleTaskKeyDown = (e: React.KeyboardEvent, task: KanbanTask) => {
    if (e.key === 'Enter') {
      onTaskClick(task);
    } else if (e.key === ' ') {
      e.preventDefault();
      setDraggedTaskId(task.id);
    }
  };

  const nearLimit = isNearWIPLimit(tasks.length, column.maxTasks);
  const atLimit = isAtWIPLimit(tasks.length, column.maxTasks);

  return (
    <div
      ref={columnRef}
      className="flex-shrink-0 w-80 bg-neutral-50 rounded-xl p-4"
      role="region"
      aria-label={`${column.title} column. ${tasks.length} tasks.`}
    >
      {/* Column Header */}
      <div className="sticky top-0 bg-neutral-50 pb-3 mb-3 border-b border-neutral-200 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: column.color }}
              aria-hidden="true"
            />
            <h3 className="font-semibold text-neutral-900">{column.title}</h3>
            <span className="text-sm text-neutral-500 font-medium">
              {tasks.length}
              {column.maxTasks && ` / ${column.maxTasks}`}
            </span>
          </div>
        </div>
        
        {nearLimit && (
          <div className={`text-xs mt-2 px-2 py-1 rounded ${atLimit ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
            {atLimit ? 'WIP limit reached' : 'Approaching WIP limit'}
          </div>
        )}
      </div>

      {/* Droppable Area */}
      <div
        onDragOver={onDragOver}
        onDrop={(e) => onDrop(e, column.id)}
        className={`min-h-[200px] transition-colors rounded-lg ${
          isDragOver ? 'bg-primary-50 border-2 border-dashed border-primary-300' : ''
        }`}
      >
        {tasks.length === 0 ? (
          <div className="flex items-center justify-center h-32 text-neutral-400 text-sm">
            No tasks yet
          </div>
        ) : (
          tasks.map((task) => (
            <KanbanCard
              key={task.id}
              task={task}
              isDragging={draggedTaskId === task.id}
              onDragStart={onDragStart}
              onDragEnd={() => {
                onDragEnd();
                setDraggedTaskId(null);
              }}
              onClick={() => onTaskClick(task)}
              onKeyDown={(e) => handleTaskKeyDown(e, task)}
            />
          ))
        )}
      </div>

      {/* Add Task Button */}
      <Button
        onClick={onAddTask}
        variant="ghost"
        className="w-full mt-3 border border-dashed border-neutral-300 hover:border-neutral-400"
        aria-label={`Add new task to ${column.title}`}
      >
        + Add Task
      </Button>
    </div>
  );
};