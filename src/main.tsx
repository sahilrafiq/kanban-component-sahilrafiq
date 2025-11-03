import React from 'react';
import ReactDOM from 'react-dom/client';
import { KanbanBoard } from './components/KanbanBoard/KanbanBoard';
import './styles/globals.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <KanbanBoard />
  </React.StrictMode>,
);