import React from 'react';
import { KanbanTask } from './KanbanBoard.types';
import { 
  formatDate, 
  isOverdue, 
  getPriorityColor, 
  getPriorityBadgeColor 
} from '../../utils/task.utils';
import { Avatar } from '../primitives/Avatar';

interface KanbanCardProps {
  task: KanbanTask;
  isDragging: boolean;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDragEnd: () => void;
  onClick: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
}

export const KanbanCard: React.FC<KanbanCardProps> = ({
  task,
  isDragging,
  onDragStart,
  onDragEnd,
  onClick,
  onKeyDown,
}) => {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      onDragEnd={onDragEnd}
      onClick={onClick}
      onKeyDown={onKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`${task.title}. Status: ${task.status}. Priority: ${task.priority || 'none'}. Press Enter to edit or Space to grab for dragging.`}
      className={`bg-white border border-neutral-200 rounded-lg p-3 mb-2 shadow-card hover:shadow-card-hover transition-all cursor-grab active:cursor-grabbing focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
        isDragging ? 'opacity-50 rotate-2 scale-105' : ''
      } ${task.priority ? getPriorityColor(task.priority) : ''}`}
    >
      <div className="flex items-start justify-between mb-2 gap-2">
        <h4 className="font-medium text-sm text-neutral-900 line-clamp-2 flex-1">
          {task.title}
        </h4>
        {task.priority && (
          <span className={`text-xs px-2 py-0.5 rounded whitespace-nowrap ${getPriorityBadgeColor(task.priority)}`}>
            {task.priority}
          </span>
        )}
      </div>
      
      {task.description && (
        <p className="text-xs text-neutral-600 mb-2 line-clamp-2">
          {task.description}
        </p>
      )}
      
      <div className="flex items-center justify-between mt-3">
        <div className="flex gap-1 flex-wrap">
          {task.tags?.slice(0, 3).map(tag => (
            <span key={tag} className="text-xs bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
        
        {task.assignee && (
          <Avatar name={task.assignee} size="sm" />
        )}
      </div>
      
      {task.dueDate && (
        <div className={`text-xs mt-2 font-medium ${isOverdue(task.dueDate) ? 'text-red-600' : 'text-neutral-500'}`}>
          Due: {formatDate(task.dueDate)}
        </div>
      )}
    </div>
  );
};