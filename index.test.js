import assert from 'node:assert/strict';
import { test } from 'node:test';
import stylelint from 'stylelint';
import config from './index.js';

/**
 * Lint a snippet and return the rules it broke.
 *
 * @param {string} code Source to lint.
 * @return {Promise<string[]>} Rule names, in the order reported.
 */
async function lint( code ) {
	const { results } = await stylelint.lint( {
		code,
		codeFilename: 'example.scss',
		config,
	} );
	assert.deepEqual( results[ 0 ].invalidOptionWarnings, [] );
	return results[ 0 ].warnings.map( ( { rule } ) => rule );
}

const TRANSITION_RULE = 'declaration-property-value-disallowed-list';

for ( const declaration of [
	'transition: all 0.2s ease',
	'transition: 0.2s all',
	'transition: opacity 0.2s, all 0.3s',
	'transition: all $duration $easing',
	'transition-property: all',
] ) {
	test( `rejects ${ declaration }`, async () => {
		assert.deepEqual( await lint( `a {\n\t${ declaration };\n}\n` ), [ TRANSITION_RULE ] );
	} );
}

for ( const declaration of [
	'transition: opacity 0.2s ease',
	'transition: var(--all-links)',
	'transition: none',
	'transition: 0.3s',
	'all: unset',
] ) {
	test( `accepts ${ declaration }`, async () => {
		assert.deepEqual( await lint( `a {\n\t${ declaration };\n}\n` ), [] );
	} );
}

test( 'leaves formatting to Prettier', async () => {
	const code = [
		'// First paragraph.',
		'//',
		'// Second paragraph.',
		'a {',
		'    color: #fff;',
		'  &:hover { color: #000; }',
		'  @media (width > 600px) { color: #111; }',
		'}',
		'b { width: calc(100% -',
		'  10px); }',
		'',
	].join( '\n' );
	assert.deepEqual( await lint( code ), [] );
} );

test( 'accepts WordPress class names and descending specificity', async () => {
	assert.deepEqual(
		await lint(
			'.wp-block-button__link:hover {\n\tcolor: #fff;\n}\n\n.wp-block-button__link {\n\tcolor: #000;\n}\n'
		),
		[]
	);
} );

test( 'accepts Tailwind 4 at-rules but still reports a typo', async () => {
	assert.deepEqual( await lint( '@theme {\n\t--color-brand: #fff;\n}\n' ), [] );
	assert.deepEqual( await lint( '@thme {\n\t--color-brand: #fff;\n}\n' ), [
		'scss/at-rule-no-unknown',
	] );
} );

test( 'keeps the WordPress rules', async () => {
	assert.deepEqual( await lint( 'a {\n\tcolor: red;\n\tfont-weight: bold;\n}\n' ), [
		'color-named',
		'font-weight-notation',
	] );
} );
