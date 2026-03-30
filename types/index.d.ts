import type { Experiences } from '@app/types/builder';

declare global {
  interface Window {
    __APP_VERSION__?: string;
    __FS_FRONTEND_APP_ENV?: string;
    __FS_FRONTEND_APP_VERSION?: string;
    __PRODUCT_CATEGORY__?: string;
    __PAGE_TYPE__?: string;
    __experiences__?: Experiences;
  }
}
