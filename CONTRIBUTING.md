# Contributing to ORBIT — Beyond the Blue

## Local development

Run `npm ci` and `npm run dev` to start the local Vite experience.

Read the project [README](README.md) for platform-specific instructions and current limitations.

## Validate a change

`npm run build`

Inspect scroll transitions, atlas navigation, globe controls, readable labels and mobile fallback. Verify astronomical facts against primary sources.

Run the relevant checks before submitting a change. Do not claim an untested platform, deployment or integration is verified.

## Change guidelines

- Keep changes focused and explain the user-facing behavior.
- Preserve existing functionality, accessibility and supported platforms.
- Include relevant tests or manual verification steps.
- Update the README when setup, interfaces, or configuration changes.
- Submit small, descriptive commits. Review the diff for unrelated generated files and confidential information.

## Privacy and security

Keep private deployment details, access tokens, local `.env` files and personal data outside Git. Preserve source and licensing credits for all textures and imagery.

Use synthetic test fixtures and never test against a production account or data store without explicit authorization. See [SECURITY.md](SECURITY.md) for how to report security issues.

## Licensing

Review any license and asset credits included with the repository before contributing or redistributing work. If a license has not been supplied, seek the maintainer's permission instead of assuming an open-source license.
