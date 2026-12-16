// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import {
  Box,
  Heading,
  Page,
  PageContent,
  PageHeader,
  Paragraph,
} from 'grommet';

function PageSection({
  title,
  description,
  level,
  contained,
}: {
  title: string | undefined;
  description: string;
  level: React.ComponentProps<typeof Heading>['level'];
  contained: boolean;
}) {
  return (
    <Box
      gap="small"
      background={contained ? 'background-surface-tone-1' : undefined}
      pad={contained ? 'medium' : undefined}
      round={contained ? 'small' : undefined}
    >
      {title && (
        <Heading level={level} margin="none">
          {title}
        </Heading>
      )}
      <Paragraph margin="none">{description}</Paragraph>
    </Box>
  );
}

const meta = {
  title: 'Theme/Page',
  tags: ['autodocs'],
};

export default meta;

export const DefaultSpacing = {
  render: () => (
    <Page background="background-surface-base">
      <PageContent>
        <PageHeader
          title="Page spacing"
          subtitle="The Page owns the default vertical padding."
        />
        <PageSection
          title={undefined}
          description="PageHeader adds no default top or bottom padding."
          level={2}
          contained
        />
        <PageSection
          title="Another section"
          description="PageContent spacing separates content sections."
          level={2}
          contained={false}
        />
        <PageSection
          title="Another section"
          description="PageContent spacing separates content sections."
          level={2}
          contained
        />
      </PageContent>
    </Page>
  ),
};
