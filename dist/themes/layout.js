"use strict";

exports.__esModule = true;
exports.buildLayoutTheme = void 0;
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
var pageContentBreakpoints = {
  xsmall: {
    gap: 'xlarge',
    pad: {
      horizontal: 'xlarge'
    }
  },
  small: {
    gap: 'xlarge',
    pad: {
      horizontal: 'xlarge'
    }
  },
  medium: {
    gap: 'xlarge',
    pad: {
      horizontal: 'medium'
    }
  },
  large: {
    gap: 'xlarge',
    pad: {
      horizontal: 'xlarge'
    }
  },
  xlarge: {
    gap: 'xlarge',
    pad: {
      horizontal: 'xlarge'
    }
  }
};
var buildLayoutTheme = exports.buildLayoutTheme = function buildLayoutTheme(tokens) {
  var global = tokens.global;
  return {
    nameValuePair: {
      column: {
        gap: '5xsmall'
      },
      name: {
        color: 'text-strong',
        weight: global.hpe.fontWeight.medium
      }
    },
    page: {
      container: {
        pad: {
          top: 'large',
          bottom: '3xlarge'
        },
        gap: 'xlarge'
      },
      wide: _extends({}, pageContentBreakpoints, {
        width: {
          min: '336px',
          max: '3xlarge'
        }
      }),
      narrow: _extends({}, pageContentBreakpoints, {
        width: {
          min: '336px',
          max: 'xlarge'
        }
      }),
      full: _extends({}, pageContentBreakpoints, {
        width: {
          min: '336px',
          max: '100%'
        }
      })
    },
    pageHeader: {
      pad: {
        top: 'none',
        bottom: 'none'
      },
      responsive: {
        actions: {
          pad: {
            top: 'xsmall'
          }
        },
        breakpoints: ['xsmall', 'small']
      },
      subtitle: {
        size: 'large'
      },
      size: {
        small: {
          pad: {
            top: 'none',
            bottom: 'none'
          },
          subtitle: {
            size: 'small'
          },
          title: {
            size: 'small'
          }
        },
        large: {
          pad: {
            top: 'none',
            bottom: 'none'
          },
          subtitle: {
            size: 'large'
          },
          title: {
            size: 'large'
          }
        }
      },
      xsmall: {
        areas: [['parent', 'parent'], ['title', 'actions'], ['subtitle', 'actions']],
        columns: [['xsmall', 'flex'], 'auto'],
        rows: ['auto', 'auto', 'auto'],
        gap: {
          row: '3xsmall',
          column: 'medium'
        }
      },
      small: {
        areas: [['parent', 'parent'], ['title', 'actions'], ['subtitle', 'actions']],
        columns: [['xsmall', 'flex'], 'auto'],
        rows: ['auto', 'auto', 'auto'],
        gap: {
          row: '3xsmall',
          column: 'xlarge'
        }
      },
      medium: {
        areas: [['parent', 'parent'], ['title', 'actions'], ['subtitle', 'actions']],
        columns: [['medium', 'flex'], 'auto'],
        rows: ['auto', 'auto', 'auto'],
        gap: {
          row: '3xsmall',
          column: 'medium'
        }
      },
      large: {
        areas: [['parent', 'parent'], ['title', 'actions'], ['subtitle', 'actions']],
        columns: [['medium', 'flex'], 'auto'],
        rows: ['auto', 'auto', 'auto'],
        gap: {
          row: '3xsmall',
          column: 'xlarge'
        }
      },
      xlarge: {
        areas: [['parent', 'parent'], ['title', 'actions'], ['subtitle', 'actions']],
        columns: [['medium', 'xlarge'], 'auto'],
        rows: ['auto', 'auto', 'auto'],
        gap: {
          row: '3xsmall',
          column: 'xlarge'
        }
      }
    },
    video: {
      scrubber: {
        thickness: 'xsmall'
      },
      time: {
        container: {
          pad: {
            horizontal: 'xsmall'
          }
        }
      }
    }
  };
};