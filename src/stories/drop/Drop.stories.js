// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useId, useRef, useState } from 'react';
import {
  Box,
  Button,
  Drop,
  Heading,
  Page,
  PageContent,
  PageHeader,
  Paragraph,
} from 'grommet';

const align = { top: 'bottom', left: 'left' };

function DropOverview() {
  const [open, setOpen] = useState(false);
  const targetRef = useRef();
  const id = useId();
  const close = () => setOpen(false);

  return (
    <Page>
      <PageContent>
        <PageHeader title="Drop" />
        <Box align="start">
          <Button
            ref={targetRef}
            label="Toggle drop"
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={open ? id : undefined}
            onClick={() => setOpen((previous) => !previous)}
          />
          {open && (
            <Drop
              id={id}
              role="dialog"
              aria-labelledby={`${id}-title`}
              target={targetRef.current}
              align={align}
              onClickOutside={close}
              onEsc={close}
              restrictFocus
              trapFocus={false}
            >
              <Box pad="medium" gap="small" width="medium">
                <Heading id={`${id}-title`} level={3} margin="none">
                  Drop content
                </Heading>
                <Paragraph margin="none">
                  A drop displays contextual content near its target.
                </Paragraph>
                <Box align="end">
                  <Button label="Close" onClick={close} />
                </Box>
              </Box>
            </Drop>
          )}
        </Box>
      </PageContent>
    </Page>
  );
}

const meta = {
  title: 'Theme/Drop',
};

export default meta;

export const Overview = {
  render: DropOverview,
};
