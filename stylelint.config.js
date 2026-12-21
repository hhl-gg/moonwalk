/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss'],
  rules: {
    'custom-property-pattern': '^ds-[a-z0-9]+(-[a-z0-9]+)*$',
    // BEM with a required prefix: ds-block__element--modifier
    'selector-class-pattern': [
      '^ds-[a-z0-9]+(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$',
      { resolveNestedSelectors: true },
    ],
    'selector-max-id': 0,
  },
  overrides: [
    {
      // Components use semantic tokens only
      files: ['src/components/**/*.scss'],
      rules: {
        'color-no-hex': true,
        'color-named': 'never',
        'declaration-property-value-disallowed-list': {
          '/.*/': ['/--ds-palette-/'],
        },
      },
    },
    {
      files: ['.storybook/*.css'],
      rules: { 'selector-class-pattern': '^docs-[a-z0-9-]+$' },
    },
  ],
};
