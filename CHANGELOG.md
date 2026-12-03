# Changelog

## [8.0.1](https://github.com/toverux/blanc-hopital-config/compare/v8.0.0...v8.0.1) (2026-12-03)


### Bug Fixes

* **oxlint:** turn off react/exhaustive-effect-dependencies, which repeats react-hooks/exhaustive-deps on every effect ([88f6280](https://github.com/toverux/blanc-hopital-config/commit/88f628086397920e86523e42229c7bf362fa8b09))

## [8.0.0](https://github.com/toverux/blanc-hopital-config/compare/v7.0.0...v8.0.0) (2026-12-02)


### ⚠ BREAKING CHANGES

* **oxfmt:** update to oxfmt 0.81

### Features

* **oxfmt:** update to oxfmt 0.81 ([aa428dd](https://github.com/toverux/blanc-hopital-config/commit/aa428dda201ea36366184cecdd51b302c3baf399))
* **oxlint:** update to oxlint 1.96 and tsgolint 7.0.2009, and turn off the new typescript/no-unsafe-class-instance-assignment ([a28afd3](https://github.com/toverux/blanc-hopital-config/commit/a28afd33b40c72ab82256f5472d9d97d3ae19c7b))


### Bug Fixes

* **oxlint:** turn off unicorn/number-literal-case, which demands the hex case oxfmt rewrites ([66088da](https://github.com/toverux/blanc-hopital-config/commit/66088dac1f3fa1a0b72bd527af0b9b551c52259a))

## [7.0.0](https://github.com/toverux/blanc-hopital-config/compare/v6.0.1...v7.0.0) (2026-11-05)


### ⚠ BREAKING CHANGES

* **oxlint, oxfmt:** update to oxlint 1.91, oxfmt 0.76, tsgolint 7.0.2006

### Features

* **oxlint, oxfmt:** update to oxlint 1.91, oxfmt 0.76, tsgolint 7.0.2006 ([87746bd](https://github.com/toverux/blanc-hopital-config/commit/87746bd311a92de73fd2e9afb361d4e3829ddbce))


### Bug Fixes

* **oxlint:** match noinspection comments with an unanchored capitalized-comments pattern, which bun lint and ESLint also honor ([e68a639](https://github.com/toverux/blanc-hopital-config/commit/e68a63965ae4a9e13bb2a52c79b7a088214fffc6))

## [6.0.1](https://github.com/toverux/blanc-hopital-config/compare/v6.0.0...v6.0.1) (2026-11-03)


### Bug Fixes

* **oxlint:** turn off unicorn/consistent-assert, which only asks for assert.ok over the same assert call ([83b3bb8](https://github.com/toverux/blanc-hopital-config/commit/83b3bb891be6ed7ac582bcf48ee26d1e6e015edf))

## [6.0.0](https://github.com/toverux/blanc-hopital-config/compare/v5.0.0...v6.0.0) (2026-10-17)


### ⚠ BREAKING CHANGES

* **oxlint, oxfmt:** update to oxlint 1.88, oxfmt 0.73, tsgolint 7.0.2004

### Features

* **oxlint, oxfmt:** update to oxlint 1.88, oxfmt 0.73, tsgolint 7.0.2004 ([1aa33ba](https://github.com/toverux/blanc-hopital-config/commit/1aa33ba55504c0ceea9088995b8a45f14de1bf25))

## [5.0.0](https://github.com/toverux/blanc-hopital-config/compare/v4.0.0...v5.0.0) (2026-10-12)


### ⚠ BREAKING CHANGES

* **tsconfig:** update to TypeScript 7.0.2

### Features

* **tsconfig:** update to TypeScript 7.0.2 ([39ed1c4](https://github.com/toverux/blanc-hopital-config/commit/39ed1c401b2e6ecb049f2ae196eb70d6370f4af1))

## [4.0.0](https://github.com/toverux/blanc-hopital-config/compare/v3.0.0...v4.0.0) (2026-08-25)


### ⚠ BREAKING CHANGES

* **oxlint, oxfmt:** oxlint 1.75 raised its `oxlint-tsgolint` peer floor to >=7.0.2001, so consumers pinning the older tsgolint must move with it. Consumers also type-check the package's sources now, which `skipLibCheck` does not skip, where before they read declaration files that it did.

### Features

* **oxlint, oxfmt:** update to oxlint 1.80, oxfmt 0.65, tsgolint 7.0.2001 ([#12](https://github.com/toverux/blanc-hopital-config/issues/12)) ([dfb3832](https://github.com/toverux/blanc-hopital-config/commit/dfb3832eb2339d1696490c3984773af65c810f99))

## [3.0.0](https://github.com/toverux/blanc-hopital-config/compare/v2.5.0...v3.0.0) (2026-07-09)


### ⚠ BREAKING CHANGES

* **biome, oxfmt, oxlint:** remove Biome support, switch to oxfmt & oxlint

### Features

* **biome, oxfmt, oxlint:** remove Biome support, switch to oxfmt & oxlint ([3bca863](https://github.com/toverux/blanc-hopital-config/commit/3bca8638ece9e8d5ea68dd75c1bce2b5f5f4a553))

## [2.5.0](https://github.com/toverux/blanc-hopital-config/compare/v2.4.0...v2.5.0) (2026-06-12)


### Features

* **biome/vanilla:** disable lint/complexity/noUselessUndefined ([1f1230f](https://github.com/toverux/blanc-hopital-config/commit/1f1230f6dafc31a5c490ce516b8c4411ede65d1d))

## [2.4.0](https://github.com/toverux/blanc-hopital-config/compare/v2.3.0...v2.4.0) (2026-06-12)


### Features

* **biome/vanilla:** disable lint/style/noContinue ([698e831](https://github.com/toverux/blanc-hopital-config/commit/698e831a465018af0973ba1683827b1fc2c62bfe))

## [2.3.0](https://github.com/toverux/blanc-hopital-config/compare/v2.2.0...v2.3.0) (2026-06-12)


### Features

* **biome/vanilla:** bump lint/style/noExcessiveLinesPerFile's maxLines from 300 to 600 ([c3f5ae7](https://github.com/toverux/blanc-hopital-config/commit/c3f5ae7384fe75bedf9cf9d85f20e8bb66398c31))
* **biome/vanilla:** disable lint/style/noTernary ([688ce12](https://github.com/toverux/blanc-hopital-config/commit/688ce1267be6231ff1ce8ec4910a01683d57a6b3))
* **biome/vanilla:** disable lint/suspicious/noEqualsToNull ([d78fdef](https://github.com/toverux/blanc-hopital-config/commit/d78fdefd9034bdb1201b08e1493d98bb65923c33))
* **package:** bump Biome to ^2.5.0 ([8fe20d0](https://github.com/toverux/blanc-hopital-config/commit/8fe20d00d305ea42281dc4466b95c96cb2095809))

## [2.2.0](https://github.com/toverux/blanc-hopital-config/compare/v2.1.0...v2.2.0) (2026-06-07)


### Features

* upgrade packages (incl. TypeScript and Biome) ([7145b3a](https://github.com/toverux/blanc-hopital-config/commit/7145b3a71f7e6bf938e1f0330b9c896a934182c1))
* **vanilla:** style:useNamingConvention: disable strictCase ([7860cb1](https://github.com/toverux/blanc-hopital-config/commit/7860cb1882e387a277ca49a9788e5d3c4dabfab3))

## [2.1.0](https://github.com/toverux/blanc-hopital-config/compare/v2.0.0...v2.1.0) (2025-10-24)


### Features

* upgrade to biome 2.3.0 ([b70ec10](https://github.com/toverux/blanc-hopital-config/commit/b70ec1053a35cb55859d129cc7745e0bb763e55a))
* **vanilla:** override noSecret to use a threshold of 70 instead of 41 ([61afef5](https://github.com/toverux/blanc-hopital-config/commit/61afef506331044466b464042c8f76a317562682))

## [2.0.0](https://github.com/toverux/blanc-hopital-config/compare/v1.1.0...v2.0.0) (2025-08-14)


### ⚠ BREAKING CHANGES

* **readme:** add vue and qwik domains, migrate rules that were in nursery to their new category
* **all, vanilla:** disable nursery configuration (see readme)

### Features

* **all, vanilla:** disable nursery configuration (see readme) ([09bd67b](https://github.com/toverux/blanc-hopital-config/commit/09bd67b6d6baa29d7c5c99f50f6d2a5830b89150))
* **package:** upgrade dependencies and Biome to 2.2.0 ([8c7c5db](https://github.com/toverux/blanc-hopital-config/commit/8c7c5db2e15311d555580244d05221ef9db0a287))
* **readme:** add vue and qwik domains, migrate rules that were in nursery to their new category ([9df9f76](https://github.com/toverux/blanc-hopital-config/commit/9df9f763000565c5d79d90c2fe55a2e2e4afa050))

## [1.1.0](https://github.com/toverux/blanc-hopital-config/compare/v1.0.1...v1.1.0) (2025-07-14)


### Features

* **package:** upgrade to Biome 2.1.1 ([d2db9f5](https://github.com/toverux/blanc-hopital-config/commit/d2db9f59799c304fc2cc4f9c098debb229d0eb68))
* **vanilla:** disable nursery/noMagicNumbers ([f745519](https://github.com/toverux/blanc-hopital-config/commit/f745519573399f8e54076681dbd468e79f91ba74))

## [1.0.1](https://github.com/toverux/blanc-hopital-config/compare/v1.0.0...v1.0.1) (2025-06-29)


### Bug Fixes

* publish tsconfig and idea folders to npm ([aca470e](https://github.com/toverux/blanc-hopital-config/commit/aca470e5cdce081e1e7ffdd1223c6d50e0a358a1))

## 1.0.0 (2025-06-29)


### Features

* introduce TypeScript, Biome and IDEA codestyle configurations ([a89076c](https://github.com/toverux/blanc-hopital-config/commit/a89076cbf1995ec716f13fecbda27ca98f4c2082))
