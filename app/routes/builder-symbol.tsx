import { BUILDER_API_KEY } from '@app/constants';
import { fetchBuilderContent } from '@app/helpers/fetch-builder-content.server';
import { type BuilderContent, Content } from '@builder.io/sdk-react';

import { customComponents } from '@/builder-registry';

export async function loader({
  request,
}: {
  request: Request;
}): Promise<BuilderContent | null> {
  const url = new URL(request.url);
  const content = await fetchBuilderContent({
    model: 'symbol',
    userAttributes: { urlPath: url.pathname },
  });
  return content;
}

const BuilderSymbol = ({ content }: { content: BuilderContent | null }) => (
  <Content
    model="symbol"
    apiKey={BUILDER_API_KEY}
    content={content}
    customComponents={customComponents}
    context={{}}
    enrich={true}
  />
);

export default BuilderSymbol;
