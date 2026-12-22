# Linchpin Stylelint Config

`@linchpinagency/stylelint-config` is the [stylelint](https://stylelint.io) config Linchpin projects share. It extends [`@wordpress/stylelint-config/scss`](https://github.com/WordPress/gutenberg/tree/trunk/packages/stylelint-config) and adds a few rules of our own.

## Requirements

- stylelint 18, which `@wordpress/scripts` 38 and later include
- Node.js 22.22.2, 24.15 or 26, or later on each line

## Installation

```sh
npm install --save-dev @linchpinagency/stylelint-config
```

With `@wordpress/scripts` installed, that is all you need. Without it, add the peer dependencies too:

```sh
npm install --save-dev stylelint stylelint-scss
```

## Usage

Create `.stylelintrc.json` in the project root:

```json
{
	"extends": "@linchpinagency/stylelint-config",
	"ignoreFiles": [ "**/build/**", "**/node_modules/**", "**/vendor/**" ]
}
```

Then lint with `npx wp-scripts lint-style`.

This config sets no `ignoreFiles`, because every project compiles to different folders. List yours.

## What it changes

| Rule | Setting | Why |
| --- | --- | --- |
| `at-rule-empty-line-before`, `comment-empty-line-before`, `rule-empty-line-before`, `scss/operator-no-newline-after` | off | Formatting belongs to Prettier |
| `scss/comment-no-empty` | off | A bare `//` is a paragraph break in a comment block |
| `selector-class-pattern` | off | WordPress class names such as `wp-block-button__link` do not fit it |
| `no-descending-specificity` | off | Nested SCSS trips it constantly, mostly on selectors that never compete |
| `scss/at-rule-no-unknown` | on, allowing Tailwind 4 | Accepts `@theme`, `@utility` and the rest, and still reports typos |
| `declaration-property-value-disallowed-list` | no `all` in `transition` | `all` animates layout properties, and any property added later |

It extends the `scss` preset, not the `scss-stylistic` one `@wordpress/scripts` uses by default. The stylistic rules disagree with Prettier.

A project's own `rules` replace these one rule at a time. To add to `declaration-property-value-disallowed-list`, repeat the `transition` entry, because stylelint does not merge options.

## Releases

[release-please](https://github.com/googleapis/release-please) sets the version from the commit messages on `main`. Merging its release PR publishes to npm.

A new rule can fail a project that passed before, so release it as a breaking change (`feat(NO-TASK)!: …`).

## License

[MIT](LICENSE)
