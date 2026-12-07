# Maintaining Lineup Planner

- Preserve the public event/band lists, Facebook login, voting, groups, and original interface.
- Shared Firebase project: `firebase-mismith`; database namespace `/lineup-planner`; Auth tenant `lineup-planner-pz27u`.
- Use Node from `.nvmrc`; `npm run build` assembles the preserved CSS and current JavaScript without installing the obsolete Gulp toolchain.
- Deploy only Hosting: `npx -y firebase-tools@15.38.1 deploy --project firebase-mismith --only hosting`.
- AngularFire Helper 2.0.2 is vendored from cdf65bbfcaf15b27df87ce5ba45bec03db65c923, with SDK reference/auth adaptations. AngularFire is 2.3.0 and Firebase is 8.10.1.
- Shared rules retain public reads and Facebook/admin writes scoped to this app’s tenant. Legacy provider/admin fields map to modern token claims. Never deploy root-wide rules into the shared project.
- Original account UIDs and profile structure are preserved. Real Facebook login, existing groups, and reversible voting must pass before replacing the original site.
- Keep secrets, data exports and private backups out of Git.

## Retirement completed

- Owner Facebook login, saved group membership and reversible voting passed; the original `lineup-planner` project is retired.
- Earlier pre-retirement gates above have been completed. Deploy only the consolidated site in `firebase-mismith`. Public Facebook App Review remains deferred; owner/admin use is verified.

## Security maintenance (December 2026)

- Canonical shared rules and tests: [mismith/archive](https://github.com/mismith/archive/blob/main/DATABASE_SECURITY.md). Public previews remain available; account secrets and emails are private.
- Use the app tenant and public profile projections; never expose private user records or accept client-written global administrator flags.
- Keep the repository archived after authorized maintenance.
