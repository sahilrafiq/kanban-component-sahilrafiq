import type { Meta, StoryObj } from '@storybook/react';
import { KanbanBoard } from './KanbanBoard';

const meta: Meta<typeof KanbanBoard> = {
  title: 'Components/KanbanBoard',
  component: KanbanBoard,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A fully functional Kanban board with drag-and-drop functionality, task management, and responsive design.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof KanbanBoard>;

/**
 * Default board with sample tasks across multiple columns.
 * Demonstrates the basic functionality and layout.
 */
export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story: 'The default Kanban board with 4 columns and sample tasks demonstrating all features.',
      },
    },
  },
};

/**
 * Empty board state showing how the board appears with no tasks.
 * Each column displays an empty state message.
 */
export const Empty: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Empty board state with no tasks in any column.',
      },
    },
  },
};

/**
 * Board with many tasks to demonstrate performance and scrolling behavior.
 * Tests the component's ability to handle large datasets.
 */
export const ManyTasks: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Board with 30+ tasks to test performance and virtualization.',
      },
    },
  },
};

/**
 * Showcases tasks with different priority levels.
 * Demonstrates the priority-based visual indicators.
 */
export const DifferentPriorities: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Tasks with varying priority levels (low, medium, high, urgent).',
      },
    },
  },
};

/**
 * Fully interactive demo with all features enabled.
 * Try dragging tasks, editing them, and creating new ones.
 */
export const Interactive: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Interactive playground - drag tasks between columns, edit them, and create new ones.',
      },
    },
  },
};

/**
 * Mobile responsive view demonstration.
 * Shows how the board adapts to smaller screens.
 */
export const MobileView: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
    docs: {
      description: {
        story: 'Mobile responsive layout with vertical stacking.',
      },
    },
  },
};

/**
 * Demonstrates keyboard navigation and accessibility features.
 * Use Tab to navigate, Enter to edit, Space to grab tasks.
 */
export const Accessibility: Story = {
  parameters: {
    a11y: {
      config: {
        rules: [
          {
            id: 'color-contrast',
            enabled: true,
          },
        ],
      },
    },
    docs: {description: {
        story: 'Full keyboard navigation support. Tab to move between tasks, Enter to edit, Space to grab for dragging.',
      },
    },
  },
};