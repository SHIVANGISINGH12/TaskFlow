import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Tasks } from './pages/tasks/tasks';
import { AddTasks } from './pages/add-tasks/add-tasks';
import { Home } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard,

    children: [
      {
        path: '',
        component: Home,
      },
      {
        path: 'tasks',
        component: Tasks,
      },
      {
        path: 'add-tasks',
        component: AddTasks,
      },
    ],
  },
];
