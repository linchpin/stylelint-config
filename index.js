import { fileURLToPath } from 'node:url';

/**
 * At-rules Tailwind 4 adds. Listed by name so a mistyped at-rule is still reported.
 */
const TAILWIND_AT_RULES = [
	'apply',
	'config',
	'custom-variant',
	'plugin',
	'reference',
	'source',
	'theme',
	'utility',
	'variant',
];

/** @type {import('stylelint').Config} */
export default {
	/*
	 * `scss`, not the wp-scripts default `scss-stylistic`: the stylistic rules
	 * contradict Prettier, and the two undo each other's fixes. Prettier owns
	 * formatting; stylelint keeps the rules that catch real problems.
	 *
	 * Resolved from here, so npm can nest the WordPress config under this package.
	 */
	extends: [ fileURLToPath( import.meta.resolve( '@wordpress/stylelint-config/scss' ) ) ],

	rules: {
		// Formatting, which Prettier owns.
		'at-rule-empty-line-before': null,
		'comment-empty-line-before': null,
		'rule-empty-line-before': null,
		'scss/operator-no-newline-after': null,

		// A bare `//` inside a `//` comment block is a paragraph break.
		'scss/comment-no-empty': null,

		// WordPress class names (wp-block-*__element, is-style-*) do not fit the pattern.
		'selector-class-pattern': null,

		// Reports source order whether or not two selectors can match one element, so
		// nested SCSS trips it constantly. A project that passes it can turn it back on.
		'no-descending-specificity': null,

		'scss/at-rule-no-unknown': [ true, { ignoreAtRules: TAILWIND_AT_RULES } ],

		// `all` animates every property that changes, including layout ones and any
		// added later by someone who never saw the transition.
		'declaration-property-value-disallowed-list': [
			{ '/^(-webkit-)?transition(-property)?$/': [ '/(^|[\\s,])all($|[\\s,])/' ] },
			{
				message: ( property ) =>
					`Name the properties to animate instead of using "all" in "${ property }"`,
			},
		],
	},
};
