import { reactRouter } from '@react-router/dev/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import { viteStaticCopy } from 'vite-plugin-static-copy';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      tailwindcss(),
      // Only include React Router plugin when not in Storybook
      ...(process.env.STORYBOOK ? [] : [reactRouter()]),
      tsconfigPaths(),
      viteStaticCopy({
        targets: [
          {
            src: 'public/*',
            dest: 'fs-frontend-assets',
          },
        ],
      }),
    ],
    ssr: {
      noExternal: ['@builder.io/sdk-react'],
    },
    optimizeDeps: {
      include: ['@builder.io/sdk-react'],
    },
    build: {
      assetsDir: 'fs-frontend-assets',
    },
    server: {
      proxy: {
        '/shared-assets/': {
          target: 'https://www.money.co.uk',
          changeOrigin: true,
        },
        '/fs-core-assets/': {
          target: 'https://www.money.co.uk',
          changeOrigin: true,
        },
        '/consent/': {
          target: 'https://www.staging.money.co.uk',
          changeOrigin: true,
        },
        '/api/': {
          target: (
            env.FS_API_URL_INTERNAL ?? 'https://www.money.co.uk/api'
          ).replace(/\/api$/, ''),
          changeOrigin: true,
        },
      },
    },
    resolve:
      process.env.NODE_ENV === 'development'
        ? {}
        : {
            alias: {
              'react-dom/server': 'react-dom/server.node',
            },
          },
  };
});
