// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
/* eslint-env browser */
import React from 'react';
import { renderToString } from 'react-dom/server.node';
import {
  Box,
  CheckBox,
  CheckBoxGroup,
  Form,
  FormField,
  Grommet,
  Pagination,
  RadioButton,
  RadioButtonGroup,
  Select,
  StarRating,
  TextInput,
  ThumbsRating,
} from 'grommet';
import { ServerStyleSheet } from 'styled-components';
import {
  primitives as localPrimitives,
  dark as localDark,
  light as localLight,
  dimension as localDimension,
  small as localSmall,
  global as localGlobal,
  components as localComponents,
} from 'hpe-design-tokens/grommet';
import { buildTheme } from '../../themes/hpe';

describe('Structural and Contract Tests', () => {
  const tokens = {
    primitives: localPrimitives,
    light: localLight,
    dark: localDark,
    small: localSmall,
    large: localDimension,
    global: localGlobal,
    components: localComponents,
  };

  let theme;

  beforeAll(() => {
    theme = buildTheme(tokens, { 'v6-backwards-compatibility': false });
  });

  describe('Page spacing', () => {
    it('separates outer Page and PageContent spacing from PageHeader spacing', () => {
      expect(theme.page.container).toEqual({
        pad: { top: 'large', bottom: '3xlarge' },
        gap: 'xlarge',
      });

      ['wide', 'narrow', 'full'].forEach((width) => {
        ['xsmall', 'small', 'medium', 'large', 'xlarge'].forEach(
          (breakpoint) => {
            expect(theme.page[width][breakpoint].gap).toBe('xlarge');
          },
        );
      });

      expect(theme.pageHeader.pad).toEqual({ top: 'none', bottom: 'none' });
      expect(theme.pageHeader.size.small.pad).toEqual({
        top: 'none',
        bottom: 'none',
      });
      expect(theme.pageHeader.size.large.pad).toEqual({
        top: 'none',
        bottom: 'none',
      });
    });
  });

  describe('Pagination step select', () => {
    it.each([
      { mode: 'light', horizontal: '12px', vertical: '5px' },
      { mode: 'dark', horizontal: '12px', vertical: '5px' },
      {
        mode: 'light',
        horizontal: '17px',
        vertical: '7px',
        customPadding: true,
      },
    ])(
      'restores the value spacing without changing other borders ($mode, custom: $customPadding)',
      ({ mode, horizontal, vertical, customPadding }) => {
        const sheet = new ServerStyleSheet();
        try {
          const currentTheme = customPadding
            ? {
                ...theme,
                global: {
                  ...theme.global,
                  input: {
                    ...theme.global.input,
                    pad: { horizontal, vertical },
                  },
                },
              }
            : theme;
          const html = renderToString(
            sheet.collectStyles(
              <Grommet theme={currentTheme} themeMode={mode}>
                <Pagination numberItems={100} step={25} stepOptions />
                <Select
                  aria-label="Other select"
                  options={[25]}
                  value={25}
                  valueLabel={<Box border>25</Box>}
                />
              </Grommet>,
            ),
          );
          const document = new DOMParser().parseFromString(html, 'text/html');
          const css = sheet.getStyleTags();
          const select = document.querySelector(
            'button[aria-label^="Items per page"]',
          );
          const value = select.querySelector('div > div > div');
          const otherValue = document.querySelector(
            'button[aria-label^="Other select"] div > div > div',
          );
          const valueRules = Array.from(
            css.matchAll(/([^{}]+)\{([^{}]*)\}/g),
            ([, selector, declarations]) => ({
              selector: selector.split('*/').pop().trim(),
              declarations,
            }),
          ).filter(
            ({ selector, declarations }) =>
              selector.includes('button[aria-haspopup=') &&
              declarations.includes('border:0;'),
          );
          const ruleFor = (element) =>
            valueRules.find(({ selector }) => element.matches(selector));
          const ownStyles = (element) =>
            Array.from(element.classList)
              .flatMap(
                (className) =>
                  css.match(new RegExp(`\\.${className}\\{[^}]*\\}`, 'g')) ||
                  [],
              )
              .join(' ');

          expect(value.textContent).toBe('25');
          expect(ownStyles(value)).toMatch(/border:solid 1px/);
          expect(ownStyles(select)).toMatch(/border:(?:solid 1px|1px solid)/);
          const valueRule = ruleFor(value);
          expect(valueRule).toBeDefined();
          expect(valueRule.declarations).toContain(
            `padding-left:${horizontal};`,
          );
          expect(valueRule.declarations).toContain(
            `padding-right:${horizontal};`,
          );
          expect(valueRule.declarations).toContain(`padding-top:${vertical};`);
          expect(valueRule.declarations).toContain(
            `padding-bottom:${vertical};`,
          );
          expect(ruleFor(select)).toBeUndefined();
          expect(ruleFor(otherValue)).toBeUndefined();
          expect(ownStyles(otherValue)).toMatch(/border:solid 1px/);
        } finally {
          sheet.seal();
        }
      },
    );
  });

  describe('Standalone control spacing', () => {
    const render = (content) => {
      const sheet = new ServerStyleSheet();
      try {
        const html = renderToString(
          sheet.collectStyles(<Grommet theme={theme}>{content}</Grommet>),
        );
        return {
          document: new DOMParser().parseFromString(html, 'text/html'),
          css: sheet.getStyleTags(),
        };
      } finally {
        sheet.seal();
      }
    };

    const stylesFor = (element, css) =>
      Array.from(element.classList)
        .flatMap(
          (className) =>
            css.match(new RegExp(`\\.${className}[^{}]*\\{[^}]*\\}`, 'g')) ||
            [],
        )
        .join(' ');

    const groupItemPadding = `padding:${
      localComponents.hpe.formField.default.medium.input.group.item.paddingY
    } ${
      localComponents.hpe.formField.default.medium.input.group.item.paddingX
    }`;

    const hasItemRule = (label, css) => {
      const rules = Array.from(
        css.matchAll(/:where\(([^)]+)\)\{(padding:[^;}]+);?\}/g),
      );
      return rules.some(
        ([, selector, padding]) =>
          label.matches(selector) && padding === groupItemPadding,
      );
    };

    const expectItemRule = (label, css) =>
      expect(hasItemRule(label, css)).toBe(true);

    it.each([
      ['CheckBox', <CheckBox label="Option" />],
      ['RadioButton', <RadioButton label="Option" />],
    ])('%s does not apply group-item padding when standalone', (_, control) => {
      const { document, css } = render(control);
      const label = document.querySelector('label');

      expect(stylesFor(label, css)).not.toContain(groupItemPadding);
    });

    it.each([false, true])(
      'keeps a standalone checkbox or toggle unpadded (toggle: %s)',
      (toggle) => {
        const { document, css } = render(
          <CheckBox label="Option" toggle={toggle} />,
        );
        expect(stylesFor(document.querySelector('label'), css)).not.toMatch(
          /padding(?:-[a-z]+)?:/,
        );
      },
    );

    it('does not apply group-item padding to a CheckBox inside FormField', () => {
      const { document, css } = render(
        <FormField>
          <CheckBox label="Option" />
        </FormField>,
      );
      const label = document.querySelector('label');

      expect(stylesFor(label, css)).not.toContain(groupItemPadding);
    });

    it.each([false, true])(
      'provides a low-specificity fallback for FormField checkbox (toggle: %s)',
      (toggle) => {
        const { document, css } = render(
          <FormField>
            <CheckBox label="Option" focusIndicator toggle={toggle} />
          </FormField>,
        );
        const label = document.querySelector('label');

        expectItemRule(label, css);
        expect(stylesFor(label, css)).not.toMatch(/padding(?:-[a-z]+)?:/);
      },
    );

    it('provides a fallback for a generated FormField checkbox', () => {
      const { document, css } = render(
        <Form>
          <FormField name="option" component={CheckBox} />
        </Form>,
      );
      expectItemRule(
        document.querySelector('input[type="checkbox"]').closest('label'),
        css,
      );
    });

    it('lets explicit FormField checkbox padding override the fallback', () => {
      const { document, css } = render(
        <FormField>
          <CheckBox label="Option" focusIndicator pad="small" />
        </FormField>,
      );
      const label = document.querySelector('label');

      expectItemRule(label, css);
      expect(stylesFor(label, css)).toContain('padding:16px');
    });

    it.each([false, true])(
      'allows explicit checkbox group option padding (in FormField: %s)',
      (inFormField) => {
        const group = (
          <CheckBoxGroup
            options={[
              { label: 'Default', value: 'default' },
              { label: 'Padded', value: 'padded', pad: 'small' },
            ]}
          />
        );
        const { document, css } = render(
          inFormField ? <FormField>{group}</FormField> : group,
        );
        const [defaultLabel, paddedLabel] = document.querySelectorAll(
          '[role="group"] > label',
        );

        expectItemRule(defaultLabel, css);
        expectItemRule(paddedLabel, css);
        expect(stylesFor(defaultLabel, css)).not.toMatch(
          /padding(?:-[a-z]+)?:/,
        );
        expect(stylesFor(paddedLabel, css)).toContain('padding:16px');
      },
    );

    it('retains group-item padding for a standalone CheckBoxGroup', () => {
      const { document, css } = render(<CheckBoxGroup options={['Option']} />);
      const group = document.querySelector('[role="group"]');

      expect(stylesFor(group, css)).toContain(groupItemPadding);
    });

    it.each([false, true])(
      'pads only RadioButtonGroup items inside a FormField (disabled: %s)',
      (disabled) => {
        const { document, css } = render(
          <>
            <RadioButtonGroup options={['Standalone']} />
            <FormField disabled={disabled}>
              <RadioButtonGroup
                options={['First', 'Second']}
                disabled={disabled}
              />
            </FormField>
          </>,
        );
        const [standalone, field] = document.querySelectorAll(
          '[role="radiogroup"]',
        );
        const standaloneLabel = standalone.querySelector('label');
        expect(hasItemRule(standaloneLabel, css)).toBe(false);
        expect(stylesFor(standalone, css)).not.toContain(groupItemPadding);
        field.querySelectorAll('label').forEach((label) => {
          expectItemRule(label, css);
        });
      },
    );

    it('pads a generated FormField RadioButtonGroup', () => {
      const { document, css } = render(
        <Form>
          <FormField
            name="option"
            component={RadioButtonGroup}
            options={['First', 'Second']}
          />
        </Form>,
      );
      const labels = document.querySelectorAll('[role="radiogroup"] > label');
      expect(labels).toHaveLength(2);
      labels.forEach((label) => expectItemRule(label, css));
    });

    it('sets a 12px standalone radio group row gap, but none in FormField', () => {
      const { document, css } = render(
        <>
          <RadioButtonGroup options={['First', 'Second']} />
          <FormField>
            <RadioButtonGroup options={['First', 'Second']} />
          </FormField>
        </>,
      );
      const [standalone, fieldGroup] = document.querySelectorAll(
        '[role="radiogroup"]',
      );
      const field = fieldGroup.closest(
        '[class*="FormField__FormFieldContentBox"]',
      );
      const gap = 'row-gap:var(--hpe-radio-button-group-row-gap, 12px)';

      expect(stylesFor(standalone, css)).toContain(gap);
      expect(stylesFor(fieldGroup, css)).toContain(gap);
      expect(stylesFor(field, css)).toContain(
        '--hpe-radio-button-group-row-gap:0px',
      );
      expect(
        standalone.closest('[class*="FormField__FormFieldContentBox"]'),
      ).toBeNull();
    });

    it.each([false, true])(
      'respects explicit radio group gaps (in FormField: %s)',
      (inFormField) => {
        const groups = (
          <>
            <RadioButtonGroup options={['Small']} gap="small" />
            <RadioButtonGroup options={['None']} gap="none" />
          </>
        );
        const { document, css } = render(
          inFormField ? (
            <>
              <FormField>
                <RadioButtonGroup options={['Small']} gap="small" />
              </FormField>
              <FormField>
                <RadioButtonGroup options={['None']} gap="none" />
              </FormField>
            </>
          ) : (
            groups
          ),
        );
        const [small, none] = document.querySelectorAll('[role="radiogroup"]');
        expect(stylesFor(small, css)).toContain('row-gap:16px');
        expect(stylesFor(none, css)).not.toContain('row-gap:');
      },
    );

    it('does not add a horizontal gap to a row radio group', () => {
      const { document, css } = render(
        <RadioButtonGroup options={['First', 'Second']} direction="row" wrap />,
      );
      const group = document.querySelector('[role="radiogroup"]');
      expect(stylesFor(group, css)).toContain(
        'row-gap:var(--hpe-radio-button-group-row-gap, 12px)',
      );
      expect(stylesFor(group, css)).not.toContain('column-gap:');
    });
  });

  describe('Control container hover backgrounds', () => {
    const renderControl = (
      Component,
      formField,
      disabled,
      { focus, focusIndicator } = {},
    ) => {
      const sheet = new ServerStyleSheet();
      const control = (
        <Component
          label="Option"
          disabled={disabled}
          focus={focus}
          focusIndicator={focusIndicator}
        />
      );
      try {
        const html = renderToString(
          sheet.collectStyles(
            <Grommet theme={theme}>
              {formField ? (
                <FormField disabled={disabled}>{control}</FormField>
              ) : (
                control
              )}
            </Grommet>,
          ),
        );
        const document = new DOMParser().parseFromString(html, 'text/html');
        return {
          label: document.querySelector('label'),
          css: sheet.getStyleTags(),
        };
      } finally {
        sheet.seal();
      }
    };

    const hoverStyles = (element, css) =>
      Array.from(element.classList)
        .map((name) => css.match(new RegExp(`\\.${name}:hover\\{([^}]*)\\}`)))
        .filter(Boolean)
        .map((match) => match[1])
        .join(' ');

    it.each([
      ['CheckBox', CheckBox],
      ['RadioButton', RadioButton],
    ])(
      '%s only applies the container hover background inside FormField',
      (_, Component) => {
        const standalone = renderControl(Component, false, false);
        const field = renderControl(Component, true, false);
        const hoverColor =
          theme.global.colors[
            localComponents.hpe.formField.default.input.group.item.hover
              .background
          ].light;

        expect(hoverStyles(standalone.label, standalone.css)).not.toContain(
          'background-color',
        );
        expect(hoverStyles(field.label, field.css)).not.toContain(
          'background-color',
        );
        expect(hoverStyles(field.label.parentElement, field.css)).toContain(
          `background-color:${hoverColor}`,
        );
      },
    );

    it.each([
      ['CheckBox', CheckBox],
      ['RadioButton', RadioButton],
    ])(
      '%s does not apply the FormField hover background when disabled',
      (_, Component) => {
        const field = renderControl(Component, true, true);

        expect(hoverStyles(field.label.parentElement, field.css)).not.toContain(
          'background-color',
        );
      },
    );

    it('preserves the radio button focus background without a focus indicator', () => {
      const focused = renderControl(RadioButton, false, false, {
        focus: true,
        focusIndicator: false,
      });
      const color =
        theme.global.colors[
          localComponents.hpe.formField.default.input.group.item.hover
            .background
        ].light;
      const labelStyles = Array.from(focused.label.classList)
        .map((name) => focused.css.match(new RegExp(`\\.${name}\\{([^}]*)\\}`)))
        .filter(Boolean)
        .map((match) => match[1])
        .join(' ');

      expect(labelStyles).toContain(`background-color:${color}`);
    });
  });

  describe('Group item hover backgrounds', () => {
    const renderGroup = (Component, formField, disabled, mode) => {
      const sheet = new ServerStyleSheet();
      const group = (
        <Component
          options={[
            { label: 'Enabled', value: 'enabled' },
            { label: 'Disabled', value: 'disabled', disabled: true },
          ]}
        />
      );
      try {
        const html = renderToString(
          sheet.collectStyles(
            <Grommet theme={theme} themeMode={mode}>
              {formField ? (
                <FormField disabled={disabled}>{group}</FormField>
              ) : (
                group
              )}
            </Grommet>,
          ),
        );
        return {
          document: new DOMParser().parseFromString(html, 'text/html'),
          css: sheet.getStyleTags(),
        };
      } finally {
        sheet.seal();
      }
    };

    const itemHoverRule = (css, role) =>
      css.match(
        new RegExp(
          `([^{}]+?\\[role=["']?${role}["']?\\]\\s*>\\s*label:not\\(\\[disabled\\]\\):hover)\\s*\\{([^}]*)\\}`,
        ),
      );

    it.each([
      ['CheckBoxGroup', CheckBoxGroup, 'group', 'light'],
      ['CheckBoxGroup', CheckBoxGroup, 'group', 'dark'],
      ['RadioButtonGroup', RadioButtonGroup, 'radiogroup', 'light'],
      ['RadioButtonGroup', RadioButtonGroup, 'radiogroup', 'dark'],
    ])('%s highlights enabled FormField items', (_, Component, role, mode) => {
      const field = renderGroup(Component, true, false, mode);
      const standalone = renderGroup(Component, false, false, mode);
      const [enabled, disabled] = field.document.querySelectorAll(
        `[role="${role}"] > label`,
      );
      const rule = itemHoverRule(field.css, role);
      const token =
        localComponents.hpe.formField.default.input.group.item.hover.background;

      expect(rule).not.toBeNull();
      expect(rule[2]).toContain(
        `background-color:${theme.global.colors[token][mode]}`,
      );
      enabled.setAttribute('data-hover', '');
      disabled.setAttribute('data-hover', '');
      const selector = rule[1]
        .replace(/^.*\*\//, '')
        .trim()
        .replace(':hover', '[data-hover]');
      expect(enabled.matches(selector)).toBe(true);
      expect(disabled.matches(selector)).toBe(false);
      expect(itemHoverRule(standalone.css, role)).toBeNull();
      const standaloneLabel = standalone.document.querySelector(
        `[role="${role}"] > label`,
      );
      Array.from(standaloneLabel.classList).forEach((name) => {
        const hoverRule = standalone.css.match(
          new RegExp(`\\.${name}:hover\\{([^}]*)\\}`),
        );
        if (hoverRule) expect(hoverRule[1]).not.toContain('background-color');
      });
    });

    it.each([
      ['CheckBoxGroup', CheckBoxGroup, 'group'],
      ['RadioButtonGroup', RadioButtonGroup, 'radiogroup'],
    ])(
      '%s does not highlight items in a disabled FormField',
      (_, Component, role) => {
        expect(
          itemHoverRule(renderGroup(Component, true, true, 'light').css, role),
        ).toBeNull();
      },
    );
  });

  describe('Disabled FormField borders', () => {
    const renderField = (Component, props, disabled, mode) => {
      const sheet = new ServerStyleSheet();
      try {
        const html = renderToString(
          sheet.collectStyles(
            <Grommet theme={theme} themeMode={mode}>
              <FormField disabled={disabled}>
                {React.createElement(Component, { ...props, disabled })}
              </FormField>
            </Grommet>,
          ),
        );
        const document = new DOMParser().parseFromString(html, 'text/html');
        return {
          content: document.querySelector(
            '[class*="FormField__FormFieldContentBox"]',
          ),
          css: sheet.getStyleTags(),
        };
      } finally {
        sheet.seal();
      }
    };

    const hasBorderOverride = ({ content, css }, color) =>
      Array.from(content.classList).some((name) =>
        css.includes(`.${name}.${name}{border-color:${color};}`),
      );

    const fields = [
      ['CheckBox', CheckBox, { label: 'Option' }, 'item'],
      ['CheckBoxGroup', CheckBoxGroup, { options: ['A', 'B'] }, 'container'],
      [
        'RadioButtonGroup',
        RadioButtonGroup,
        { options: ['A', 'B'] },
        'container',
      ],
      ['StarRating', StarRating, {}, 'container'],
      ['ThumbsRating', ThumbsRating, {}, 'container'],
    ];

    it.each(fields)(
      '%s overrides only its disabled FormField border',
      (name, Component, props, part) => {
        const token =
          localComponents.hpe.formField.default.input.group[part].disabled.rest
            .borderColor;
        ['light', 'dark'].forEach((mode) => {
          const color = theme.global.colors[token][mode];
          expect(
            hasBorderOverride(renderField(Component, props, true, mode), color),
          ).toBe(true);
          expect(
            hasBorderOverride(
              renderField(Component, props, false, mode),
              color,
            ),
          ).toBe(false);
        });
      },
    );

    it('does not override the disabled border of a TextInput FormField', () => {
      const field = renderField(TextInput, {}, true, 'light');
      const color = theme.global.colors['border-disabled'].light;
      const contentStyles = Array.from(field.content.classList)
        .map((name) => field.css.match(new RegExp(`\\.${name}\\{([^}]*)\\}`)))
        .filter(Boolean)
        .map((match) => match[1])
        .join(' ');

      expect(contentStyles).toContain(color);
      expect(hasBorderOverride(field, 'rgba(0, 0, 0, 0)')).toBe(false);
    });
  });

  describe('Toggle track', () => {
    const renderToggle = (checked, disabled, mode, inFormField, reverse) => {
      const sheet = new ServerStyleSheet();
      const toggle = (
        <CheckBox
          toggle
          label="Option"
          checked={checked}
          disabled={disabled}
          reverse={reverse}
          onChange={() => {}}
        />
      );
      try {
        const html = renderToString(
          sheet.collectStyles(
            <Grommet theme={theme} themeMode={mode}>
              {inFormField ? <FormField>{toggle}</FormField> : toggle}
            </Grommet>,
          ),
        );
        return {
          document: new DOMParser().parseFromString(html, 'text/html'),
          css: sheet.getStyleTags(),
        };
      } finally {
        sheet.seal();
      }
    };

    const trackHoverRule = ({ document, css }) => {
      const label = document.querySelector('label');
      const track = document.querySelector('input[type="checkbox"] + span');
      label.setAttribute('data-hover', '');
      return Array.from(
        css.matchAll(
          /([^{}]+label:hover input:not\(\[disabled\]\)\s*\+\s*[^{}]+)\{([^{}]*)\}/g,
        ),
      ).find(([, selector]) =>
        track.matches(
          selector
            .replace(/^.*\*\//, '')
            .trim()
            .replace(':hover', '[data-hover]'),
        ),
      );
    };

    it('sets the track height independently of the shared checkbox size', () => {
      const { track } = localComponents.hpe.switch.default.medium.control;
      const customTheme = {
        ...theme,
        checkBox: { ...theme.checkBox, size: '40px' },
      };

      expect(theme.checkBox.toggle.extend({ theme: customTheme })).toContain(
        `height: ${track.height};`,
      );
    });

    it.each([false, true])(
      'uses the switch token when checked is %s',
      (checked) => {
        const { track } = localComponents.hpe.switch.default.control;
        const color = (checked ? track.selected.hover : track.hover)
          .borderColor;
        const hoverTheme = {
          ...theme,
          global: {
            ...theme.global,
            colors: { ...theme.global.colors, [color]: '#123456' },
          },
        };

        expect(
          theme.checkBox.toggle.extend({ checked, theme: hoverTheme }),
        ).toMatch(/label:hover[^{}]+\{\s*border-color: #123456;/);
      },
    );

    it('does not style the track on hover when disabled', () => {
      expect(
        theme.checkBox.toggle.extend({ disabled: true, theme }),
      ).not.toContain('label:hover');
    });

    it.each([
      [false, 'light', false, false],
      [true, 'light', false, true],
      [false, 'dark', true, true],
      [true, 'dark', true, false],
    ])(
      'applies track hover background to the hovered label (checked: %s, mode: %s, FormField: %s, reverse: %s)',
      (checked, mode, inFormField, reverse) => {
        const rule = trackHoverRule(
          renderToggle(checked, false, mode, inFormField, reverse),
        );
        const { track } = localComponents.hpe.switch.default.control;
        const token = (checked ? track.selected.hover : track.hover).background;

        expect(rule).toBeDefined();
        expect(rule[2]).toContain(
          `background:${theme.global.colors[token][mode]}`,
        );
      },
    );

    it.each([false, true])(
      'does not apply track hover background when disabled (checked: %s)',
      (checked) => {
        expect(
          trackHoverRule(renderToggle(checked, true, 'light', false, false)),
        ).toBeUndefined();
      },
    );
  });

  describe('Critical property paths', () => {
    it('should have global.colors object', () => {
      expect(theme.global).toBeDefined();
      expect(theme.global.colors).toBeDefined();
      expect(typeof theme.global.colors).toBe('object');
    });

    it('should have global.focus definition', () => {
      expect(theme.global.focus).toBeDefined();
      expect(typeof theme.global.focus).toBe('object');
    });

    it('should have global.edgeSize definition', () => {
      expect(theme.global.edgeSize).toBeDefined();
      expect(typeof theme.global.edgeSize).toBe('object');
    });

    it('should have global.font definition', () => {
      expect(theme.global.font).toBeDefined();
      expect(typeof theme.global.font).toBe('object');
    });

    it('should have global.breakpoints definition', () => {
      expect(theme.global.breakpoints).toBeDefined();
      expect(typeof theme.global.breakpoints).toBe('object');
    });

    it('should have button.primary definition', () => {
      expect(theme.button).toBeDefined();
      expect(theme.button.primary).toBeDefined();
      expect(typeof theme.button.primary).toBe('object');
    });

    it('should have text and heading definitions', () => {
      expect(theme.text).toBeDefined();
      expect(theme.heading).toBeDefined();
      expect(typeof theme.text).toBe('object');
      expect(typeof theme.heading).toBe('object');
    });

    it('should have form field definitions', () => {
      expect(theme.formField).toBeDefined();
      expect(typeof theme.formField).toBe('object');
    });

    it('should have dateTimeInput definitions', () => {
      expect(theme.dateTimeInput).toBeDefined();
      expect(theme.dateTimeInput.container.round).toBeDefined();
      expect(theme.dateTimeInput.button.margin).toBeDefined();
      expect(theme.dateTimeInput.active.background).toBeDefined();
      expect(theme.dateTimeInput.active.indicator.color).toBeDefined();
      expect(theme.dateTimeInput.drop.border.size).toBeDefined();
      expect(theme.dateTimeInput.separator.pad).toBeDefined();
      expect(theme.dateTimeInput.icon.calendar).toBeDefined();
    });

    it('should have timeInput definitions', () => {
      expect(theme.timeInput).toBeDefined();
      expect(theme.timeInput.container.round).toBeDefined();
      expect(theme.timeInput.segment.pad.left).toBeDefined();
      expect(theme.timeInput.segment.active.background).toBeDefined();
      expect(theme.timeInput.segment.active.border.size).toBeDefined();
      expect(theme.timeInput.segment.active.border.color).toBeDefined();
      expect(theme.timeInput.drop.column.gap).toBeDefined();
      expect(theme.timeInput.drop.pad.horizontal).toBeDefined();
      expect(theme.timeInput.drop.option.container.pad.vertical).toBeDefined();
      expect(theme.timeInput.drop.option.container.round).toBeDefined();
      expect(theme.timeInput.drop.option.text.size).toBeDefined();
      expect(theme.timeInput.dropButton.icon).toBeDefined();
    });
  });

  describe('Color definitions', () => {
    it('should have text-strong color defined', () => {
      expect(theme.global.colors['text-strong']).toBeDefined();
    });

    it('should have focus color defined', () => {
      expect(theme.global.colors.focus).toBeDefined();
    });

    it('should have all required color keys', () => {
      const requiredColors = [
        'text',
        'text-strong',
        'focus',
        'background',
        'control',
      ];
      requiredColors.forEach((color) => {
        expect(theme.global.colors[color]).toBeDefined();
      });
    });
  });

  describe('Breakpoint definitions', () => {
    it('should have all required breakpoints', () => {
      const requiredBreakpoints = [
        'xsmall',
        'small',
        'medium',
        'large',
        'xlarge',
      ];
      requiredBreakpoints.forEach((bp) => {
        expect(theme.global.breakpoints[bp]).toBeDefined();
        expect(typeof theme.global.breakpoints[bp]).toBe('object');
      });
    });

    it('should have breakpoint properties', () => {
      const breakpoints = ['xsmall', 'small', 'medium', 'large', 'xlarge'];
      breakpoints.forEach((bp) => {
        expect(theme.global.breakpoints[bp]).toBeDefined();
        // value is optional (xlarge omits it), but must be a number when present
        const { value } = theme.global.breakpoints[bp];
        if (value !== undefined) {
          expect(typeof value).toBe('number');
        }
      });
    });

    it('should use caller-provided global breakpoint for responsive heading styles', () => {
      const customTokens = {
        ...tokens,
        global: {
          ...tokens.global,
          hpe: {
            ...tokens.global.hpe,
            breakpoint: {
              ...tokens.global.hpe.breakpoint,
              small: '1234px',
            },
          },
        },
      };

      const customTheme = buildTheme(customTokens, {
        'v6-backwards-compatibility': false,
      });
      const responsiveStyle = customTheme.heading.extend({
        level: 1,
        responsive: true,
      });

      expect(responsiveStyle).toContain('(max-width: 1234px)');
    });
  });

  describe('Spacing and sizing', () => {
    it('should have all edgeSize values', () => {
      const requiredSizes = [
        'none',
        'hair',
        'xxsmall',
        'xsmall',
        'small',
        'medium',
        'large',
        'xlarge',
      ];
      requiredSizes.forEach((size) => {
        expect(theme.global.edgeSize[size]).toBeDefined();
      });
    });

    it('should have borderSize values defined', () => {
      // Check that borderSize object exists and has at least some values
      expect(theme.global.borderSize).toBeDefined();
      expect(typeof theme.global.borderSize).toBe('object');
      // At least one size should be defined
      expect(Object.keys(theme.global.borderSize).length).toBeGreaterThan(0);
    });
  });
});
