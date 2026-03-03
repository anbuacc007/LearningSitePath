# Security Policy

## Reporting Security Vulnerabilities

If you discover a security vulnerability in this project, please email us at **security@learninghub.com** instead of using the issue tracker.

Please include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if you have one)

We will acknowledge receipt of your report within 48 hours and aim to provide an update within a week.

## Dependency Security

This project uses `npm audit` to regularly scan for known vulnerabilities in dependencies:

```bash
npm audit
npm audit fix  # Auto-fix where possible
```

CI/CD pipeline automatically runs `npm audit` on every pull request and blocks merges with high/critical vulnerabilities.

## Security Best Practices

- All code changes require code review before merge
- All dependencies must pass security audit
- No secrets (API keys, tokens, passwords) in source code
- HTTPS enforced in deployment
- Content Security Policy (CSP) headers configured
- Regular dependency updates via Dependabot (planned)

## Version Support

| Version | Supported | Notes |
|---------|-----------|-------|
| 1.x     | ✅ Yes   | Current version - all security updates supported |
| < 1.0   | ❌ No    | Development versions - no longer supported |

## Deployment Security

All deployments:
- Go through automated CI/CD pipeline (no manual deploys)
- Require all tests and audit checks to pass
- Deploy to HTTPS-only endpoints
- Use secure headers (CSP, HSTS, X-Frame-Options)
- Have access logs and monitoring enabled

## Contact

- Security questions: security@learninghub.com
- General support: hello@learninghub.com
