import { cacheMiddleware } from '@app/middleware/cache';
import { Outlet } from 'react-router';

export const middleware = [cacheMiddleware];

export default function Layout() {
  return <Outlet />;
}
