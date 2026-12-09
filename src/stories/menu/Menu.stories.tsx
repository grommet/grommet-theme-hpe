// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Menu, Page, PageContent, PageHeader, Text } from 'grommet';

const menuItems = [
  [
    { label: 'View', onClick: () => {} },
    { label: 'Edit', onClick: () => {} },
    { label: 'Duplicate', onClick: () => {} },
  ],
  [
    { label: 'Archive', onClick: () => {} },
    { label: 'Delete', onClick: () => {} },
  ],
];

function MenuRow({
  label,
  kind,
}: {
  label: string;
  kind: 'primary' | 'secondary' | 'toolbar' | undefined;
}) {
  return (
    <Box direction="row" wrap gap="small" align="center">
      <Box width="xxsmall">
        <Text size="small">{label}</Text>
      </Box>
      <Menu label="Actions" kind={kind} items={menuItems} />
    </Box>
  );
}

function MenuOverview() {
  return (
    <Page>
      <PageContent>
        <PageHeader title="Menu" />
        <Box gap="medium">
          <MenuRow label="Default" kind={undefined} />
          <MenuRow label="Primary" kind="primary" />
          <MenuRow label="Secondary" kind="secondary" />
          <MenuRow label="Toolbar" kind="toolbar" />
          <Box direction="row" wrap gap="small" align="center">
            <Box width="xxsmall">
              <Text size="small">Sizes</Text>
            </Box>
            <Menu label="Small" size="small" items={menuItems} secondary />
            <Menu label="Medium" size="medium" items={menuItems} secondary />
            <Menu label="Large" size="large" items={menuItems} secondary />
          </Box>
        </Box>
      </PageContent>
    </Page>
  );
}

const meta = {
  title: 'Theme/Menu',
};

export default meta;

export const Overview = {
  render: MenuOverview,
};
