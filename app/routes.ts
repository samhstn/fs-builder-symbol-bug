import {
  layout,
  route,
  type RouteConfig,
} from '@react-router/dev/routes';

export default [
  layout('./routes/cached-layout.tsx', [
    route('/builder-section-preview', './routes/builder-section.tsx'),
    route('/builder-symbol-preview', './routes/builder-symbol.tsx'),
    route('*', './routes/builder-page.tsx'),
  ]),
] satisfies RouteConfig;
