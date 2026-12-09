// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useId, useState } from 'react';
import {
  Box,
  Button,
  Heading,
  Layer,
  Page,
  PageContent,
  PageHeader,
  Paragraph,
} from 'grommet';

function LayerExample({ sideDrawer }) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const title = sideDrawer ? 'Side drawer' : 'Modal dialog';
  const close = () => setOpen(false);

  return (
    <>
      <Button
        label={`Open ${title.toLowerCase()}`}
        onClick={() => setOpen(true)}
      />
      {open && (
        <Layer
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          position={sideDrawer ? 'right' : 'center'}
          full={sideDrawer ? 'vertical' : false}
          onEsc={close}
          onClickOutside={close}
        >
          <Box
            pad="medium"
            gap="medium"
            width="medium"
            fill={sideDrawer ? 'vertical' : false}
          >
            <Heading id={titleId} level={2} margin="none">
              {title}
            </Heading>
            <Paragraph margin="none">
              {sideDrawer
                ? 'A side drawer displays additional content alongside the page.'
                : 'A modal dialog focuses attention on a specific task or message.'}
            </Paragraph>
            <Box align="end">
              <Button label="Close" onClick={close} />
            </Box>
          </Box>
        </Layer>
      )}
    </>
  );
}

function LayerPage({ title, children }) {
  return (
    <Page>
      <PageContent>
        <PageHeader title={title} />
        <Box direction="row-responsive" gap="medium" align="start">
          {children}
        </Box>
      </PageContent>
    </Page>
  );
}

function LayerOverview() {
  return (
    <LayerPage title="Layers">
      <LayerExample sideDrawer={false} />
      <LayerExample sideDrawer />
    </LayerPage>
  );
}

function ModalDialogExample() {
  return (
    <LayerPage title="Modal dialog">
      <LayerExample sideDrawer={false} />
    </LayerPage>
  );
}

function SideDrawerExample() {
  return (
    <LayerPage title="Side drawer">
      <LayerExample sideDrawer />
    </LayerPage>
  );
}

const meta = {
  title: 'Theme/Layers',
};

export default meta;

export const Overview = {
  render: LayerOverview,
};

export const ModalDialog = {
  render: ModalDialogExample,
};

export const SideDrawer = {
  render: SideDrawerExample,
};
