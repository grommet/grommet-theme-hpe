// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
export const buildMiscTheme = (tokens, context) => {
  const { components, global, large, light, dark } = tokens;
  const { Close, CircleFill, Checkmark, Left, Right, StatusCritical } =
    context.icons;

  // `icon-onSelectedPrimaryStrong` in theme.global.colors (colors.js) has its
  // light/dark values intentionally swapped to compensate for Grommet's
  // background-driven smart color pairing (see colors.js `swapped()`).
  // Stepper's indicator.color is resolved via normalizeColor(color, theme),
  // which just picks light/dark off of theme.dark with no smart pairing, so
  // using the semantic token name here would render the swapped/wrong color.
  // Pulling the raw values directly from the token files gives us the color
  // exactly as authored.
  const iconOnSelectedPrimaryStrong = {
    light: light.hpe.color.icon.onSelectedPrimaryStrong,
    dark: dark.hpe.color.icon.onSelectedPrimaryStrong,
  };

  return {
    box: {
      border: {
        offset: '3xsmall',
      },
    },
    diagram: {
      line: { color: 'dataVis-categorical-10' },
    },
    distribution: { gap: '3xsmall' },
    footer: { gap: 'medium' },
    header: { gap: 'medium' },
    icon: {
      disableScaleDown: true,
      matchSize: true,
      size: {
        xsmall: large.hpe.icon.xsmall.size,
        small: large.hpe.icon.small.size,
        medium: large.hpe.icon.medium.size,
        large: large.hpe.icon.large.size,
        xlarge: large.hpe.icon.xlarge.size,
        xxlarge: large.hpe.icon.xxlarge.size,
      },
    },
    meter: {
      background: 'background-contrast',
      color: 'dataVis-categorical-10',
      colors: [
        'dataVis-categorical-10',
        'dataVis-categorical-20',
        'dataVis-categorical-30',
        'dataVis-categorical-40',
        'dataVis-categorical-50',
        'dataVis-categorical-60',
        'dataVis-categorical-70',
        'dataVis-categorical-80',
      ],
      gap: '5xsmall',
    },
    stepper: {
      button: {
        pad: large.hpe.spacing['5xsmall'],
        gap: large.hpe.spacing.xxsmall,
      },
      label: { color: 'text-default' },
      description: { color: 'text-default' },
      errorText: { color: 'text-critical' },
      disabledReason: { color: 'text-default' },
      connector: {
        color: 'border-default',
        gap: large.hpe.spacing['4xsmall'],
      },
      vertical: {
        button: {
          gap: large.hpe.spacing.small,
        },
      },
      subStep: {
        indicator: {
          iconSize: large.hpe.icon.medium.size,
        },
      },
      pending: {
        indicator: {
          border: { color: 'icon-weak' },
        },
        hover: {
          indicator: {
            border: { color: 'icon-strong' },
            background: 'transparent',
          },
          label: {
            color: 'text-strong',
          },
        },
      },
      current: {
        indicator: {
          icon: CircleFill,
          background: 'background-selected-primary-strong',
          color: iconOnSelectedPrimaryStrong,
          border: { color: 'transparent' },
        },
        label: {
          color: 'text-primary',
        },
        hover: {
          indicator: {
            background: 'background-selected-primary-strong-hover',
            color: iconOnSelectedPrimaryStrong,
            border: { color: 'transparent' },
          },
        },
      },
      currentCompleted: {
        indicator: {
          icon: Checkmark,
          background: 'background-selected-primary-strong',
          color: iconOnSelectedPrimaryStrong,
          border: { color: 'transparent' },
        },
        label: {
          color: 'text-primary',
        },
        connector: {
          color: 'foreground-primary',
        },
        hover: {
          indicator: {
            background: 'background-selected-primary-strong-hover',
            color: iconOnSelectedPrimaryStrong,
            border: { color: 'transparent' },
          },
        },
      },
      completed: {
        indicator: {
          icon: Checkmark,
          color: 'icon-primary',
          border: { color: 'icon-primary' },
        },
        label: {
          color: 'text-primary',
        },
        connector: {
          color: 'foreground-primary',
        },
        hover: {
          indicator: {
            border: { color: 'icon-primary-hover' },
            color: 'icon-primary-hover',
          },
        },
      },
      error: {
        indicator: {
          icon: StatusCritical,
          border: { color: 'icon-critical' },
          color: 'icon-critical',
        },
        label: {
          color: 'text-critical',
        },
        connector: {
          color: 'border-critical',
        },
        hover: {
          indicator: {
            border: { color: 'icon-critical-hover' },
            color: 'icon-critical-hover',
            background: 'transparent',
          },
        },
      },
      currentError: {
        indicator: {
          icon: StatusCritical,
          border: { color: 'transparent' },
          background: 'background-critical-strong',
          color: 'icon-onCriticalStrong',
        },
        label: {
          color: 'text-critical',
        },
        connector: {
          color: 'border-critical',
        },
        description: {
          color: 'text-critical',
        },
        hover: {
          indicator: {
            border: { color: 'background-critical-strong-hover' },
            color: 'icon-onCriticalStrong',
            background: 'background-critical-strong-hover',
          },
        },
      },
      disabled: {
        indicator: {
          border: { color: 'icon-disabled' },
          background: 'transparent',
        },
        label: {
          color: 'text-default',
        },
        connector: {
          color: 'border-disabled',
        },
      },
    },
    wizard: {
      container: {
        background: 'background-surface-base',
      },
      body: {
        pad: 'xlarge',
      },
      header: {
        background: 'background-surface-tone-1',
        pad: { horizontal: 'xlarge', vertical: 'xsmall' },
        title: {
          size: 'large',
        },
        close: {
          icon: Close,
        },
      },
      progress: {
        vertical: {
          width: 'xsmall',
        },
      },
      stepHeader: {
        counter: {
          size: 'small',
          color: 'text-default',
        },
        title: {
          size: 'xlarge',
        },
        description: {
          size: 'large',
          color: 'text-default',
          margin: { top: '3xsmall' },
        },
      },
      content: {
        background: 'background-surface-tone-1',
        round: 'xsmall',
      },
      footer: {
        pad: { horizontal: 'xlarge', vertical: 'xsmall' },
        gap: { row: '3xsmall', column: 'xsmall' },
        background: 'background-surface-tone-1',
        button: {
          next: { icon: Right },
          previous: { icon: Left },
          skip: { icon: Right },
        },
      },
    },
    tag: {
      border: { color: 'border-weak' },
      icons: { remove: Close },
      pad: {
        horizontal: components.hpe.element?.medium?.paddingX?.default,
        vertical: components.hpe.element?.medium.paddingY,
      },
      remove: { kind: 'default', margin: { right: '3xsmall' } },
      value: { weight: global.hpe.fontWeight.medium },
      round: 'xsmall',
      size: {
        xsmall: {
          icon: undefined,
          pad: {
            vertical: components.hpe.element?.small.paddingY,
            horizontal: components.hpe.element?.small?.paddingX?.default,
          },
          remove: {
            size: 'xsmall',
            margin: {
              right: 'none',
              vertical: '-1px',
            },
          },
        },
        small: {
          icon: undefined,
          pad: {
            vertical: components.hpe.element?.small.paddingY,
            horizontal: components.hpe.element?.small?.paddingX?.default,
          },
          remove: { size: 'xsmall', margin: { right: '2px' } },
        },
        medium: {
          icon: undefined,
          pad: {
            vertical: components.hpe.element?.medium.paddingY,
            horizontal: components.hpe.element?.medium?.paddingX?.default,
          },
          remove: { size: 'small', margin: { right: '5xsmall' } },
        },
        large: {
          icon: undefined,
          pad: {
            vertical: components.hpe.element?.large.paddingY,
            horizontal: components.hpe.element?.large?.paddingX?.default,
          },
          remove: { size: 'medium', margin: { right: '5xsmall' } },
        },
        xlarge: {
          icon: undefined,
          pad: {
            vertical: components.hpe.element?.xlarge.paddingY,
            horizontal: components.hpe.element?.xlarge?.paddingX?.default,
          },
          remove: { size: 'large', margin: { right: '3xsmall' } },
        },
      },
    },
  };
};
