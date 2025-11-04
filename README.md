# Kanban Board Component

A production-ready, fully accessible Kanban board component built with React, TypeScript, and Tailwind CSS.

## 🚀 Live Demo

**Storybook:** [kanban-component-sahilrafiq.vercel.app]

## ✨ Features

- ✅ Drag-and-drop task management
- ✅ Task creation, editing, and deletion
- ✅ Priority-based visual indicators
- ✅ Work-in-Progress (WIP) limits
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Full keyboard navigation
- ✅ WCAG 2.1 AA compliant
- ✅ Performance optimized
- ✅ TypeScript strict mode
- ✅ Comprehensive Storybook documentation

## 📦 Installation
```bash
# Clone the repository
git clone https://github.com/sahilrafiq/kanban-component-sahilrafiq.git
cd kanban-component-sahilrafiq

# Install dependencies
npm install

# Run Storybook
npm run storybook

# Build for production
npm run build
```

## 🏗️ Architecture

### Component Structure
The component follows a modular architecture with clear separation of concerns:

- **KanbanBoard**: Main orchestrator component managing global state
- **KanbanColumn**: Individual column component with drop zone logic
- **KanbanCard**: Task card with drag functionality
- **TaskModal**: Modal for editing task details
- **Primitives**: Reusable UI components (Button, Avatar)

### State Management
- React hooks (useState, useCallback) for local state
- Custom hooks (useDragAndDrop, useKanbanBoard) for reusable logic
- Immutable state updates following React best practices

### Type Safety
- TypeScript strict mode enabled
- Comprehensive type definitions
- No `any` types used
- Discriminated unions for complex states

## 🎨 Design System

Built with Tailwind CSS using a custom design token system:

- **Colors**: Primary, neutral, success, warning, error palettes
- **Spacing**: Consistent 4px base unit
- **Typography**: Inter font family
- **Animations**: Fade-in, slide-up, slide-down
- **Shadows**: Elevation system for cards and modals

## 🎯 Storybook Stories

1. **Default** - Standard board with sample data
2. **Empty** - Empty board state
3. **Many Tasks** - Performance test with 30+ tasks
4. **Different Priorities** - Priority level showcase
5. **Interactive** - Fully functional playground
6. **Mobile View** - Responsive layout demo
7. **Accessibility** - Keyboard navigation demo

## ⌨️ Keyboard Navigation

- `Tab` - Navigate between interactive elements
- `Shift + Tab` - Navigate backwards
- `Enter` - Open task modal or activate button
- `Space` - Grab task for keyboard drag
- `Arrow Keys` - Move grabbed task
- `Escape` - Close modal or cancel action

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Focus visible indicators
- Screen reader support
- Keyboard-only operation
- Color contrast compliance (4.5:1)

## 🚀 Performance

- React.memo for expensive components
- useCallback for function stability
- Optimized re-renders
- Smooth 60fps animations
- Bundle size < 200kb (gzipped)

## 🛠️ Technologies

- **React 18** - UI framework
- **TypeScript 5** - Type safety
- **Tailwind CSS 3** - Styling
- **Vite** - Build tool
- **Storybook 7** - Component documentation
- **date-fns** - Date utilities
- **clsx** - Conditional classes

## 📝 Usage Example
```typescript
import { KanbanBoard } from './components/KanbanBoard/KanbanBoard';

function App() {
  return <KanbanBoard />;
}
```

## 🧪 Testing

Run Storybook and use the Accessibility addon:
```bash
npm run storybook
```

Then navigate to the Accessibility tab to see a11y test results.

## 📂 Project Structure
```
src/
├── components/
│   ├── KanbanBoard/         # Main board components
│   └── primitives/          # Reusable UI components
├── hooks/                   # Custom React hooks
├── utils/                   # Utility functions
└── styles/                  # Global styles
```

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com)
- [Storybook Docs](https://storybook.js.org)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

## 📄 License

This project was created as part of a hiring assignment. All code is the intellectual property of the author.

## 👤 Contact

**Sahil Rafiq**
- Email: sahilrafiq479@gmail.com
- GitHub: [@sahilrafiq](https://github.com/sahilrafiq)
- LinkedIn: [Sahil Rafiq](https://www.linkedin.com/in/sahil-rafiq)

---

Built with ❤️ using React + TypeScript + Tailwind CSS