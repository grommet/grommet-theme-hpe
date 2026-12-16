// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
const contentGap = { gap: 'large' };
const pageContentSpacing = {
  xsmall: contentGap,
  small: contentGap,
  medium: contentGap,
  large: contentGap,
  xlarge: contentGap,
};

export const buildLayoutTheme = (tokens) => {
  const { global } = tokens;

  return {
    nameValuePair: {
      column: {
        gap: '5xsmall',
      },
      name: { color: 'text-strong', weight: global.hpe.fontWeight.medium },
    },
    page: {
      container: {
        pad: { top: 'large', bottom: '3xlarge' },
        gap: 'xxlarge',
      },
      wide: {
        width: {
          min: '336px',
          max: '3xlarge',
        },
        xsmall: {
          ...pageContentSpacing.xsmall,
          pad: { horizontal: 'xlarge' },
        },
        small: {
          ...pageContentSpacing.small,
          pad: { horizontal: 'xlarge' },
        },
        medium: {
          ...pageContentSpacing.medium,
          pad: { horizontal: 'medium' },
        },
        large: {
          ...pageContentSpacing.large,
          pad: { horizontal: 'xlarge' },
        },
        xlarge: {
          ...pageContentSpacing.xlarge,
          pad: { horizontal: 'xlarge' },
        },
      },
      narrow: {
        width: {
          min: '336px',
          max: 'xlarge',
        },
        xsmall: { pad: { horizontal: 'xlarge' } },
        small: {
          pad: { horizontal: 'xlarge' },
        },
        medium: {
          pad: { horizontal: 'medium' },
        },
        large: {
          pad: { horizontal: 'xlarge' },
        },
        xlarge: { pad: { horizontal: 'xlarge' } },
      },
      full: {
        width: {
          min: '336px',
          max: '100%',
        },
        xsmall: { pad: { horizontal: 'xlarge' } },
        small: {
          pad: { horizontal: 'xlarge' },
        },
        medium: {
          pad: { horizontal: 'medium' },
        },
        large: {
          pad: { horizontal: 'xlarge' },
        },
        xlarge: { pad: { horizontal: 'xlarge' } },
      },
    },
    pageHeader: {
      pad: {
        top: 'none',
        bottom: 'none',
      },
      responsive: {
        actions: {
          pad: {
            top: 'xsmall',
          },
        },
        breakpoints: ['xsmall', 'small'],
      },
      subtitle: { size: 'large' },
      size: {
        small: {
          pad: {
            top: 'none',
            bottom: 'none',
          },
          subtitle: {
            size: 'small',
          },
          title: {
            size: 'small',
          },
        },
        large: {
          pad: {
            top: 'none',
            bottom: 'none',
          },
          subtitle: {
            size: 'large',
          },
          title: {
            size: 'large',
          },
        },
      },
      xsmall: {
        areas: [
          ['parent', 'parent'],
          ['title', 'actions'],
          ['subtitle', 'actions'],
        ],
        columns: [['xsmall', 'flex'], 'auto'],
        rows: ['auto', 'auto', 'auto'],
        gap: { row: '3xsmall', column: 'medium' },
      },
      small: {
        areas: [
          ['parent', 'parent'],
          ['title', 'actions'],
          ['subtitle', 'actions'],
        ],
        columns: [['xsmall', 'flex'], 'auto'],
        rows: ['auto', 'auto', 'auto'],
        gap: { row: '3xsmall', column: 'xlarge' },
      },
      medium: {
        areas: [
          ['parent', 'parent'],
          ['title', 'actions'],
          ['subtitle', 'actions'],
        ],
        columns: [['medium', 'flex'], 'auto'],
        rows: ['auto', 'auto', 'auto'],
        gap: { row: '3xsmall', column: 'medium' },
      },
      large: {
        areas: [
          ['parent', 'parent'],
          ['title', 'actions'],
          ['subtitle', 'actions'],
        ],
        columns: [['medium', 'flex'], 'auto'],
        rows: ['auto', 'auto', 'auto'],
        gap: { row: '3xsmall', column: 'xlarge' },
      },
      xlarge: {
        areas: [
          ['parent', 'parent'],
          ['title', 'actions'],
          ['subtitle', 'actions'],
        ],
        columns: [['medium', 'xlarge'], 'auto'],
        rows: ['auto', 'auto', 'auto'],
        gap: { row: '3xsmall', column: 'xlarge' },
      },
    },
    video: {
      scrubber: {
        thickness: 'xsmall',
      },
      time: {
        container: {
          pad: { horizontal: 'xsmall' },
        },
      },
    },
  };
};
