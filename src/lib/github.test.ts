import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseLastPage } from './github.ts';

test('reads the number of the last page from a GitHub link header', () => {
    const header =
        '<https://api.github.com/repositories/1/commits?per_page=1&page=2>; rel="next", ' +
        '<https://api.github.com/repositories/1/commits?per_page=1&page=244>; rel="last"';

    assert.equal(parseLastPage(header), 244);
});

test('returns nothing when there is no link header', () => {
    assert.equal(parseLastPage(null), undefined);
});
