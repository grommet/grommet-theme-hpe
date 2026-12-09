// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext, useMemo, useState } from 'react';
import {
  Box,
  Button,
  Notification,
  Page,
  PageContent,
  PageHeader,
  Text,
  ThemeContext,
} from 'grommet';

const statuses = ['normal', 'info', 'warning', 'critical', 'unknown'];

function ToastRow({ status }) {
  const theme = useContext(ThemeContext);
  const [target, setTarget] = useState(null);
  const [visible, setVisible] = useState(true);
  const label = status.charAt(0).toUpperCase() + status.slice(1);
  // Preserve the DOM target; ThemeContext.Extend deep-merges it as an object.
  const toastTheme = useMemo(
    () => ({
      ...theme,
      notification: {
        ...theme.notification,
        toast: {
          ...theme.notification.toast,
          layer: {
            ...theme.notification.toast.layer,
            target,
            margin: 'none',
          },
        },
      },
    }),
    [theme, target],
  );

  return (
    <Box direction="row-responsive" gap="small" align="center">
      <Box width="small">
        <Text weight="bold">{label}</Text>
      </Box>
      <Box
        ref={setTarget}
        width={{ max: 'medium' }}
        height={{ min: '96px' }}
        fill="horizontal"
        justify="center"
      >
        {!visible && (
          <Button
            label={`Show ${status} toast`}
            onClick={() => setVisible(true)}
          />
        )}
      </Box>
      {target && visible && (
        <ThemeContext.Provider value={toastTheme}>
          <Notification
            status={status}
            title={`${label} notification`}
            message="This is an example toast notification."
            toast={{ autoClose: false, position: 'center' }}
            onClose={() => setVisible(false)}
          />
        </ThemeContext.Provider>
      )}
    </Box>
  );
}

function ToastsOverview() {
  return (
    <Page>
      <PageContent>
        <PageHeader title="Toast notifications" />
        <Box gap="medium">
          {statuses.map((status) => (
            <ToastRow key={status} status={status} />
          ))}
        </Box>
      </PageContent>
    </Page>
  );
}

const meta = {
  title: 'Theme/Notifications',
};

export default meta;

export const Toasts = {
  render: ToastsOverview,
};
