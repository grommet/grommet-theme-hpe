// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Heading, Page, PageContent, PageHeader, Paragraph } from 'grommet';

const PageSection = ({ title, description }) => (
  <Box
    background="background-front"
    border={{ color: 'border', side: 'all' }}
    gap="small"
    pad="medium"
    round="small"
  >
    <Heading level={2} margin="none">
      {title}
    </Heading>
    <Paragraph margin="none">{description}</Paragraph>
  </Box>
);

const meta = {
  title: 'Theme/Layout/Page',
  tags: ['autodocs'],
};

export default meta;

export const DefaultSpacing = {
  render: () => (
    <Page background="background-back">
      <PageContent>
        <PageHeader
          title="Page spacing"
          subtitle="The Page owns the default vertical padding."
        />
        <PageSection
          title="Overview"
          description="PageHeader adds no default top or bottom padding."
        />
      </PageContent>
      <PageContent>
        <PageSection
          title="Another section"
          description="Page container spacing separates PageContent sections."
        />
      </PageContent>
    </Page>
  ),
};

export const MultipleSectionsWithoutHeader = {
  render: () => (
    <Page background="background-back">
      <PageContent>
        <PageSection
          title="First section"
          description="This PageContent has no PageHeader."
        />
      </PageContent>
      <PageContent>
        <PageSection
          title="Second section"
          description="Outer Page padding is applied once across both sections."
        />
      </PageContent>
    </Page>
  ),
};

export const OverridePagePadding = {
  render: () => (
    <Page background="background-back" pad={{ top: 'small', bottom: 'small' }}>
      <PageContent>
        <PageSection
          title="Custom Page padding"
          description="The Page pad prop overrides the theme's vertical defaults."
        />
      </PageContent>
    </Page>
  ),
};

export const RemovePagePadding = {
  render: () => (
    <Page background="background-back" pad="none">
      <PageContent>
        <PageSection
          title="No Page padding"
          description="Set Page pad to none to remove the theme's default padding."
        />
      </PageContent>
    </Page>
  ),
};
