import {
  BUILDER_API_KEY,
  noCacheHeaders,
  NOT_FOUND_STATUS,
} from '@app/constants';
import { fetchBuilderContent } from '@app/helpers/fetch-builder-content.server';
import { Content, isPreviewing } from '@builder.io/sdk-react';
import dayjs from 'dayjs';
import type { HeadersFunction } from 'react-router';

import { customComponents } from '@/builder-registry';

const hasStateProfile = (obj: unknown): boolean => {
  if (!obj || typeof obj !== 'object') {
    return false;
  }

  for (const [, value] of Object.entries(obj)) {
    if (typeof value === 'string' && value.includes('state._smeProfile')) {
      return true;
    }

    if (value && typeof value === 'object') {
      if (hasStateProfile(value)) {
        return true;
      }
    }
  }

  return false;
};

export const headers: HeadersFunction = () => noCacheHeaders;

// eslint-disable-next-line complexity
export async function loader({
  request,
}: {
  request: Request;
}) {
  const url = new URL(request.url);
  const content = await fetchBuilderContent({
    model: 'page',
    userAttributes: { urlPath: url.pathname },
  });

  if (!content && !isPreviewing(url.search)) {
    // eslint-disable-next-line @typescript-eslint/only-throw-error
    throw new Response('Not Found', { status: NOT_FOUND_STATUS });
  }

  return {
    content,
  };
}

const process = () => {
  for (let i = 0; i < 1000000; i++) {
    // Simulate heavy processing
  }
}

export default function BuilderPage({
  loaderData,
}: any) {
  const { content, profile } = loaderData;

  if (typeof window !== 'undefined') {
    process()
  }

  const lastPublished = content?.lastUpdated
    ? dayjs(content.lastUpdated).format('D MMMM YYYY')
    : '';

  return (
    <>
      <Content
        model="page"
        apiKey={BUILDER_API_KEY}
        content={content}
        customComponents={customComponents}
        context={{}}
        data={{ lastPublished, _smeProfile: profile }}
        enrich={true}
      />
    </>
  );
}
