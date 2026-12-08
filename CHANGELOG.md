# Changelog

## [0.8.1](https://github.com/MalwareDataLab/autodroid-worker/compare/v0.8.0...v0.8.1) (2026-12-08)


### Performance Improvements

* **processing:** start runs without a fixed wait and report freed slots at once ([d3c554c](https://github.com/MalwareDataLab/autodroid-worker/commit/d3c554c3b2086197e1abb66f58983a4ebeb0052d))

## [0.8.0](https://github.com/MalwareDataLab/autodroid-worker/compare/v0.7.0...v0.8.0) (2026-12-04)


### Features

* **processing:** send boolean lists and comma-joined list arguments ([b7abf0e](https://github.com/MalwareDataLab/autodroid-worker/commit/b7abf0eafff5204596a8df5c76970a4d25c9e905))

## [0.7.0](https://github.com/MalwareDataLab/autodroid-worker/compare/v0.6.1...v0.7.0) (2026-12-04)


### Features

* **processing:** build typed processor arguments ([6f0bf0e](https://github.com/MalwareDataLab/autodroid-worker/commit/6f0bf0e836cd184265fe0f36bc04d2b3a5bbb872))

## [0.6.1](https://github.com/MalwareDataLab/autodroid-worker/compare/v0.6.0...v0.6.1) (2026-10-17)


### Bug Fixes

* default the worker to the new AutoDroid API host ([4e819a7](https://github.com/MalwareDataLab/autodroid-worker/commit/4e819a71cbe92caaad524e2672d5b4628986007f))
* update host ([ab65e89](https://github.com/MalwareDataLab/autodroid-worker/commit/ab65e895ea33c86b1cff6055b89701d768e01e10))

## [0.6.0](https://github.com/MalwareDataLab/autodroid-worker/compare/v0.5.1...v0.6.0) (2026-10-16)


### Features

* wip test cli mcp ([dbbd227](https://github.com/MalwareDataLab/autodroid-worker/commit/dbbd227dd36ac46947eb7a65400569295835ec79))


### Bug Fixes

* **test:** isolate storage per test file and cache system static info ([979b001](https://github.com/MalwareDataLab/autodroid-worker/commit/979b001197d713d9bd8565fc111962db9c31604c))

## [0.5.1](https://github.com/MalwareDataLab/autodroid-worker/compare/v0.5.0...v0.5.1) (2026-02-23)


### Bug Fixes

* update worker log glob patterns to include log file ([38185f5](https://github.com/MalwareDataLab/autodroid-worker/commit/38185f558baf8ca183bc9c1de189ee57747ec4c0))

## [0.5.0](https://github.com/MalwareDataLab/autodroid-worker/compare/v0.4.1...v0.5.0) (2026-02-20)


### Features

* add entire container output to result files ([4de74c5](https://github.com/MalwareDataLab/autodroid-worker/commit/4de74c5842416e22205483374f1ee504c1373a28))

## [0.4.1](https://github.com/MalwareDataLab/autodroid-worker/compare/v0.4.0...v0.4.1) (2025-04-17)


### Bug Fixes

* cleanup local storage data fallback ([9b58720](https://github.com/MalwareDataLab/autodroid-worker/commit/9b58720609cbebfa5074bcc0c64c58d9614ae6b2))

## [0.4.0](https://github.com/MalwareDataLab/autodroid-worker/compare/v0.3.1...v0.4.0) (2025-03-14)


### Features

* add parallel workflow and sentry data tracking ([0fe7d26](https://github.com/MalwareDataLab/autodroid-worker/commit/0fe7d267ecec188bdb63472a254e85d5bb5bc397))
* add worker name ([da53b43](https://github.com/MalwareDataLab/autodroid-worker/commit/da53b43be8d1174e0b053259db72611858607d04))

## [0.3.1](https://github.com/MalwareDataLab/autodroid-worker/compare/v0.3.0...v0.3.1) (2025-03-12)


### Bug Fixes

* raise job acquisition lock timeout ([3555bea](https://github.com/MalwareDataLab/autodroid-worker/commit/3555beabc8a42e41eaace2bc76e30b5a947e52c3))

## [0.3.0](https://github.com/MalwareDataLab/autodroid-worker/compare/v0.2.0...v0.3.0) (2025-03-11)


### Features

* add worker processing acquisition process ([97bd745](https://github.com/MalwareDataLab/autodroid-worker/commit/97bd7457d6a55cc6aebaa1d68b66248ff87ded96))

## [0.2.0](https://github.com/MalwareDataLab/autodroid-worker/compare/v0.1.1...v0.2.0) (2025-02-28)


### Features

* add more attempts and better debug ([8f2634a](https://github.com/MalwareDataLab/autodroid-worker/commit/8f2634a26200439580c547a9201a6072504ccfd7))

## [0.1.1](https://github.com/MalwareDataLab/autodroid-worker/compare/v0.1.0...v0.1.1) (2025-02-28)


### Bug Fixes

* worker default volume check workflow ([af97c14](https://github.com/MalwareDataLab/autodroid-worker/commit/af97c1432d039ef7d289cfcb5c2c9a6c570727f4))

## [0.1.0](https://github.com/MalwareDataLab/autodroid-worker/compare/v0.0.1...v0.1.0) (2025-02-28)


### Features

* add async retry ([bef94b3](https://github.com/MalwareDataLab/autodroid-worker/commit/bef94b37252f3c56b3ff8a858fb40c42bde816b1))
* initial commit ([80dd53f](https://github.com/MalwareDataLab/autodroid-worker/commit/80dd53fa15be74347e27863d9065787e3184affa))
* run inside docker compose ([af8a8aa](https://github.com/MalwareDataLab/autodroid-worker/commit/af8a8aaee66823cf50ff41ff4cc71f1f56537f5a))
* separate result from metrics file ([59061ad](https://github.com/MalwareDataLab/autodroid-worker/commit/59061adcab9e975e58bd30c092b9bf9a6d476ef3))
* worker workflow ([e9eef9d](https://github.com/MalwareDataLab/autodroid-worker/commit/e9eef9d589ff0066c1326ba0ac49659125923e54))


### Bug Fixes

* authentication error handler during api calls ([177512d](https://github.com/MalwareDataLab/autodroid-worker/commit/177512d204fb77b3a4c1ee2ce5c26b3090fd4717))
* authentication flow ([f46e74b](https://github.com/MalwareDataLab/autodroid-worker/commit/f46e74b0d881ee847a057aa13f7be0f3c1eff960))
* avoid process completed jobs ([3b8546c](https://github.com/MalwareDataLab/autodroid-worker/commit/3b8546ce23404d4e023403437f5eaedff8f31ce5))
* change reconnect strategy ([a223395](https://github.com/MalwareDataLab/autodroid-worker/commit/a2233950c0df65a7a97c3a1e0bfcb115ae6c7aa0))
* container fix ([1edbf98](https://github.com/MalwareDataLab/autodroid-worker/commit/1edbf9885339b4bb0ec4671f64f488a5ef55af1e))
* container temp path ([c2f5908](https://github.com/MalwareDataLab/autodroid-worker/commit/c2f590860d6aef148398438c242773d5a690a443))
* file path ([45220ca](https://github.com/MalwareDataLab/autodroid-worker/commit/45220caa290c01fc115197af900ea4f7da27d6a8))
* multiple fixes ([e027a06](https://github.com/MalwareDataLab/autodroid-worker/commit/e027a06e303f873e8df277928b5e21b389186f56))
* processing fix ([776be4f](https://github.com/MalwareDataLab/autodroid-worker/commit/776be4f2bc10de9ebf1a57721b3ce2d38387d67b))
* sequential env detection ([834dbe1](https://github.com/MalwareDataLab/autodroid-worker/commit/834dbe12130500951523a9e97ed42c8f6feeffff))
* server url ([e90b814](https://github.com/MalwareDataLab/autodroid-worker/commit/e90b814858570cd23bd46493697df8ee91d97785))
* update retry strategy ([9fcb5a8](https://github.com/MalwareDataLab/autodroid-worker/commit/9fcb5a8f0a834ce3ff9b3644b91f1034ab46effe))
* update worker required and default settings ([24bb734](https://github.com/MalwareDataLab/autodroid-worker/commit/24bb7348fe92904fb75d0a1d4206fe322e22ea68))
