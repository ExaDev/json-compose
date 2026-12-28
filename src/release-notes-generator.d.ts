// The package ships no types; this is the part of its plugin interface that the release notes test calls.
declare module '@semantic-release/release-notes-generator' {
  export function generateNotes(pluginConfig: unknown, context: unknown): Promise<string>;
}
