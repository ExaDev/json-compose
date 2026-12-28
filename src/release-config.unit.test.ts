import { generateNotes } from '@semantic-release/release-notes-generator';
import { describe, expect, it } from 'vitest';

import config, { commitTypes } from '../release.config.ts';

const SHA_LENGTH = 40;
const generator = '@semantic-release/release-notes-generator';
const entry = config.plugins?.find((plugin) => Array.isArray(plugin) && plugin[0] === generator);

async function notesFor(type: string): Promise<string> {
  if (!Array.isArray(entry)) throw new Error(`${generator} is not configured`);

  return generateNotes(entry[1], {
    cwd: process.cwd(),
    commits: [{ hash: 'a'.repeat(SHA_LENGTH), message: `${type}: change made by a ${type} commit` }],
    lastRelease: { gitTag: 'v1.0.0' },
    nextRelease: { gitTag: 'v1.0.1', version: '1.0.1' },
    options: { repositoryUrl: 'https://github.com/ExaDev/json-compose' },
  });
}

describe('release notes', () => {
  // Every type cuts a release, so a release holding only that type must still say what changed.
  it.each(commitTypes.map((t) => t.type))('list a %s commit', async (type) => {
    await expect(notesFor(type)).resolves.toContain(`change made by a ${type} commit`);
  });
});
