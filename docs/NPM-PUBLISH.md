# npm publication

The public distribution name is `@xlennart/dsh-side-chat`. The GitHub repository and existing Cordis runtime identifiers remain unchanged. The unrelated npm package `dsh-side-chat` must never receive this project's releases.

The first publication is performed by an authenticated npm account with access to the `@xlennart` scope. For future token-free publication, add a trusted publisher in the npm package settings:

- GitHub organization/user: `xlennart`
- Repository: `dsh-side-chat`
- Workflow filename: `npm-publish.yml`
- Allow direct publishing (`npm publish`).

After merging and tagging a release, manually dispatch **Publish npm** with that existing tag. The workflow checks exact tag/package version and checkout identity, enforces public scoped identity and forward-only stable versions, rebuilds and runs the tests, then publishes with provenance using GitHub OIDC. It does not run automatically until dispatched; do not claim trusted publishing is configured merely because this workflow exists.

Stable plugin versions publish to `latest`; plugin prereleases publish to `next`. The DSH compatibility target being a prerelease does not change the plugin version's own release classification. Node 24/npm 11.5.1+ are required by the trusted-publisher channel.
