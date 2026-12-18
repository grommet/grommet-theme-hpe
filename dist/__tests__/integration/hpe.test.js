"use strict";

var _react = _interopRequireDefault(require("react"));
var _server = require("react-dom/server.node");
var _grommet = require("grommet");
var _styledComponents = require("styled-components");
var _grommet2 = require("hpe-design-tokens/grommet");
var _hpe = require("../../themes/hpe");
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); } // SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
/* eslint-env browser */
describe('Structural and Contract Tests', function () {
  var tokens = {
    primitives: _grommet2.primitives,
    light: _grommet2.light,
    dark: _grommet2.dark,
    small: _grommet2.small,
    large: _grommet2.dimension,
    global: _grommet2.global,
    components: _grommet2.components
  };
  var theme;
  beforeAll(function () {
    theme = (0, _hpe.buildTheme)(tokens, {
      'v6-backwards-compatibility': false
    });
  });
  describe('Page spacing', function () {
    it('separates outer Page and PageContent spacing from PageHeader spacing', function () {
      expect(theme.page.container).toEqual({
        pad: {
          top: 'large',
          bottom: '3xlarge'
        },
        gap: 'xlarge'
      });
      ['wide', 'narrow', 'full'].forEach(function (width) {
        ['xsmall', 'small', 'medium', 'large', 'xlarge'].forEach(function (breakpoint) {
          expect(theme.page[width][breakpoint].gap).toBe('xlarge');
        });
      });
      expect(theme.pageHeader.pad).toEqual({
        top: 'none',
        bottom: 'none'
      });
      expect(theme.pageHeader.size.small.pad).toEqual({
        top: 'none',
        bottom: 'none'
      });
      expect(theme.pageHeader.size.large.pad).toEqual({
        top: 'none',
        bottom: 'none'
      });
    });
  });
  describe('Pagination step select', function () {
    it.each([{
      mode: 'light',
      horizontal: '12px',
      vertical: '5px'
    }, {
      mode: 'dark',
      horizontal: '12px',
      vertical: '5px'
    }, {
      mode: 'light',
      horizontal: '17px',
      vertical: '7px',
      customPadding: true
    }])('restores the value spacing without changing other borders ($mode, custom: $customPadding)', function (_ref) {
      var mode = _ref.mode,
        horizontal = _ref.horizontal,
        vertical = _ref.vertical,
        customPadding = _ref.customPadding;
      var sheet = new _styledComponents.ServerStyleSheet();
      try {
        var currentTheme = customPadding ? _extends({}, theme, {
          global: _extends({}, theme.global, {
            input: _extends({}, theme.global.input, {
              pad: {
                horizontal: horizontal,
                vertical: vertical
              }
            })
          })
        }) : theme;
        var html = (0, _server.renderToString)(sheet.collectStyles(/*#__PURE__*/_react["default"].createElement(_grommet.Grommet, {
          theme: currentTheme,
          themeMode: mode
        }, /*#__PURE__*/_react["default"].createElement(_grommet.Pagination, {
          numberItems: 100,
          step: 25,
          stepOptions: true
        }), /*#__PURE__*/_react["default"].createElement(_grommet.Select, {
          "aria-label": "Other select",
          options: [25],
          value: 25,
          valueLabel: /*#__PURE__*/_react["default"].createElement(_grommet.Box, {
            border: true
          }, "25")
        }))));
        var document = new DOMParser().parseFromString(html, 'text/html');
        var css = sheet.getStyleTags();
        var select = document.querySelector('button[aria-label^="Items per page"]');
        var value = select.querySelector('div > div > div');
        var otherValue = document.querySelector('button[aria-label^="Other select"] div > div > div');
        var valueRules = Array.from(css.matchAll(/([^{}]+)\{([^{}]*)\}/g), function (_ref2) {
          var selector = _ref2[1],
            declarations = _ref2[2];
          return {
            selector: selector.split('*/').pop().trim(),
            declarations: declarations
          };
        }).filter(function (_ref3) {
          var selector = _ref3.selector,
            declarations = _ref3.declarations;
          return selector.includes('button[aria-haspopup=') && declarations.includes('border:0;');
        });
        var ruleFor = function ruleFor(element) {
          return valueRules.find(function (_ref4) {
            var selector = _ref4.selector;
            return element.matches(selector);
          });
        };
        var ownStyles = function ownStyles(element) {
          return Array.from(element.classList).flatMap(function (className) {
            return css.match(new RegExp("\\." + className + "\\{[^}]*\\}", 'g')) || [];
          }).join(' ');
        };
        expect(value.textContent).toBe('25');
        expect(ownStyles(value)).toMatch(/border:solid 1px/);
        expect(ownStyles(select)).toMatch(/border:(?:solid 1px|1px solid)/);
        var valueRule = ruleFor(value);
        expect(valueRule).toBeDefined();
        expect(valueRule.declarations).toContain("padding-left:" + horizontal + ";");
        expect(valueRule.declarations).toContain("padding-right:" + horizontal + ";");
        expect(valueRule.declarations).toContain("padding-top:" + vertical + ";");
        expect(valueRule.declarations).toContain("padding-bottom:" + vertical + ";");
        expect(ruleFor(select)).toBeUndefined();
        expect(ruleFor(otherValue)).toBeUndefined();
        expect(ownStyles(otherValue)).toMatch(/border:solid 1px/);
      } finally {
        sheet.seal();
      }
    });
  });
  describe('Standalone control spacing', function () {
    var render = function render(content) {
      var sheet = new _styledComponents.ServerStyleSheet();
      try {
        var html = (0, _server.renderToString)(sheet.collectStyles(/*#__PURE__*/_react["default"].createElement(_grommet.Grommet, {
          theme: theme
        }, content)));
        return {
          document: new DOMParser().parseFromString(html, 'text/html'),
          css: sheet.getStyleTags()
        };
      } finally {
        sheet.seal();
      }
    };
    var stylesFor = function stylesFor(element, css) {
      return Array.from(element.classList).flatMap(function (className) {
        return css.match(new RegExp("\\." + className + "[^{}]*\\{[^}]*\\}", 'g')) || [];
      }).join(' ');
    };
    var groupItemPadding = "padding:" + _grommet2.components.hpe.formField["default"].medium.input.group.item.paddingY + " " + _grommet2.components.hpe.formField["default"].medium.input.group.item.paddingX;
    var hasItemRule = function hasItemRule(label, css) {
      var rules = Array.from(css.matchAll(/:where\(([^)]+)\)\{(padding:[^;}]+);?\}/g));
      return rules.some(function (_ref5) {
        var selector = _ref5[1],
          padding = _ref5[2];
        return label.matches(selector) && padding === groupItemPadding;
      });
    };
    var expectItemRule = function expectItemRule(label, css) {
      return expect(hasItemRule(label, css)).toBe(true);
    };
    it.each([['CheckBox', /*#__PURE__*/_react["default"].createElement(_grommet.CheckBox, {
      label: "Option"
    })], ['RadioButton', /*#__PURE__*/_react["default"].createElement(_grommet.RadioButton, {
      label: "Option"
    })]])('%s does not apply group-item padding when standalone', function (_, control) {
      var _render = render(control),
        document = _render.document,
        css = _render.css;
      var label = document.querySelector('label');
      expect(stylesFor(label, css)).not.toContain(groupItemPadding);
    });
    it.each([false, true])('keeps a standalone checkbox or toggle unpadded (toggle: %s)', function (toggle) {
      var _render2 = render(/*#__PURE__*/_react["default"].createElement(_grommet.CheckBox, {
          label: "Option",
          toggle: toggle
        })),
        document = _render2.document,
        css = _render2.css;
      expect(stylesFor(document.querySelector('label'), css)).not.toMatch(/padding(?:-[a-z]+)?:/);
    });
    it('does not apply group-item padding to a CheckBox inside FormField', function () {
      var _render3 = render(/*#__PURE__*/_react["default"].createElement(_grommet.FormField, null, /*#__PURE__*/_react["default"].createElement(_grommet.CheckBox, {
          label: "Option"
        }))),
        document = _render3.document,
        css = _render3.css;
      var label = document.querySelector('label');
      expect(stylesFor(label, css)).not.toContain(groupItemPadding);
    });
    it.each([false, true])('provides a low-specificity fallback for FormField checkbox (toggle: %s)', function (toggle) {
      var _render4 = render(/*#__PURE__*/_react["default"].createElement(_grommet.FormField, null, /*#__PURE__*/_react["default"].createElement(_grommet.CheckBox, {
          label: "Option",
          focusIndicator: true,
          toggle: toggle
        }))),
        document = _render4.document,
        css = _render4.css;
      var label = document.querySelector('label');
      expectItemRule(label, css);
      expect(stylesFor(label, css)).not.toMatch(/padding(?:-[a-z]+)?:/);
    });
    it('provides a fallback for a generated FormField checkbox', function () {
      var _render5 = render(/*#__PURE__*/_react["default"].createElement(_grommet.Form, null, /*#__PURE__*/_react["default"].createElement(_grommet.FormField, {
          name: "option",
          component: _grommet.CheckBox
        }))),
        document = _render5.document,
        css = _render5.css;
      expectItemRule(document.querySelector('input[type="checkbox"]').closest('label'), css);
    });
    it('lets explicit FormField checkbox padding override the fallback', function () {
      var _render6 = render(/*#__PURE__*/_react["default"].createElement(_grommet.FormField, null, /*#__PURE__*/_react["default"].createElement(_grommet.CheckBox, {
          label: "Option",
          focusIndicator: true,
          pad: "small"
        }))),
        document = _render6.document,
        css = _render6.css;
      var label = document.querySelector('label');
      expectItemRule(label, css);
      expect(stylesFor(label, css)).toContain('padding:16px');
    });
    it.each([false, true])('allows explicit checkbox group option padding (in FormField: %s)', function (inFormField) {
      var group = /*#__PURE__*/_react["default"].createElement(_grommet.CheckBoxGroup, {
        options: [{
          label: 'Default',
          value: 'default'
        }, {
          label: 'Padded',
          value: 'padded',
          pad: 'small'
        }]
      });
      var _render7 = render(inFormField ? /*#__PURE__*/_react["default"].createElement(_grommet.FormField, null, group) : group),
        document = _render7.document,
        css = _render7.css;
      var _document$querySelect = document.querySelectorAll('[role="group"] > label'),
        defaultLabel = _document$querySelect[0],
        paddedLabel = _document$querySelect[1];
      expectItemRule(defaultLabel, css);
      expectItemRule(paddedLabel, css);
      expect(stylesFor(defaultLabel, css)).not.toMatch(/padding(?:-[a-z]+)?:/);
      expect(stylesFor(paddedLabel, css)).toContain('padding:16px');
    });
    it('retains group-item padding for a standalone CheckBoxGroup', function () {
      var _render8 = render(/*#__PURE__*/_react["default"].createElement(_grommet.CheckBoxGroup, {
          options: ['Option']
        })),
        document = _render8.document,
        css = _render8.css;
      var group = document.querySelector('[role="group"]');
      expect(stylesFor(group, css)).toContain(groupItemPadding);
    });
    it.each([false, true])('pads only RadioButtonGroup items inside a FormField (disabled: %s)', function (disabled) {
      var _render9 = render(/*#__PURE__*/_react["default"].createElement(_react["default"].Fragment, null, /*#__PURE__*/_react["default"].createElement(_grommet.RadioButtonGroup, {
          options: ['Standalone']
        }), /*#__PURE__*/_react["default"].createElement(_grommet.FormField, {
          disabled: disabled
        }, /*#__PURE__*/_react["default"].createElement(_grommet.RadioButtonGroup, {
          options: ['First', 'Second'],
          disabled: disabled
        })))),
        document = _render9.document,
        css = _render9.css;
      var _document$querySelect2 = document.querySelectorAll('[role="radiogroup"]'),
        standalone = _document$querySelect2[0],
        field = _document$querySelect2[1];
      var standaloneLabel = standalone.querySelector('label');
      expect(hasItemRule(standaloneLabel, css)).toBe(false);
      expect(stylesFor(standalone, css)).not.toContain(groupItemPadding);
      field.querySelectorAll('label').forEach(function (label) {
        expectItemRule(label, css);
      });
    });
    it('pads a generated FormField RadioButtonGroup', function () {
      var _render0 = render(/*#__PURE__*/_react["default"].createElement(_grommet.Form, null, /*#__PURE__*/_react["default"].createElement(_grommet.FormField, {
          name: "option",
          component: _grommet.RadioButtonGroup,
          options: ['First', 'Second']
        }))),
        document = _render0.document,
        css = _render0.css;
      var labels = document.querySelectorAll('[role="radiogroup"] > label');
      expect(labels).toHaveLength(2);
      labels.forEach(function (label) {
        return expectItemRule(label, css);
      });
    });
    it('sets a 12px standalone radio group row gap, but none in FormField', function () {
      var _render1 = render(/*#__PURE__*/_react["default"].createElement(_react["default"].Fragment, null, /*#__PURE__*/_react["default"].createElement(_grommet.RadioButtonGroup, {
          options: ['First', 'Second']
        }), /*#__PURE__*/_react["default"].createElement(_grommet.FormField, null, /*#__PURE__*/_react["default"].createElement(_grommet.RadioButtonGroup, {
          options: ['First', 'Second']
        })))),
        document = _render1.document,
        css = _render1.css;
      var _document$querySelect3 = document.querySelectorAll('[role="radiogroup"]'),
        standalone = _document$querySelect3[0],
        fieldGroup = _document$querySelect3[1];
      var field = fieldGroup.closest('[class*="FormField__FormFieldContentBox"]');
      var gap = 'row-gap:var(--hpe-radio-button-group-row-gap, 12px)';
      expect(stylesFor(standalone, css)).toContain(gap);
      expect(stylesFor(fieldGroup, css)).toContain(gap);
      expect(stylesFor(field, css)).toContain('--hpe-radio-button-group-row-gap:0px');
      expect(standalone.closest('[class*="FormField__FormFieldContentBox"]')).toBeNull();
    });
    it.each([false, true])('respects explicit radio group gaps (in FormField: %s)', function (inFormField) {
      var groups = /*#__PURE__*/_react["default"].createElement(_react["default"].Fragment, null, /*#__PURE__*/_react["default"].createElement(_grommet.RadioButtonGroup, {
        options: ['Small'],
        gap: "small"
      }), /*#__PURE__*/_react["default"].createElement(_grommet.RadioButtonGroup, {
        options: ['None'],
        gap: "none"
      }));
      var _render10 = render(inFormField ? /*#__PURE__*/_react["default"].createElement(_react["default"].Fragment, null, /*#__PURE__*/_react["default"].createElement(_grommet.FormField, null, /*#__PURE__*/_react["default"].createElement(_grommet.RadioButtonGroup, {
          options: ['Small'],
          gap: "small"
        })), /*#__PURE__*/_react["default"].createElement(_grommet.FormField, null, /*#__PURE__*/_react["default"].createElement(_grommet.RadioButtonGroup, {
          options: ['None'],
          gap: "none"
        }))) : groups),
        document = _render10.document,
        css = _render10.css;
      var _document$querySelect4 = document.querySelectorAll('[role="radiogroup"]'),
        small = _document$querySelect4[0],
        none = _document$querySelect4[1];
      expect(stylesFor(small, css)).toContain('row-gap:16px');
      expect(stylesFor(none, css)).not.toContain('row-gap:');
    });
    it('does not add a horizontal gap to a row radio group', function () {
      var _render11 = render(/*#__PURE__*/_react["default"].createElement(_grommet.RadioButtonGroup, {
          options: ['First', 'Second'],
          direction: "row",
          wrap: true
        })),
        document = _render11.document,
        css = _render11.css;
      var group = document.querySelector('[role="radiogroup"]');
      expect(stylesFor(group, css)).toContain('row-gap:var(--hpe-radio-button-group-row-gap, 12px)');
      expect(stylesFor(group, css)).not.toContain('column-gap:');
    });
  });
  describe('Control container hover backgrounds', function () {
    var renderControl = function renderControl(Component, formField, disabled, _temp) {
      var _ref6 = _temp === void 0 ? {} : _temp,
        focus = _ref6.focus,
        focusIndicator = _ref6.focusIndicator;
      var sheet = new _styledComponents.ServerStyleSheet();
      var control = /*#__PURE__*/_react["default"].createElement(Component, {
        label: "Option",
        disabled: disabled,
        focus: focus,
        focusIndicator: focusIndicator
      });
      try {
        var html = (0, _server.renderToString)(sheet.collectStyles(/*#__PURE__*/_react["default"].createElement(_grommet.Grommet, {
          theme: theme
        }, formField ? /*#__PURE__*/_react["default"].createElement(_grommet.FormField, {
          disabled: disabled
        }, control) : control)));
        var document = new DOMParser().parseFromString(html, 'text/html');
        return {
          label: document.querySelector('label'),
          css: sheet.getStyleTags()
        };
      } finally {
        sheet.seal();
      }
    };
    var hoverStyles = function hoverStyles(element, css) {
      return Array.from(element.classList).map(function (name) {
        return css.match(new RegExp("\\." + name + ":hover\\{([^}]*)\\}"));
      }).filter(Boolean).map(function (match) {
        return match[1];
      }).join(' ');
    };
    it.each([['CheckBox', _grommet.CheckBox], ['RadioButton', _grommet.RadioButton]])('%s only applies the container hover background inside FormField', function (_, Component) {
      var standalone = renderControl(Component, false, false);
      var field = renderControl(Component, true, false);
      var hoverColor = theme.global.colors[_grommet2.components.hpe.formField["default"].input.group.item.hover.background].light;
      expect(hoverStyles(standalone.label, standalone.css)).not.toContain('background-color');
      expect(hoverStyles(field.label, field.css)).not.toContain('background-color');
      expect(hoverStyles(field.label.parentElement, field.css)).toContain("background-color:" + hoverColor);
    });
    it.each([['CheckBox', _grommet.CheckBox], ['RadioButton', _grommet.RadioButton]])('%s does not apply the FormField hover background when disabled', function (_, Component) {
      var field = renderControl(Component, true, true);
      expect(hoverStyles(field.label.parentElement, field.css)).not.toContain('background-color');
    });
    it('preserves the radio button focus background without a focus indicator', function () {
      var focused = renderControl(_grommet.RadioButton, false, false, {
        focus: true,
        focusIndicator: false
      });
      var color = theme.global.colors[_grommet2.components.hpe.formField["default"].input.group.item.hover.background].light;
      var labelStyles = Array.from(focused.label.classList).map(function (name) {
        return focused.css.match(new RegExp("\\." + name + "\\{([^}]*)\\}"));
      }).filter(Boolean).map(function (match) {
        return match[1];
      }).join(' ');
      expect(labelStyles).toContain("background-color:" + color);
    });
  });
  describe('Group item hover backgrounds', function () {
    var renderGroup = function renderGroup(Component, formField, disabled, mode) {
      var sheet = new _styledComponents.ServerStyleSheet();
      var group = /*#__PURE__*/_react["default"].createElement(Component, {
        options: [{
          label: 'Enabled',
          value: 'enabled'
        }, {
          label: 'Disabled',
          value: 'disabled',
          disabled: true
        }]
      });
      try {
        var html = (0, _server.renderToString)(sheet.collectStyles(/*#__PURE__*/_react["default"].createElement(_grommet.Grommet, {
          theme: theme,
          themeMode: mode
        }, formField ? /*#__PURE__*/_react["default"].createElement(_grommet.FormField, {
          disabled: disabled
        }, group) : group)));
        return {
          document: new DOMParser().parseFromString(html, 'text/html'),
          css: sheet.getStyleTags()
        };
      } finally {
        sheet.seal();
      }
    };
    var itemHoverRule = function itemHoverRule(css, role) {
      return css.match(new RegExp("([^{}]+?\\[role=[\"']?" + role + "[\"']?\\]\\s*>\\s*label:not\\(\\[disabled\\]\\):hover)\\s*\\{([^}]*)\\}"));
    };
    it.each([['CheckBoxGroup', _grommet.CheckBoxGroup, 'group', 'light'], ['CheckBoxGroup', _grommet.CheckBoxGroup, 'group', 'dark'], ['RadioButtonGroup', _grommet.RadioButtonGroup, 'radiogroup', 'light'], ['RadioButtonGroup', _grommet.RadioButtonGroup, 'radiogroup', 'dark']])('%s highlights enabled FormField items', function (_, Component, role, mode) {
      var field = renderGroup(Component, true, false, mode);
      var standalone = renderGroup(Component, false, false, mode);
      var _field$document$query = field.document.querySelectorAll("[role=\"" + role + "\"] > label"),
        enabled = _field$document$query[0],
        disabled = _field$document$query[1];
      var rule = itemHoverRule(field.css, role);
      var token = _grommet2.components.hpe.formField["default"].input.group.item.hover.background;
      expect(rule).not.toBeNull();
      expect(rule[2]).toContain("background-color:" + theme.global.colors[token][mode]);
      enabled.setAttribute('data-hover', '');
      disabled.setAttribute('data-hover', '');
      var selector = rule[1].replace(/^.*\*\//, '').trim().replace(':hover', '[data-hover]');
      expect(enabled.matches(selector)).toBe(true);
      expect(disabled.matches(selector)).toBe(false);
      expect(itemHoverRule(standalone.css, role)).toBeNull();
      var standaloneLabel = standalone.document.querySelector("[role=\"" + role + "\"] > label");
      Array.from(standaloneLabel.classList).forEach(function (name) {
        var hoverRule = standalone.css.match(new RegExp("\\." + name + ":hover\\{([^}]*)\\}"));
        if (hoverRule) expect(hoverRule[1]).not.toContain('background-color');
      });
    });
    it.each([['CheckBoxGroup', _grommet.CheckBoxGroup, 'group'], ['RadioButtonGroup', _grommet.RadioButtonGroup, 'radiogroup']])('%s does not highlight items in a disabled FormField', function (_, Component, role) {
      expect(itemHoverRule(renderGroup(Component, true, true, 'light').css, role)).toBeNull();
    });
  });
  describe('Disabled FormField borders', function () {
    var renderField = function renderField(Component, props, disabled, mode) {
      var sheet = new _styledComponents.ServerStyleSheet();
      try {
        var html = (0, _server.renderToString)(sheet.collectStyles(/*#__PURE__*/_react["default"].createElement(_grommet.Grommet, {
          theme: theme,
          themeMode: mode
        }, /*#__PURE__*/_react["default"].createElement(_grommet.FormField, {
          disabled: disabled
        }, /*#__PURE__*/_react["default"].createElement(Component, _extends({}, props, {
          disabled: disabled
        }))))));
        var document = new DOMParser().parseFromString(html, 'text/html');
        return {
          content: document.querySelector('[class*="FormField__FormFieldContentBox"]'),
          css: sheet.getStyleTags()
        };
      } finally {
        sheet.seal();
      }
    };
    var hasBorderOverride = function hasBorderOverride(_ref7, color) {
      var content = _ref7.content,
        css = _ref7.css;
      return Array.from(content.classList).some(function (name) {
        return css.includes("." + name + "." + name + "{border-color:" + color + ";}");
      });
    };
    var fields = [['CheckBox', _grommet.CheckBox, {
      label: 'Option'
    }, 'item'], ['CheckBoxGroup', _grommet.CheckBoxGroup, {
      options: ['A', 'B']
    }, 'container'], ['RadioButtonGroup', _grommet.RadioButtonGroup, {
      options: ['A', 'B']
    }, 'container'], ['StarRating', _grommet.StarRating, {}, 'container'], ['ThumbsRating', _grommet.ThumbsRating, {}, 'container']];
    it.each(fields)('%s overrides only its disabled FormField border', function (name, Component, props, part) {
      var token = _grommet2.components.hpe.formField["default"].input.group[part].disabled.rest.borderColor;
      ['light', 'dark'].forEach(function (mode) {
        var color = theme.global.colors[token][mode];
        expect(hasBorderOverride(renderField(Component, props, true, mode), color)).toBe(true);
        expect(hasBorderOverride(renderField(Component, props, false, mode), color)).toBe(false);
      });
    });
    it('does not override the disabled border of a TextInput FormField', function () {
      var field = renderField(_grommet.TextInput, {}, true, 'light');
      var color = theme.global.colors['border-disabled'].light;
      var contentStyles = Array.from(field.content.classList).map(function (name) {
        return field.css.match(new RegExp("\\." + name + "\\{([^}]*)\\}"));
      }).filter(Boolean).map(function (match) {
        return match[1];
      }).join(' ');
      expect(contentStyles).toContain(color);
      expect(hasBorderOverride(field, 'rgba(0, 0, 0, 0)')).toBe(false);
    });
  });
  describe('Toggle track', function () {
    var renderToggle = function renderToggle(checked, disabled, mode, inFormField, reverse) {
      var sheet = new _styledComponents.ServerStyleSheet();
      var toggle = /*#__PURE__*/_react["default"].createElement(_grommet.CheckBox, {
        toggle: true,
        label: "Option",
        checked: checked,
        disabled: disabled,
        reverse: reverse,
        onChange: function onChange() {}
      });
      try {
        var html = (0, _server.renderToString)(sheet.collectStyles(/*#__PURE__*/_react["default"].createElement(_grommet.Grommet, {
          theme: theme,
          themeMode: mode
        }, inFormField ? /*#__PURE__*/_react["default"].createElement(_grommet.FormField, null, toggle) : toggle)));
        return {
          document: new DOMParser().parseFromString(html, 'text/html'),
          css: sheet.getStyleTags()
        };
      } finally {
        sheet.seal();
      }
    };
    var trackHoverRule = function trackHoverRule(_ref8) {
      var document = _ref8.document,
        css = _ref8.css;
      var label = document.querySelector('label');
      var track = document.querySelector('input[type="checkbox"] + span');
      label.setAttribute('data-hover', '');
      return Array.from(css.matchAll(/([^{}]+label:hover input:not\(\[disabled\]\)\s*\+\s*[^{}]+)\{([^{}]*)\}/g)).find(function (_ref9) {
        var selector = _ref9[1];
        return track.matches(selector.replace(/^.*\*\//, '').trim().replace(':hover', '[data-hover]'));
      });
    };
    it('sets the track height independently of the shared checkbox size', function () {
      var track = _grommet2.components.hpe["switch"]["default"].medium.control.track;
      var customTheme = _extends({}, theme, {
        checkBox: _extends({}, theme.checkBox, {
          size: '40px'
        })
      });
      expect(theme.checkBox.toggle.extend({
        theme: customTheme
      })).toContain("height: " + track.height + ";");
    });
    it.each([false, true])('uses the switch token when checked is %s', function (checked) {
      var _extends2;
      var track = _grommet2.components.hpe["switch"]["default"].control.track;
      var color = (checked ? track.selected.hover : track.hover).borderColor;
      var hoverTheme = _extends({}, theme, {
        global: _extends({}, theme.global, {
          colors: _extends({}, theme.global.colors, (_extends2 = {}, _extends2[color] = '#123456', _extends2))
        })
      });
      expect(theme.checkBox.toggle.extend({
        checked: checked,
        theme: hoverTheme
      })).toMatch(/label:hover[^{}]+\{\s*border-color: #123456;/);
    });
    it('does not style the track on hover when disabled', function () {
      expect(theme.checkBox.toggle.extend({
        disabled: true,
        theme: theme
      })).not.toContain('label:hover');
    });
    it.each([[false, 'light', false, false], [true, 'light', false, true], [false, 'dark', true, true], [true, 'dark', true, false]])('applies track hover background to the hovered label (checked: %s, mode: %s, FormField: %s, reverse: %s)', function (checked, mode, inFormField, reverse) {
      var rule = trackHoverRule(renderToggle(checked, false, mode, inFormField, reverse));
      var track = _grommet2.components.hpe["switch"]["default"].control.track;
      var token = (checked ? track.selected.hover : track.hover).background;
      expect(rule).toBeDefined();
      expect(rule[2]).toContain("background:" + theme.global.colors[token][mode]);
    });
    it.each([false, true])('does not apply track hover background when disabled (checked: %s)', function (checked) {
      expect(trackHoverRule(renderToggle(checked, true, 'light', false, false))).toBeUndefined();
    });
  });
  describe('Critical property paths', function () {
    it('should have global.colors object', function () {
      expect(theme.global).toBeDefined();
      expect(theme.global.colors).toBeDefined();
      expect(typeof theme.global.colors).toBe('object');
    });
    it('should have global.focus definition', function () {
      expect(theme.global.focus).toBeDefined();
      expect(typeof theme.global.focus).toBe('object');
    });
    it('should have global.edgeSize definition', function () {
      expect(theme.global.edgeSize).toBeDefined();
      expect(typeof theme.global.edgeSize).toBe('object');
    });
    it('should have global.font definition', function () {
      expect(theme.global.font).toBeDefined();
      expect(typeof theme.global.font).toBe('object');
    });
    it('should have global.breakpoints definition', function () {
      expect(theme.global.breakpoints).toBeDefined();
      expect(typeof theme.global.breakpoints).toBe('object');
    });
    it('should have button.primary definition', function () {
      expect(theme.button).toBeDefined();
      expect(theme.button.primary).toBeDefined();
      expect(typeof theme.button.primary).toBe('object');
    });
    it('should have text and heading definitions', function () {
      expect(theme.text).toBeDefined();
      expect(theme.heading).toBeDefined();
      expect(typeof theme.text).toBe('object');
      expect(typeof theme.heading).toBe('object');
    });
    it('should have form field definitions', function () {
      expect(theme.formField).toBeDefined();
      expect(typeof theme.formField).toBe('object');
    });
    it('should have dateTimeInput definitions', function () {
      expect(theme.dateTimeInput).toBeDefined();
      expect(theme.dateTimeInput.container.round).toBeDefined();
      expect(theme.dateTimeInput.button.margin).toBeDefined();
      expect(theme.dateTimeInput.active.background).toBeDefined();
      expect(theme.dateTimeInput.active.indicator.color).toBeDefined();
      expect(theme.dateTimeInput.drop.border.size).toBeDefined();
      expect(theme.dateTimeInput.separator.pad).toBeDefined();
      expect(theme.dateTimeInput.icon.calendar).toBeDefined();
    });
    it('should have timeInput definitions', function () {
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
  describe('Color definitions', function () {
    it('should have text-strong color defined', function () {
      expect(theme.global.colors['text-strong']).toBeDefined();
    });
    it('should have focus color defined', function () {
      expect(theme.global.colors.focus).toBeDefined();
    });
    it('should have all required color keys', function () {
      var requiredColors = ['text', 'text-strong', 'focus', 'background', 'control'];
      requiredColors.forEach(function (color) {
        expect(theme.global.colors[color]).toBeDefined();
      });
    });
  });
  describe('Breakpoint definitions', function () {
    it('should have all required breakpoints', function () {
      var requiredBreakpoints = ['xsmall', 'small', 'medium', 'large', 'xlarge'];
      requiredBreakpoints.forEach(function (bp) {
        expect(theme.global.breakpoints[bp]).toBeDefined();
        expect(typeof theme.global.breakpoints[bp]).toBe('object');
      });
    });
    it('should have breakpoint properties', function () {
      var breakpoints = ['xsmall', 'small', 'medium', 'large', 'xlarge'];
      breakpoints.forEach(function (bp) {
        expect(theme.global.breakpoints[bp]).toBeDefined();
        // value is optional (xlarge omits it), but must be a number when present
        var value = theme.global.breakpoints[bp].value;
        if (value !== undefined) {
          expect(typeof value).toBe('number');
        }
      });
    });
    it('should use caller-provided global breakpoint for responsive heading styles', function () {
      var customTokens = _extends({}, tokens, {
        global: _extends({}, tokens.global, {
          hpe: _extends({}, tokens.global.hpe, {
            breakpoint: _extends({}, tokens.global.hpe.breakpoint, {
              small: '1234px'
            })
          })
        })
      });
      var customTheme = (0, _hpe.buildTheme)(customTokens, {
        'v6-backwards-compatibility': false
      });
      var responsiveStyle = customTheme.heading.extend({
        level: 1,
        responsive: true
      });
      expect(responsiveStyle).toContain('(max-width: 1234px)');
    });
  });
  describe('Spacing and sizing', function () {
    it('should have all edgeSize values', function () {
      var requiredSizes = ['none', 'hair', 'xxsmall', 'xsmall', 'small', 'medium', 'large', 'xlarge'];
      requiredSizes.forEach(function (size) {
        expect(theme.global.edgeSize[size]).toBeDefined();
      });
    });
    it('should have borderSize values defined', function () {
      // Check that borderSize object exists and has at least some values
      expect(theme.global.borderSize).toBeDefined();
      expect(typeof theme.global.borderSize).toBe('object');
      // At least one size should be defined
      expect(Object.keys(theme.global.borderSize).length).toBeGreaterThan(0);
    });
  });
});