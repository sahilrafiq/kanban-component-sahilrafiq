import React, { useState, useCallback } from 'react';
import { KanbanColumn as KanbanColumnType, KanbanTask } from './KanbanBoard.types';
import { KanbanColumn } from './KanbanColumn';
import { TaskModal } from './TaskModal';

// Sample Data
const initialColumns: KanbanColumnType[] = [
  { id: 'todo', title: 'To Do', color: '#6b7280', taskIds: ['task-1', 'task-2'], maxTasks: 10 },
  { id: 'in-progress', title: 'In Progress', color: '#3b82f6', taskIds: ['task-3'], maxTasks: 5 },
  { id: 'review', title: 'Review', color: '#f59e0b', taskIds: [], maxTasks: 3 },
  { id: 'done', title: 'Done', color: '#10b981', taskIds: ['task-4', 'task-5'] },
];

const initialTasks: Record<string, KanbanTask> = {
  'task-1': {
    id: 'task-1',
    title: 'Implement drag and drop functionality',
    description: 'Add drag and drop functionality to kanban cards with smooth animations',
    status: 'todo',
    priority: 'high',
    assignee: 'John Doe',
    tags: ['frontend', 'feature'],
    createdAt: new Date(2024, 9, 10),
    dueDate: new Date(2025, 10, 5),
  },
  'task-2': {
    id: 'task-2',
    title: 'Design task modal interface',
    description: 'Create modal for editing task details with all necessary fields',
    status: 'todo',
    priority: 'medium',
    assignee: 'Jane Smith',
    tags: ['design', 'ui'],
    createdAt: new Date(2024, 9, 11),
    dueDate: new Date(2025, 10, 2),
  },
  'task-3': {
    id: 'task-3',
    title: 'Setup TypeScript configuration',
    description: 'Configure strict TypeScript settings for the project',
    status: 'in-progress',
    priority: 'urgent',
    assignee: 'John Doe',
    tags: ['setup', 'typescript'],
    createdAt: new Date(2024, 9, 9),
  },
  'task-4': {
    id: 'task-4',
    title: 'Create project structure',
    description: 'Setup folder structure and initial files',
    status: 'done',
    priority: 'low',
    assignee: 'Jane Smith',
    tags: ['setup'],
    createdAt: new Date(2024, 9, 8),
    dueDate: new Date(2024, 9, 9),
  },
  'task-5': {
    id: 'task-5',
    title: 'Install project dependencies',
    status: 'done',
    priority: 'low',
    assignee: 'John Doe',
    tags: ['setup'],
    createdAt: new Date(2024, 9, 8),
  },
};

export const KanbanBoard: React.FC = () => {
  const [columns, setColumns] = useState<KanbanColumnType[]>(initialColumns);
  const [tasks, setTasks] = useState<Record<string, KanbanTask>>(initialTasks);
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [dragOverColumnId, setDragOverColumnId] = useState<string | null>(null);
  const [selectedTask, setSelectedTask] = useState<KanbanTask | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDragStart = useCallback((e: React.DragEvent, taskId: string) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', taskId);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault();
    const taskId = draggedTaskId;
    
    if (!taskId) return;

    const task = tasks[taskId];
    if (!task) return;

    const sourceColumnId = task.status;
    
    if (sourceColumnId === targetColumnId) {
      setDraggedTaskId(null);
      setDragOverColumnId(null);
      return;
    }

    setColumns(prev => prev.map(col => {
      if (col.id === sourceColumnId) {
        return { ...col, taskIds: col.taskIds.filter(id => id !== taskId) };
      }
      if (col.id === targetColumnId) {
        return { ...col, taskIds: [...col.taskIds, taskId] };
      }
      return col;
    }));

    setTasks(prev => ({
      ...prev,
      [taskId]: { ...prev[taskId], status: targetColumnId }
    }));

    setDraggedTaskId(null);
    setDragOverColumnId(null);
  }, [draggedTaskId, tasks]);

  const handleDragEnd = useCallback(() => {
    setDraggedTaskId(null);
    setDragOverColumnId(null);
  }, []);

  const handleTaskClick = useCallback((task: KanbanTask) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  }, []);

  const handleTaskUpdate = useCallback((updates: Partial<KanbanTask>) => {
    if (!selectedTask) return;

    const oldStatus = selectedTask.status;
    const newStatus = updates.status || oldStatus;

    setTasks(prev => ({
      ...prev,
      [selectedTask.id]: { ...prev[selectedTask.id], ...updates }
    }));

    if (oldStatus !== newStatus) {
      setColumns(prev => prev.map(col => {
        if (col.id === oldStatus) {
          return { ...col, taskIds: col.taskIds.filter(id => id !== selectedTask.id) };
        }
        if (col.id === newStatus) {
          return { ...col, taskIds: [...col.taskIds, selectedTask.id] };
        }
        return col;
      }));
    }
  }, [selectedTask]);

  const handleTaskDelete = useCallback(() => {
    if (!selectedTask) return;

    setTasks(prev => {
      const newTasks = { ...prev };
      delete newTasks[selectedTask.id];
      return newTasks;
    });

    setColumns(prev => prev.map(col => ({
      ...col,
      taskIds: col.taskIds.filter(id => id !== selectedTask.id)
    })));

    setIsModalOpen(false);
    setSelectedTask(null);
  }, [selectedTask]);

  const handleAddTask = useCallback((columnId: string) => {
    const newTaskId = `task-${Date.now()}`;
    const newTask: KanbanTask = {
      id: newTaskId,
      title: 'New Task',
      status: columnId,
      priority: 'medium',
      createdAt: new Date(),
      tags: []
    };

    setTasks(prev => ({ ...prev, [newTaskId]: newTask }));
    setColumns(prev => prev.map(col => 
      col.id === columnId 
        ? { ...col, taskIds: [...col.taskIds, newTaskId] }
        : col
    ));

    setSelectedTask(newTask);
    setIsModalOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-100 p-6">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-neutral-900">Project Board</h1>
          <p className="text-neutral-600 mt-1">Drag and drop tasks to update their status</p>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map(column => {
            const columnTasks = column.taskIds.map(id => tasks[id]).filter(Boolean);
            return (
              <KanbanColumn
                key={column.id}
                column={column}
                tasks={columnTasks}
                onDragOver={(e) => {
                  handleDragOver(e);
                  setDragOverColumnId(column.id);
                }}
                onDrop={handleDrop}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                onTaskClick={handleTaskClick}
                onAddTask={() => handleAddTask(column.id)}
                isDragOver={dragOverColumnId === column.id}
              />
            );
          })}
        </div>
      </div>

      <TaskModal
        task={selectedTask}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedTask(null);
        }}
        onSave={handleTaskUpdate}
        onDelete={handleTaskDelete}
        columns={columns}
      />
    </div>
  );
};

export default KanbanBoard;