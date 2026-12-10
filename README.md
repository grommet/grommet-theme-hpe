# grommet-theme-hpe

Hewlett Packard Enterprise design system theme.

[![Netlify Status](https://api.netlify.com/api/v1/badges/088ecfcc-bf46-4367-920f-39d7b7945c49/deploy-status)](https://app.netlify.com/projects/grommet-theme-hpe-storybook/deploys) [Storybook](https://grommet-theme-hpe-storybook.netlify.app/)

## Installation

```
  $ yarn add grommet-theme-hpe
```

_NOTE: To install `grommet-theme-hpe` from a branch, use the `yarn` package
manager, since `npm install` fails to install from a branch name. `npm install`
will produce the error:_

```
$ npm install
npm ERR! code ENOPACKAGEJSON
...
```

## Usage

```
import { Grommet } from 'grommet';
import { hpe } from 'grommet-theme-hpe';

<Grommet theme={hpe} />
```

## v9 alpha

The v9 alpha is a work in progress and is not intended for production. Once
alpha publishing has been enabled, install and pin the current prerelease with:

```
npm install --save-exact grommet-theme-hpe@alpha
```

Run the command again when you want to update the pinned version and lockfile.
The stable `latest` tag remains separate. Alpha versions and workflow run
numbers can have gaps and may not reflect commit order; see the release
artifacts for the source commit associated with a version. Maintainers can
find setup and recovery instructions in the [alpha publishing runbook](docs/ALPHA_PUBLISHING.md).

## Storybook

Use Storybook to visually validate updates to the generated theme object and component styling.

The color swatches pair strong status backgrounds and their interaction states
with `icon-onStrong`.

Under **Theme / Inputs**, the Checkbox and Toggle stories each show separate
matrices for standalone controls and controls wrapped in a FormField.

```
yarn storybook
```

Build a static Storybook site:

```
npm run build-storybook
```

Storybook is development-only and is excluded from the published npm package.

## stable

The `stable` branch includes all changes that have been merged to `master`. This branch can be used to experiment with changes that will be included in the next release. From your package.json point to stable.

```
"grommet-theme-hpe": "https://github.com/grommet/grommet-theme-hpe/tarball/stable",
```

## NEXT-stable

The `NEXT-stable` branch is used to prepare and stage changes for the next major theme release. The contents of `NEXT` branch are available on `NEXT-stable`. From your package.json point to NEXT-stable.

_NOTE: This branch should never be used in production as it contains work in progress and is a feature branch meant for experimentation._

```
"grommet-theme-hpe": "https://github.com/grommet/grommet-theme-hpe/tarball/NEXT-stable",
```

## AUDIT-stable

The `AUDIT-stable` branch is used to increase UI consistency and velocity across HPE applications by ensuring implementations use theme design tokens and avoid use of custom style overrides. Clean implmentations allow for evolving HPE brand styles and best practices to be seamlessly incorporated into HPE applications.

This branch serves as tool to help audit implementations by applying visual highlights to UI components whose implementations may prevent theme styles from being applied cleanly. An accompanying legend provides each highlight paired with an issue description and suggested remedy.

The contents of `AUDIT` branch are available on `AUDIT-stable`. From your package.json point to AUDIT-stable.

_NOTE: This branch should never be used in production as it is a branch meant for use as a tool to help teams maintain best practices for consuming `grommet-theme-hpe`._

```
"grommet-theme-hpe": "https://github.com/grommet/grommet-theme-hpe/tarball/AUDIT-stable",
```
