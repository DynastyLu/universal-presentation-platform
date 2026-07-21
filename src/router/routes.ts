import { lazy, type ComponentType } from 'react';
import { ROUTES } from '@/constants/routes';

export interface AppRoute {
  path: string;
  title: string;
  icon: string;
  component: ComponentType;
  headerOnly?: boolean;
}

export interface RouteCategory {
  key: string;
  title: string;
  icon: string;
  routes: AppRoute[];
}

const Home = lazy(() => import('@/pages/Home'));

export const routeCategories: RouteCategory[] = [
  {
    key: 'main',
    title: '导航',
    icon: '⌂',
    routes: [{ path: ROUTES.HOME, title: '首页', icon: '⌂', component: Home }],
  },
];

export const headerRoutes: AppRoute[] = [];

const routes: AppRoute[] = [...routeCategories.flatMap((c) => c.routes), ...headerRoutes];

export default routes;
