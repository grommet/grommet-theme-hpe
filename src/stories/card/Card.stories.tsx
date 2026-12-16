// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import {
  Box,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Grid,
  Heading,
  Page,
  PageContent,
  PageHeader,
  Paragraph,
  Text,
} from 'grommet';
import { LinkNext } from '@hpe-design/icons-grommet';

function CardOverview() {
  return (
    <Page>
      <PageContent>
        <PageHeader title="Card" />
        <Grid columns={{ count: 'fit', size: 'small' }} gap="medium">
          <Card as="section">
            <CardHeader>
              <Heading level={1} size="medium" margin="none">
                Default card
              </Heading>
            </CardHeader>
            <CardBody>
              <Paragraph margin="none">
                Cards group related content and actions for a shared subject.
              </Paragraph>
            </CardBody>
            <CardFooter background="background-contrast">
              <Text size="small" color="text-weak">
                Updated today
              </Text>
            </CardFooter>
          </Card>

          <Card
            as="section"
            onClick={() => {
              alert('Card clicked');
            }}
          >
            <CardHeader>
              <Heading level={1} size="medium" margin="none">
                Interactive card
              </Heading>
              <Button aria-label="Action" icon={<LinkNext />} tabIndex={-1} />
            </CardHeader>
            <CardBody>
              <Paragraph margin="none">
                Use cards to provide access to a destination or a detailed view.
              </Paragraph>
            </CardBody>
          </Card>
        </Grid>
      </PageContent>
    </Page>
  );
}

const meta = {
  title: 'Theme/Card',
};

export default meta;

export const Overview = {
  render: CardOverview,
};
