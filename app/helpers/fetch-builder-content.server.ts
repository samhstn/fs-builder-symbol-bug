import { isProd } from '@app/config';
import { BUILDER_API_KEY, ZERO } from '@app/constants';
import { type BuilderContent, fetchOneEntry } from '@builder.io/sdk-react';

export const fetchBuilderContent = async ({
  model,
  userAttributes,
  query,
}: {
  model: string;
  userAttributes: {
    urlPath: string;
    experiences?: string[];
    businessType?: string;
  };
  query?: object;
}): Promise<BuilderContent | null> => {
  const content = await fetchOneEntry({
    model,
    apiKey: BUILDER_API_KEY,
    userAttributes,
    ...(query ? { query } : {}),
    cacheSeconds: ZERO,
    staleCacheSeconds: ZERO,
    includeUnpublished: !isProd,
    enrich: true,
  });

  if (content) {
    const rawTitle: unknown = content.data?.title;
    const title = typeof rawTitle === 'string' ? rawTitle : null;
    const contentName = content.name ?? title ?? 'unknown';
    console.log(`Builder ${model} fetched: '${contentName}'`);
  } else {
    console.log(`No Builder ${model} found`);
  }

  return content;
};
