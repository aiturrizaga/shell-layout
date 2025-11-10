import { Routes } from '@angular/router';
import { ShellLayout } from './layouts/shell-layout/shell-layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { Content } from './pages/content/content';
import { Analytic } from './pages/analytic/analytic';
import { Comment } from './pages/comment/comment';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard'
    },
    {
        path: '',
        component: ShellLayout,
        children: [
            {
                path: 'dashboard',
                component: Dashboard
            },
            {
                path: 'content',
                component: Content
            },
            {
                path: 'analytics',
                component: Analytic
            },
            {
                path: 'comments',
                component: Comment
            }
        ]
    }
];
