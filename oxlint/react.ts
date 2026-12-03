import { defineConfig } from 'oxlint';

// Enables the `react` and `jsx-a11y` plugins with custom rules.
// Severities come from the categories declared in `all` when you compose them via `extends`.
// oxlint-disable-next-line import/no-default-export - standard oxlint pattern
export default defineConfig({
  plugins: ['react', 'jsx-a11y'],
  rules: {
    'react/jsx-boolean-value': ['deny', 'always'],
    'react/jsx-no-useless-fragment': 'off',
    // Reports the same missing effect dependencies as `react-hooks/exhaustive-deps`, which keeps
    // watching them, so a deliberate exception would cost two suppressions of one finding.
    // Its extraneous-dependency check goes unwatched, as it mostly flags a value an effect lists on
    // purpose to re-run on its change.
    'react/exhaustive-effect-dependencies': 'off',
    // Allow tsx files.
    'react/jsx-filename-extension': ['off', { allow: 'as-needed', extensions: ['jsx', 'tsx'] }],
    // `dangerouslySetInnerHTML` is already clear per se.
    'react/no-danger': 'off',
    // Forbids setting className and style, but TypeScript as our back.
    'react/forbid-component-props': 'off',
    // Cannot classify a component wrapped in `memo()` or `forwardRef()`, and asks for whichever
    // form it is not: every option value just changes the complaint.
    'react/function-component-definition': 'off',
    // I prefer not to encourage useless splitting.
    'react/jsx-max-depth': 'off',
    'react/jsx-props-no-spreading': 'off',
    // Handled by TypeScript and I always use TypeScript.
    'react/react-in-jsx-scope': 'off',
    // Flags the suppression of any other React rule, so every deliberate one costs a second
    // warning that can only be silenced by suppressing this rule too.
    'react/rule-suppression': 'off'
  }
});
