// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box, Button, Text } from 'grommet';

export function ButtonTip() {
  return (
    <Box direction="row" gap="xlarge" pad="large" wrap>
      <Box gap="small" align="start">
        <Text weight="bold">Rest</Text>
        <Button label="Action" tip="More information" onClick={() => {}} />
      </Box>
      <Box gap="small" align="start">
        <Text weight="bold">Hover</Text>
        <Button
          className="pseudo-hover"
          label="Action"
          tip={{ content: 'More information', defaultVisible: true }}
          onClick={() => {}}
        />
      </Box>
    </Box>
  );
}
