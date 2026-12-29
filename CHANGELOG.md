## [4.0.11](https://github.com/appium/appium-geckodriver/compare/v4.0.10...v4.0.11) (2026-12-29)

### Bug Fixes

* give every BiDi session its own WebSocket port ([#223](https://github.com/appium/appium-geckodriver/issues/223)) ([dc58a80](https://github.com/appium/appium-geckodriver/commit/dc58a804cb1906b8a451ddffb7199ab7a1e18895))

## [4.0.10](https://github.com/appium/appium-geckodriver/compare/v4.0.9...v4.0.10) (2026-12-17)

### Miscellaneous Chores

* **deps:** bump appium-adb to v18 ([#221](https://github.com/appium/appium-geckodriver/issues/221)) ([f6a1ea0](https://github.com/appium/appium-geckodriver/commit/f6a1ea0a8fa06c1b87b8e6db24b841f2834a054a))

## [4.0.9](https://github.com/appium/appium-geckodriver/compare/v4.0.8...v4.0.9) (2026-12-11)

### Miscellaneous Chores

* add an architecture model and baseline checked by archward ([#220](https://github.com/appium/appium-geckodriver/issues/220)) ([c21c955](https://github.com/appium/appium-geckodriver/commit/c21c955ed3f26d4f0b24992285268bb631ae59d2))

## [4.0.8](https://github.com/appium/appium-geckodriver/compare/v4.0.7...v4.0.8) (2026-11-27)

### Miscellaneous Chores

* bump @appium/types to v3 ([#219](https://github.com/appium/appium-geckodriver/issues/219)) ([0a1222c](https://github.com/appium/appium-geckodriver/commit/0a1222cb1f8f7f04a2b63aac8603212e7b0c366b))

## [4.0.7](https://github.com/appium/appium-geckodriver/compare/v4.0.6...v4.0.7) (2026-11-25)

### Miscellaneous Chores

* replace commander with util.parseArgs ([#218](https://github.com/appium/appium-geckodriver/issues/218)) ([24a0f86](https://github.com/appium/appium-geckodriver/commit/24a0f866b2346eb8a71a948ed61fe8e7b9356659))

## [4.0.6](https://github.com/appium/appium-geckodriver/compare/v4.0.5...v4.0.6) (2026-11-16)

### Miscellaneous Chores

* **deps:** bump appium-adb from 16.4.1 to 17.0.1 ([#216](https://github.com/appium/appium-geckodriver/issues/216)) ([5d159ac](https://github.com/appium/appium-geckodriver/commit/5d159acbc434eb3015dbe3b76fff9fa7cee4fe37))

## [4.0.5](https://github.com/appium/appium-geckodriver/compare/v4.0.4...v4.0.5) (2026-11-16)

### Miscellaneous Chores

* **deps:** bump asyncbox from 6.6.1 to 7.0.0 ([#215](https://github.com/appium/appium-geckodriver/issues/215)) ([cd875fe](https://github.com/appium/appium-geckodriver/commit/cd875fed5221c0909c54864c8e4f665fb718246d))

## [4.0.4](https://github.com/appium/appium-geckodriver/compare/v4.0.3...v4.0.4) (2026-11-16)

### Miscellaneous Chores

* **deps:** bump teen_process from 4.2.2 to 5.0.0 ([#214](https://github.com/appium/appium-geckodriver/issues/214)) ([85323f0](https://github.com/appium/appium-geckodriver/commit/85323f07e66962b57155eae0438a73973051387b))

## [4.0.3](https://github.com/appium/appium-geckodriver/compare/v4.0.2...v4.0.3) (2026-11-16)

### Bug Fixes

* preserve port when normalizing BiDi webSocketUrl hostname ([#204](https://github.com/appium/appium-geckodriver/issues/204)) ([237dcf8](https://github.com/appium/appium-geckodriver/commit/237dcf8f33bdc95997792f57f1294d34f00e27d1))

### Code Refactoring

* use port helpers from appium/support instead of portscanner ([#213](https://github.com/appium/appium-geckodriver/issues/213)) ([23d99d9](https://github.com/appium/appium-geckodriver/commit/23d99d92062b919c14f67c9a5a035f02445e516b))

## [4.0.2](https://github.com/appium/appium-geckodriver/compare/v4.0.1...v4.0.2) (2026-11-13)

### Miscellaneous Chores

* **deps:** bump appium to 4.0.0-beta.8 ([#212](https://github.com/appium/appium-geckodriver/issues/212)) ([7e9c636](https://github.com/appium/appium-geckodriver/commit/7e9c636f7adf0faf39cd0bd4b05e43d2f0c42b3a))

## [4.0.1](https://github.com/appium/appium-geckodriver/compare/v4.0.0...v4.0.1) (2026-11-12)

### Miscellaneous Chores

* **deps:** bump commander from 14.0.3 to 15.1.0 ([#211](https://github.com/appium/appium-geckodriver/issues/211)) ([9abf665](https://github.com/appium/appium-geckodriver/commit/9abf6653b748d4ead93ed871ea7fd1bdeef45f59))

## [4.0.0](https://github.com/appium/appium-geckodriver/compare/v3.0.18...v4.0.0) (2026-11-09)

### ⚠ BREAKING CHANGES

* Requires Appium ^4.0.0-beta.6 (peer dependency). No longer compatible with Appium 3.
* Drops Node 20. The minimum is now ^22.22.2 || ^24.15.0 || >=26.0.0, matching Appium 4's engine range.
* Driver API: createSession takes a single w3cCapabilities argument, following the Appium 4 base driver. This only matters to anyone subclassing the driver.
* Default exports removed: the package no longer has a default export. Use the named export instead: import {GeckoDriver} from 'appium-geckodriver'.
* Command methods live on the prototype: findElOrEls is attached to GeckoDriver.prototype (with declare module typings) rather than being an instance field, so subclasses can call super for it.

### Features

* add Appium 4 support ([#209](https://github.com/appium/appium-geckodriver/issues/209)) ([ad588cf](https://github.com/appium/appium-geckodriver/commit/ad588cffe4be2219ef57f602cf06978286772581))

### Code Refactoring

* use ConditionUnmetError instead of message matching ([#208](https://github.com/appium/appium-geckodriver/issues/208)) ([05bc271](https://github.com/appium/appium-geckodriver/commit/05bc271eb6f559087ed34260f12b981119db2451))

## [3.0.18](https://github.com/appium/appium-geckodriver/compare/v3.0.17...v3.0.18) (2026-10-30)

### Miscellaneous Chores

* **deps:** bump actions/setup-python from 7.0.0 to 7.1.0 ([#205](https://github.com/appium/appium-geckodriver/issues/205)) ([e54d557](https://github.com/appium/appium-geckodriver/commit/e54d557e912e842efcb60c0ee4daf19405f625f3))

## [3.0.17](https://github.com/appium/appium-geckodriver/compare/v3.0.16...v3.0.17) (2026-09-10)

### Miscellaneous Chores

* **deps-dev:** bump @appium/docutils from 2.5.2 to 3.0.0 ([#197](https://github.com/appium/appium-geckodriver/issues/197)) ([176abd6](https://github.com/appium/appium-geckodriver/commit/176abd6cdcd89f34c6d742e2f654abeb8e4b537c))

## [3.0.16](https://github.com/appium/appium-geckodriver/compare/v3.0.15...v3.0.16) (2026-09-10)

### Miscellaneous Chores

* **ci:** publish via bundled dependencies instead of npm-shrinkwrap ([#198](https://github.com/appium/appium-geckodriver/issues/198)) ([b2c198e](https://github.com/appium/appium-geckodriver/commit/b2c198e8eda6f513c6d0bf88a3cd636dc8b69f30))

## [3.0.15](https://github.com/appium/appium-geckodriver/compare/v3.0.14...v3.0.15) (2026-08-06)

### Miscellaneous Chores

* rename JWProxy to WebDriverProxy ([#195](https://github.com/appium/appium-geckodriver/issues/195)) ([b319027](https://github.com/appium/appium-geckodriver/commit/b319027ca77339523c5b7a9ed64718bc75172865))

## [3.0.14](https://github.com/appium/appium-geckodriver/compare/v3.0.13...v3.0.14) (2026-07-31)

### Bug Fixes

* logging method name - [#194](https://github.com/appium/appium-geckodriver/issues/194) ([0120ec9](https://github.com/appium/appium-geckodriver/commit/0120ec9c004b92d8c73491e37dccd434e3b1c88f))

## [3.0.13](https://github.com/appium/appium-geckodriver/compare/v3.0.12...v3.0.13) (2026-07-27)

### Miscellaneous Chores

* Integrate oxc and release configs ([#193](https://github.com/appium/appium-geckodriver/issues/193)) ([22c5399](https://github.com/appium/appium-geckodriver/commit/22c539989a0d85a1c657d343742b66e758fa99a5))

## [3.0.12](https://github.com/appium/appium-geckodriver/compare/v3.0.11...v3.0.12) (2026-07-23)

### Miscellaneous Chores

* **deps:** bump appium-adb from 15.0.9 to 16.0.0 ([#191](https://github.com/appium/appium-geckodriver/issues/191)) ([433f5bf](https://github.com/appium/appium-geckodriver/commit/433f5bf1dc3e11536799d25083a23c0702b7ba16))

## [3.0.11](https://github.com/appium/appium-geckodriver/compare/v3.0.10...v3.0.11) (2026-07-22)

### Miscellaneous Chores

* **deps:** bump actions/checkout from 7.0.0 to 7.0.1 ([#190](https://github.com/appium/appium-geckodriver/issues/190)) ([4f635d3](https://github.com/appium/appium-geckodriver/commit/4f635d3d3725fa3c22b5ebbfd780b449b91989c9))

## [3.0.10](https://github.com/appium/appium-geckodriver/compare/v3.0.9...v3.0.10) (2026-07-20)

### Miscellaneous Chores

* **deps:** bump actions/setup-python from 6.3.0 to 7.0.0 ([#187](https://github.com/appium/appium-geckodriver/issues/187)) ([775d54b](https://github.com/appium/appium-geckodriver/commit/775d54b794f22a1450fc2608685d67bb3b489f89))

## [3.0.9](https://github.com/appium/appium-geckodriver/compare/v3.0.8...v3.0.9) (2026-07-15)

### Miscellaneous Chores

* **deps:** bump actions/setup-node from 6 to 7 ([#186](https://github.com/appium/appium-geckodriver/issues/186)) ([aa966e1](https://github.com/appium/appium-geckodriver/commit/aa966e167529bd135a4b870526cf626ca36672c6))

## [3.0.8](https://github.com/appium/appium-geckodriver/compare/v3.0.7...v3.0.8) (2026-07-01)

### Miscellaneous Chores

* downgrade conventional-changelog-conventionalcommits to v9 ([#181](https://github.com/appium/appium-geckodriver/issues/181)) ([255fde0](https://github.com/appium/appium-geckodriver/commit/255fde03994d2b49a5dddb16009383ed34e834c4))

## [3.0.7](https://github.com/appium/appium-geckodriver/compare/v3.0.6...v3.0.7) (2026-06-29)

## [3.0.6](https://github.com/appium/appium-geckodriver/compare/v3.0.5...v3.0.6) (2026-06-25)

### Miscellaneous Chores

* **deps:** bump actions/setup-python from 6.2.0 to 6.3.0 ([#178](https://github.com/appium/appium-geckodriver/issues/178)) ([f569542](https://github.com/appium/appium-geckodriver/commit/f5695427df654574b0c9bdee1fe7a1e7fd38c282))

## [3.0.5](https://github.com/appium/appium-geckodriver/compare/v3.0.4...v3.0.5) (2026-06-22)

### Miscellaneous Chores

* **deps:** bump actions/checkout from 6.0.3 to 7.0.0 ([#177](https://github.com/appium/appium-geckodriver/issues/177)) ([5c7ad1d](https://github.com/appium/appium-geckodriver/commit/5c7ad1d74b746847e279e4e80a58697bee8e261f))

## [3.0.4](https://github.com/appium/appium-geckodriver/compare/v3.0.3...v3.0.4) (2026-06-22)

### Bug Fixes

* actually enable doctor checks ([#176](https://github.com/appium/appium-geckodriver/issues/176)) ([ca23c16](https://github.com/appium/appium-geckodriver/commit/ca23c16db720d4443b3f9458ed22190994238a41))

## [3.0.3](https://github.com/appium/appium-geckodriver/compare/v3.0.2...v3.0.3) (2026-06-19)

### Miscellaneous Chores

* **deps:** bump actions/checkout from 6 to 7 ([#171](https://github.com/appium/appium-geckodriver/issues/171)) ([c3f8387](https://github.com/appium/appium-geckodriver/commit/c3f8387d2e7a2a19299673829b6a9134a7c4feae))

## [3.0.2](https://github.com/appium/appium-geckodriver/compare/v3.0.1...v3.0.2) (2026-06-19)

### Miscellaneous Chores

* **deps-dev:** bump @types/node from 25.9.4 to 26.0.0 ([#170](https://github.com/appium/appium-geckodriver/issues/170)) ([61be9c8](https://github.com/appium/appium-geckodriver/commit/61be9c841ccd19474563aa95535f2eafd7ec5daa))

## [3.0.1](https://github.com/appium/appium-geckodriver/compare/v3.0.0...v3.0.1) (2026-06-14)

### Bug Fixes

* Export package.json ([#169](https://github.com/appium/appium-geckodriver/issues/169)) ([8080867](https://github.com/appium/appium-geckodriver/commit/8080867e54418f76dbe3aca03b1399f1643e5199))

## [3.0.0](https://github.com/appium/appium-geckodriver/compare/v2.4.0...v3.0.0) (2026-06-10)

### ⚠ BREAKING CHANGES

* Migrate the package to native ESM ("type": "module", exports map, NodeNext TypeScript output, .js import extensions, appium/driver.js / appium/support.js subpath imports). Consumers using require() against deep/internal paths will need to switch to ESM import or use the published exports entry point.

### Features

* Migrate package to ESM ([#165](https://github.com/appium/appium-geckodriver/issues/165)) ([47e77ed](https://github.com/appium/appium-geckodriver/commit/47e77ed964b07863d9eb0ccf24b16ed32c7a7d37))

## [2.4.0](https://github.com/appium/appium-geckodriver/compare/v2.3.0...v2.4.0) (2026-06-10)

### Features

* improve geckodriver install script CLI and destination resolution ([#166](https://github.com/appium/appium-geckodriver/issues/166)) ([52c4c3c](https://github.com/appium/appium-geckodriver/commit/52c4c3ce048993b20d07935fca5030eeec6e3cb5))

## [2.3.0](https://github.com/appium/appium-geckodriver/compare/v2.2.6...v2.3.0) (2026-06-10)

### Features

* add 5 Firefox WebDriver endpoints ([#167](https://github.com/appium/appium-geckodriver/issues/167)) ([7811050](https://github.com/appium/appium-geckodriver/commit/7811050feb14c35f5aa2dfc6b9ee8e759bc63fb8))

## [2.2.6](https://github.com/appium/appium-geckodriver/compare/v2.2.5...v2.2.6) (2026-05-25)

### Miscellaneous Chores

* Ditch bluebird ([#164](https://github.com/appium/appium-geckodriver/issues/164)) ([d37b6a0](https://github.com/appium/appium-geckodriver/commit/d37b6a029176bd783c55a4aff4b8e425ac8a1939))

## [2.2.5](https://github.com/appium/appium-geckodriver/compare/v2.2.4...v2.2.5) (2026-05-22)

### Miscellaneous Chores

* **deps:** bump appium-adb from 14.6.1 to 15.0.0 ([#163](https://github.com/appium/appium-geckodriver/issues/163)) ([c7cb565](https://github.com/appium/appium-geckodriver/commit/c7cb56506f9295c29470e390ded3d8b2eaae7322))

## [2.2.4](https://github.com/appium/appium-geckodriver/compare/v2.2.3...v2.2.4) (2026-05-11)

### Miscellaneous Chores

* Enable strict TS mode ([#162](https://github.com/appium/appium-geckodriver/issues/162)) ([d6f500a](https://github.com/appium/appium-geckodriver/commit/d6f500a8117dc1ed081859b9427eaf572ad9e0df))

## [2.2.3](https://github.com/appium/appium-geckodriver/compare/v2.2.2...v2.2.3) (2026-05-04)

### Miscellaneous Chores

* remove lodash ([#160](https://github.com/appium/appium-geckodriver/issues/160)) ([6a4b9b6](https://github.com/appium/appium-geckodriver/commit/6a4b9b6051dcb4ed21361f6764e174645c8b9a0e))

## [2.2.2](https://github.com/appium/appium-geckodriver/compare/v2.2.1...v2.2.2) (2026-05-01)

### Bug Fixes

* lint ([#159](https://github.com/appium/appium-geckodriver/issues/159)) ([92b7a12](https://github.com/appium/appium-geckodriver/commit/92b7a127b3729cc45e034ce0a08025039e444219))

## [2.2.1](https://github.com/appium/appium-geckodriver/compare/v2.2.0...v2.2.1) (2026-04-10)

### Miscellaneous Chores

* **deps-dev:** bump typescript from 5.9.3 to 6.0.2 ([#158](https://github.com/appium/appium-geckodriver/issues/158)) ([bf9246c](https://github.com/appium/appium-geckodriver/commit/bf9246c584c6a477c07c779c75ed6a28affeab8e))

## [2.2.0](https://github.com/appium/appium-geckodriver/compare/v2.1.12...v2.2.0) (2026-03-17)

### Features

* Add 'geckodriverExecutable' capability ([#157](https://github.com/appium/appium-geckodriver/issues/157)) ([0156715](https://github.com/appium/appium-geckodriver/commit/015671502b595040b242d3775a92fd8c8e0d97dd))

## [2.1.12](https://github.com/appium/appium-geckodriver/compare/v2.1.11...v2.1.12) (2026-02-16)

### Bug Fixes

* format ([#155](https://github.com/appium/appium-geckodriver/issues/155)) ([f61842b](https://github.com/appium/appium-geckodriver/commit/f61842bbf74799a3cb5a87e2409740f70ea97acf))

## [2.1.11](https://github.com/appium/appium-geckodriver/compare/v2.1.10...v2.1.11) (2026-01-28)

### Miscellaneous Chores

* **deps-dev:** bump @appium/eslint-config-appium-ts from 2.0.5 to 3.0.0 ([#154](https://github.com/appium/appium-geckodriver/issues/154)) ([d9d09e6](https://github.com/appium/appium-geckodriver/commit/d9d09e627737998e4b8f9e749683419bad5f5779))

## [2.1.10](https://github.com/appium/appium-geckodriver/compare/v2.1.9...v2.1.10) (2026-01-27)

### Miscellaneous Chores

* **deps:** bump asyncbox from 4.1.1 to 6.0.1 ([#153](https://github.com/appium/appium-geckodriver/issues/153)) ([3fe2a5a](https://github.com/appium/appium-geckodriver/commit/3fe2a5a099191ba2c4c11064f37662ada5eba155))

## [2.1.9](https://github.com/appium/appium-geckodriver/compare/v2.1.8...v2.1.9) (2026-01-27)

### Miscellaneous Chores

* **deps:** bump actions/checkout from 2 to 6 ([#145](https://github.com/appium/appium-geckodriver/issues/145)) ([4e60ea6](https://github.com/appium/appium-geckodriver/commit/4e60ea6cb5270a4547e197c842b59fb858ea68a6))

## [2.1.8](https://github.com/appium/appium-geckodriver/compare/v2.1.7...v2.1.8) (2026-01-23)

### Miscellaneous Chores

* Migrate index to typescript ([#152](https://github.com/appium/appium-geckodriver/issues/152)) ([f3709d1](https://github.com/appium/appium-geckodriver/commit/f3709d17cdfd29a2a874cfaa478fdc62bb457d4e))

## [2.1.7](https://github.com/appium/appium-geckodriver/compare/v2.1.6...v2.1.7) (2026-01-23)

### Miscellaneous Chores

* Exclude tests from published dist ([0c83690](https://github.com/appium/appium-geckodriver/commit/0c83690682e19367ac7e1781a545afc573b0b064))

## [2.1.6](https://github.com/appium/appium-geckodriver/compare/v2.1.5...v2.1.6) (2025-12-21)

### Miscellaneous Chores

* bump teen_process ([#149](https://github.com/appium/appium-geckodriver/issues/149)) ([fb8d65a](https://github.com/appium/appium-geckodriver/commit/fb8d65aac660138f935a83732eae456f16da2b01))

## [2.1.5](https://github.com/appium/appium-geckodriver/compare/v2.1.4...v2.1.5) (2025-12-18)

### Miscellaneous Chores

* **deps:** bump asyncbox from 3.0.0 to 4.0.1 ([#148](https://github.com/appium/appium-geckodriver/issues/148)) ([f84b57b](https://github.com/appium/appium-geckodriver/commit/f84b57bc305fb888a389791a0226708d5bb59f88))

## [2.1.4](https://github.com/appium/appium-geckodriver/compare/v2.1.3...v2.1.4) (2025-12-13)

### Miscellaneous Chores

* **deps:** remove source-map-support ([#147](https://github.com/appium/appium-geckodriver/issues/147)) ([44aa490](https://github.com/appium/appium-geckodriver/commit/44aa490bd0630b31447771c475cc04c9d34babf3))

## [2.1.3](https://github.com/appium/appium-geckodriver/compare/v2.1.2...v2.1.3) (2025-12-11)

### Miscellaneous Chores

* **deps-dev:** bump @types/node from 24.10.3 to 25.0.0 ([#146](https://github.com/appium/appium-geckodriver/issues/146)) ([7c935df](https://github.com/appium/appium-geckodriver/commit/7c935df8d8645f26f7c9075392a6763bea2b5b53))

## [2.1.2](https://github.com/appium/appium-geckodriver/compare/v2.1.1...v2.1.2) (2025-12-02)

### Miscellaneous Chores

* **deps:** bump actions/setup-node from 3 to 6 ([#144](https://github.com/appium/appium-geckodriver/issues/144)) ([bff26e8](https://github.com/appium/appium-geckodriver/commit/bff26e80c2930bce7dc3406edfe1e5a65f968afa))

## [2.1.1](https://github.com/appium/appium-geckodriver/compare/v2.1.0...v2.1.1) (2025-11-25)

### Miscellaneous Chores

* Import standard caps from base driver ([#142](https://github.com/appium/appium-geckodriver/issues/142)) ([43293a8](https://github.com/appium/appium-geckodriver/commit/43293a85d65619213a14a1562c51a399d69468df))

## [2.1.0](https://github.com/appium/appium-geckodriver/compare/v2.0.7...v2.1.0) (2025-11-23)

### Features

* Migrate sources to typescript ([#141](https://github.com/appium/appium-geckodriver/issues/141)) ([da79064](https://github.com/appium/appium-geckodriver/commit/da790643bc8a454b2cf46ed2d1808e158332cf81))

## [2.0.7](https://github.com/appium/appium-geckodriver/compare/v2.0.6...v2.0.7) (2025-11-15)

### Miscellaneous Chores

* publish via trusted publisher ([#139](https://github.com/appium/appium-geckodriver/issues/139)) ([2f2be0e](https://github.com/appium/appium-geckodriver/commit/2f2be0e2cc5f66e1bcede35dbbe26e66e27c13fb))

## [2.0.6](https://github.com/appium/appium-geckodriver/compare/v2.0.5...v2.0.6) (2025-10-24)

### Miscellaneous Chores

* **deps:** bump appium-adb from 13.0.11 to 14.0.0 ([#137](https://github.com/appium/appium-geckodriver/issues/137)) ([d9aa79f](https://github.com/appium/appium-geckodriver/commit/d9aa79fd12f3d3f06d69d462a55370ae4d4788d1))

## [2.0.5](https://github.com/appium/appium-geckodriver/compare/v2.0.4...v2.0.5) (2025-10-17)

### Miscellaneous Chores

* **deps-dev:** bump semantic-release from 24.2.9 to 25.0.0 ([#136](https://github.com/appium/appium-geckodriver/issues/136)) ([c75f198](https://github.com/appium/appium-geckodriver/commit/c75f198cf93d9ed24e00999e622965f50e27ef62))

## [2.0.4](https://github.com/appium/appium-geckodriver/compare/v2.0.3...v2.0.4) (2025-08-23)

### Miscellaneous Chores

* **deps-dev:** bump chai from 5.3.2 to 6.0.0 ([#135](https://github.com/appium/appium-geckodriver/issues/135)) ([4858e0e](https://github.com/appium/appium-geckodriver/commit/4858e0e0724dba167bac02a3223e349787c88edc))

## [2.0.3](https://github.com/appium/appium-geckodriver/compare/v2.0.2...v2.0.3) (2025-08-20)

### Miscellaneous Chores

* **deps-dev:** bump conventional-changelog-conventionalcommits ([#134](https://github.com/appium/appium-geckodriver/issues/134)) ([fdd45a2](https://github.com/appium/appium-geckodriver/commit/fdd45a230427fbbbd19ec0cf20ed2cedc9d320c2))

## [2.0.2](https://github.com/appium/appium-geckodriver/compare/v2.0.1...v2.0.2) (2025-08-19)

### Miscellaneous Chores

* **deps-dev:** bump @types/node from 22.17.2 to 24.3.0 ([#133](https://github.com/appium/appium-geckodriver/issues/133)) ([c73293b](https://github.com/appium/appium-geckodriver/commit/c73293beb3513d3d6c3cc07310adfa221a0246db))

## [2.0.1](https://github.com/appium/appium-geckodriver/compare/v2.0.0...v2.0.1) (2025-08-17)

### Miscellaneous Chores

* **deps-dev:** bump mocha from 10.8.2 to 11.1.0 ([#126](https://github.com/appium/appium-geckodriver/issues/126)) ([f998e22](https://github.com/appium/appium-geckodriver/commit/f998e22a293520ae5491b4b90a5642634e379f06))

## [2.0.0](https://github.com/appium/appium-geckodriver/compare/v1.4.4...v2.0.0) (2025-08-17)

### ⚠ BREAKING CHANGES

* Required Node.js version has been bumped to ^20.19.0 || ^22.12.0 || >=24.0.0
* Required npm version has been bumped to >=10
* Required Appium server version has been bumped to >=3.0.0-rc.2

### Features

* Update server compatibility ([#131](https://github.com/appium/appium-geckodriver/issues/131)) ([95e4a93](https://github.com/appium/appium-geckodriver/commit/95e4a93f6c8f4298ca7b89cbeb95a7707f8706be))

## [1.4.4](https://github.com/appium/appium-geckodriver/compare/v1.4.3...v1.4.4) (2025-08-17)

### Miscellaneous Chores

* drop rimraf deps from dev deps as no references ([#132](https://github.com/appium/appium-geckodriver/issues/132)) ([99e2686](https://github.com/appium/appium-geckodriver/commit/99e2686aa14727fa4e7f5914cfb00d5ff374bb1f))

## [1.4.3](https://github.com/appium/appium-geckodriver/compare/v1.4.2...v1.4.3) (2025-02-21)

### Bug Fixes

* Pass reqBasePath option to the proxy ([#129](https://github.com/appium/appium-geckodriver/issues/129)) ([133738f](https://github.com/appium/appium-geckodriver/commit/133738f8a7ad560cc25c41cd269fb6f4a5662e38))

## [1.4.2](https://github.com/appium/appium-geckodriver/compare/v1.4.1...v1.4.2) (2025-02-02)

### Miscellaneous Chores

* Improve typing ([#128](https://github.com/appium/appium-geckodriver/issues/128)) ([cbf8a7e](https://github.com/appium/appium-geckodriver/commit/cbf8a7e36bdb4206d553662e9494b3545e4d2da1))

## [1.4.1](https://github.com/appium/appium-geckodriver/compare/v1.4.0...v1.4.1) (2025-01-03)

### Miscellaneous Chores

* bump eslint-config-appium-ts ([#124](https://github.com/appium/appium-geckodriver/issues/124)) ([67052f7](https://github.com/appium/appium-geckodriver/commit/67052f78d82ca0f6d790cf009151ac56584e841e))

## [1.4.0](https://github.com/appium/appium-geckodriver/compare/v1.3.10...v1.4.0) (2024-09-18)

### Features

* Add geckodriver download script ([#122](https://github.com/appium/appium-geckodriver/issues/122)) ([9f3fa7d](https://github.com/appium/appium-geckodriver/commit/9f3fa7dd6722357c4e2e6a1df2920c086b89a22e))

## [1.3.10](https://github.com/appium/appium-geckodriver/compare/v1.3.9...v1.3.10) (2024-08-21)

### Miscellaneous Chores

* **deps-dev:** bump webdriverio from 8.40.3 to 9.0.5 ([#121](https://github.com/appium/appium-geckodriver/issues/121)) ([853e924](https://github.com/appium/appium-geckodriver/commit/853e924257706d72f977f83faac7a87235fd9840))

## [1.3.9](https://github.com/appium/appium-geckodriver/compare/v1.3.8...v1.3.9) (2024-07-29)

### Miscellaneous Chores

* **deps-dev:** bump @types/node from 20.14.13 to 22.0.0 ([#118](https://github.com/appium/appium-geckodriver/issues/118)) ([9856be7](https://github.com/appium/appium-geckodriver/commit/9856be79bd23ffb57146d675938212f1d55cbb96))

## [1.3.8](https://github.com/appium/appium-geckodriver/compare/v1.3.7...v1.3.8) (2024-07-09)

### Miscellaneous Chores

* Remove extra import ([b5783fe](https://github.com/appium/appium-geckodriver/commit/b5783fe581aa4d3bcab9374c8ec6a49acb91f32e))

## [1.3.7](https://github.com/appium/appium-geckodriver/compare/v1.3.6...v1.3.7) (2024-06-23)

### Miscellaneous Chores

* Bump chai and chai-as-promised ([#115](https://github.com/appium/appium-geckodriver/issues/115)) ([03f06b3](https://github.com/appium/appium-geckodriver/commit/03f06b355b5c992510664fc06e18342d88f7e2e3))

## [1.3.6](https://github.com/appium/appium-geckodriver/compare/v1.3.5...v1.3.6) (2024-06-04)

### Miscellaneous Chores

* **deps-dev:** bump semantic-release from 23.1.1 to 24.0.0 and conventional-changelog-conventionalcommits to 8.0.0 ([#113](https://github.com/appium/appium-geckodriver/issues/113)) ([549dfd4](https://github.com/appium/appium-geckodriver/commit/549dfd4487e05774d0d14196692553af81bcdae9))

## [1.3.5](https://github.com/appium/appium-geckodriver/compare/v1.3.4...v1.3.5) (2024-05-16)


### Miscellaneous Chores

* Update dev dependencies ([a6daa47](https://github.com/appium/appium-geckodriver/commit/a6daa475179477364745033c80eb9117940c5218))

## [1.3.4](https://github.com/appium/appium-geckodriver/compare/v1.3.3...v1.3.4) (2024-05-16)


### Miscellaneous Chores

* **deps-dev:** bump sinon from 17.0.2 to 18.0.0 ([#112](https://github.com/appium/appium-geckodriver/issues/112)) ([5ca36da](https://github.com/appium/appium-geckodriver/commit/5ca36da7d41027867f3421721d9e06a7088f98ed))

## [1.3.3](https://github.com/appium/appium-geckodriver/compare/v1.3.2...v1.3.3) (2024-04-09)


### Miscellaneous Chores

* Remove extra imports ([f9cdcc9](https://github.com/appium/appium-geckodriver/commit/f9cdcc99da349d8aafdc9d58b97b29bc8e64b5e7))

## [1.3.2](https://github.com/appium/appium-geckodriver/compare/v1.3.1...v1.3.2) (2024-04-09)


### Miscellaneous Chores

* **deps-dev:** bump @typescript-eslint/parser from 6.21.0 to 7.6.0 ([#108](https://github.com/appium/appium-geckodriver/issues/108)) ([fd6b5ba](https://github.com/appium/appium-geckodriver/commit/fd6b5bad89b41b6d2cf9c433adf9ff4dff7bec30))

## [1.3.1](https://github.com/appium/appium-geckodriver/compare/v1.3.0...v1.3.1) (2024-03-07)


### Miscellaneous Chores

* bump typescript ([b7ab295](https://github.com/appium/appium-geckodriver/commit/b7ab295c049abc0eebbab968243974954ea72958))

## [1.3.0](https://github.com/appium/appium-geckodriver/compare/v1.2.11...v1.3.0) (2024-02-10)


### Features

* Add doctor checks ([#97](https://github.com/appium/appium-geckodriver/issues/97)) ([c256614](https://github.com/appium/appium-geckodriver/commit/c2566146fab45a9057eb10eedc91c9b8a7597126))

## [1.2.11](https://github.com/appium/appium-geckodriver/compare/v1.2.10...v1.2.11) (2024-01-16)


### Miscellaneous Chores

* **deps-dev:** bump semantic-release from 22.0.12 to 23.0.0 ([#95](https://github.com/appium/appium-geckodriver/issues/95)) ([3c9a332](https://github.com/appium/appium-geckodriver/commit/3c9a33222b2f66bc452fe6c0481a91186deba8ff))

## [1.2.10](https://github.com/appium/appium-geckodriver/compare/v1.2.9...v1.2.10) (2023-12-02)


### Miscellaneous Chores

* update publish.js.yml ([#92](https://github.com/appium/appium-geckodriver/issues/92)) ([d1e4005](https://github.com/appium/appium-geckodriver/commit/d1e40051cce95a2050a20fc158e265c3f68c0bf6))

## [1.2.9](https://github.com/appium/appium-geckodriver/compare/v1.2.8...v1.2.9) (2023-11-08)


### Miscellaneous Chores

* update readme to kick a repease once ([9f814eb](https://github.com/appium/appium-geckodriver/commit/9f814eb8a2216a24cd3381d71b0e2c656df2cb48))

## [1.2.8](https://github.com/appium/appium-geckodriver/compare/v1.2.7...v1.2.8) (2023-11-07)


### Miscellaneous Chores

* **deps-dev:** bump @types/sinon from 10.0.20 to 17.0.0 ([#88](https://github.com/appium/appium-geckodriver/issues/88)) ([8c37c3c](https://github.com/appium/appium-geckodriver/commit/8c37c3cac0b4cd7beeea93b3fbf2743a1d1f7411))

## [1.2.7](https://github.com/appium/appium-geckodriver/compare/v1.2.6...v1.2.7) (2023-11-01)


### Miscellaneous Chores

* **deps:** bump asyncbox from 2.9.4 to 3.0.0 ([#87](https://github.com/appium/appium-geckodriver/issues/87)) ([2d4815d](https://github.com/appium/appium-geckodriver/commit/2d4815d2f4185291f18542b9048ebe2d3e6dfde9))

## [1.2.6](https://github.com/appium/appium-geckodriver/compare/v1.2.5...v1.2.6) (2023-10-25)


### Miscellaneous Chores

* **deps-dev:** bump @typescript-eslint/eslint-plugin from 5.62.0 to 6.9.0 ([#86](https://github.com/appium/appium-geckodriver/issues/86)) ([ac6e4d6](https://github.com/appium/appium-geckodriver/commit/ac6e4d6daa6fd00fc80fc0cee2145fe9a48d8682))

## [1.2.5](https://github.com/appium/appium-geckodriver/compare/v1.2.4...v1.2.5) (2023-10-24)


### Miscellaneous Chores

* **deps-dev:** bump sinon from 16.1.3 to 17.0.0 ([#85](https://github.com/appium/appium-geckodriver/issues/85)) ([d6a242a](https://github.com/appium/appium-geckodriver/commit/d6a242aa67d266bbe34edcf98ae490515802d562))

## [1.2.4](https://github.com/appium/appium-geckodriver/compare/v1.2.3...v1.2.4) (2023-10-19)


### Miscellaneous Chores

* Always use latest types ([024c33f](https://github.com/appium/appium-geckodriver/commit/024c33f472e0e6e781379b41b54bfce14342e92a))
* **deps-dev:** bump @types/teen_process from 2.0.1 to 2.0.2 ([#84](https://github.com/appium/appium-geckodriver/issues/84)) ([33c1f2b](https://github.com/appium/appium-geckodriver/commit/33c1f2b015b0a92dd9ffdc3d2ef0f02811ea27b9))
* **deps-dev:** bump eslint-config-prettier from 8.10.0 to 9.0.0 ([#82](https://github.com/appium/appium-geckodriver/issues/82)) ([850422d](https://github.com/appium/appium-geckodriver/commit/850422dbd68e6e39ed42b536628b8d1b0a537e0e))
* **deps-dev:** bump lint-staged from 14.0.1 to 15.0.2 ([#83](https://github.com/appium/appium-geckodriver/issues/83)) ([b17a7a9](https://github.com/appium/appium-geckodriver/commit/b17a7a9f9a7b4a3e8b78d336c8d79c0630fa41ad))
* **deps-dev:** bump semantic-release from 21.1.2 to 22.0.5 ([#75](https://github.com/appium/appium-geckodriver/issues/75)) ([5dcc09b](https://github.com/appium/appium-geckodriver/commit/5dcc09bf07776a69ef979331c5b40b7f9ea20155))
* Use latest teen_process types ([527c027](https://github.com/appium/appium-geckodriver/commit/527c027a3a60e2a288cb7e709b8261b4d29afa91))

## [1.2.3](https://github.com/appium/appium-geckodriver/compare/v1.2.2...v1.2.3) (2023-10-17)


### Miscellaneous Chores

* **deps-dev:** bump @types/teen_process from 2.0.0 to 2.0.1 ([e3c047c](https://github.com/appium/appium-geckodriver/commit/e3c047c278deb8faa5a84a253ce2613bc3faee59))
* **deps-dev:** bump sinon from 15.2.0 to 16.0.0 ([#71](https://github.com/appium/appium-geckodriver/issues/71)) ([336baac](https://github.com/appium/appium-geckodriver/commit/336baac94cee8210cdad2254fe6a13c1862c1362))

## [1.2.2](https://github.com/appium/appium-geckodriver/compare/v1.2.1...v1.2.2) (2023-08-28)


### Miscellaneous Chores

* **deps-dev:** bump conventional-changelog-conventionalcommits ([#66](https://github.com/appium/appium-geckodriver/issues/66)) ([f4e8d23](https://github.com/appium/appium-geckodriver/commit/f4e8d23e93fd1597a2edf33f0276d00715d0f719))

## [1.2.1](https://github.com/appium/appium-geckodriver/compare/v1.2.0...v1.2.1) (2023-08-25)


### Miscellaneous Chores

* **deps-dev:** bump semantic-release from 20.1.3 to 21.1.0 ([#65](https://github.com/appium/appium-geckodriver/issues/65)) ([4e30713](https://github.com/appium/appium-geckodriver/commit/4e307131a923a0831abc7920b95abd6e57591c65))

## [1.2.0](https://github.com/appium/appium-geckodriver/compare/v1.1.11...v1.2.0) (2023-08-17)


### Features

* Switch babel to typescript ([#61](https://github.com/appium/appium-geckodriver/issues/61)) ([5993a04](https://github.com/appium/appium-geckodriver/commit/5993a0444fdde1fe26c20e7285dcf971476e2065))

## [1.1.11](https://github.com/appium/appium-geckodriver/compare/v1.1.10...v1.1.11) (2023-08-14)


### Miscellaneous Chores

* **deps-dev:** bump lint-staged from 13.3.0 to 14.0.0 ([#60](https://github.com/appium/appium-geckodriver/issues/60)) ([bf354c0](https://github.com/appium/appium-geckodriver/commit/bf354c06fdf019702919d25dc7d0f3042883e995))

## [1.1.10](https://github.com/appium/appium-geckodriver/compare/v1.1.9...v1.1.10) (2023-06-07)


### Miscellaneous Chores

* **deps-dev:** bump conventional-changelog-conventionalcommits ([#56](https://github.com/appium/appium-geckodriver/issues/56)) ([7bc81c4](https://github.com/appium/appium-geckodriver/commit/7bc81c4cd9c0195596a42f6e240b55b3e3dce823))

## [1.1.9](https://github.com/appium/appium-geckodriver/compare/v1.1.8...v1.1.9) (2023-04-10)


### Miscellaneous Chores

* **deps-dev:** bump rimraf from 4.4.1 to 5.0.0 ([#52](https://github.com/appium/appium-geckodriver/issues/52)) ([95bbea2](https://github.com/appium/appium-geckodriver/commit/95bbea255b3679748058c709592f3100f7a18517))

## [1.1.8](https://github.com/appium/appium-geckodriver/compare/v1.1.7...v1.1.8) (2023-01-17)


### Miscellaneous Chores

* **deps-dev:** bump semantic-release from 19.0.5 to 20.0.2 ([#48](https://github.com/appium/appium-geckodriver/issues/48)) ([45a8f0e](https://github.com/appium/appium-geckodriver/commit/45a8f0e166f9cebb8339d9e3a2dfc2bb246256d2))

## [1.1.7](https://github.com/appium/appium-geckodriver/compare/v1.1.6...v1.1.7) (2023-01-13)


### Miscellaneous Chores

* **deps-dev:** bump rimraf from 3.0.2 to 4.0.4 ([#49](https://github.com/appium/appium-geckodriver/issues/49)) ([ae37b96](https://github.com/appium/appium-geckodriver/commit/ae37b96bf0c77050e241d96d457cb1dabe26c6a9))

## [1.1.6](https://github.com/appium/appium-geckodriver/compare/v1.1.5...v1.1.6) (2022-12-05)


### Miscellaneous Chores

* **deps-dev:** bump webdriverio from 7.27.0 to 8.0.5 ([#47](https://github.com/appium/appium-geckodriver/issues/47)) ([a2fe645](https://github.com/appium/appium-geckodriver/commit/a2fe645603ed6b8ae7c4badf3cfb807b299592e1))

## [1.1.5](https://github.com/appium/appium-geckodriver/compare/v1.1.4...v1.1.5) (2022-12-01)


### Miscellaneous Chores

* update releaserc to generate changeklog ([#45](https://github.com/appium/appium-geckodriver/issues/45)) ([280c724](https://github.com/appium/appium-geckodriver/commit/280c7248939a01087d80353b8dd2fde701fa8aad))
