# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [1.4.0](https://github.com/proteinjs/notifications/compare/@proteinjs/app-version-ui@1.3.3...@proteinjs/app-version-ui@1.4.0) (2026-11-28)


### Features

* **app-version-ui:** the provider hands out its own reading of the reload guards — a consumer that took the reload asks them at its own moment ([799dff1](https://github.com/proteinjs/notifications/commit/799dff111f9532fb430089ec184778b7d2b8a8b7))
* **app-version-ui:** the version hook hands the reload to a consumer that asks for it ([3c3879f](https://github.com/proteinjs/notifications/commit/3c3879f73ae82536d8312a7408854c1944b80c7c))





## [1.3.3](https://github.com/proteinjs/notifications/compare/@proteinjs/app-version-ui@1.3.2...@proteinjs/app-version-ui@1.3.3) (2026-09-17)


### Bug Fixes

* **app-version-ui:** a stale bundle reloads the moment staleness is known; guards defer, bounded, never veto ([cc65749](https://github.com/proteinjs/notifications/commit/cc65749f680d77352b67520a72c885e6044ca976))





## [1.3.2](https://github.com/proteinjs/notifications/compare/@proteinjs/app-version-ui@1.3.1...@proteinjs/app-version-ui@1.3.2) (2026-09-15)


### Bug Fixes

* **app-version-ui:** the version check is a signed-in read — no call and no error line without a session ([c66f3ca](https://github.com/proteinjs/notifications/commit/c66f3ca12e59f9e4840dc96d4c87e068deaebabd))





## [1.3.1](https://github.com/proteinjs/notifications/compare/@proteinjs/app-version-ui@1.3.0...@proteinjs/app-version-ui@1.3.1) (2026-09-13)

**Note:** Version bump only for package @proteinjs/app-version-ui





# [1.3.0](https://github.com/proteinjs/notifications/compare/@proteinjs/app-version-ui@1.2.2...@proteinjs/app-version-ui@1.3.0) (2026-08-15)


### Features

* **app-version-ui:** reload-biased level-triggered updates, refocus-race fix, mount-anywhere provider ([b8c9246](https://github.com/proteinjs/notifications/commit/b8c9246568f354930479944eb8310b8c59dd4c5b))





## [1.2.2](https://github.com/proteinjs/notifications/compare/@proteinjs/app-version-ui@1.2.1...@proteinjs/app-version-ui@1.2.2) (2026-08-13)

**Note:** Version bump only for package @proteinjs/app-version-ui





## [1.1.6](https://github.com/proteinjs/notifications/compare/@proteinjs/app-version-ui@1.1.5...@proteinjs/app-version-ui@1.1.6) (2026-07-23)

**Note:** Version bump only for package @proteinjs/app-version-ui





# [1.1.0](https://github.com/proteinjs/notifications/compare/@proteinjs/app-version-ui@1.0.23...@proteinjs/app-version-ui@1.1.0) (2026-04-08)


### Features

* auto-reload on window refocus after 30s when update is pending ([ac4900c](https://github.com/proteinjs/notifications/commit/ac4900c7d15c21f0e20c428939cde2f15d4528f8))





## [1.0.2](https://github.com/proteinjs/notifications/compare/@proteinjs/app-version-ui@1.0.1...@proteinjs/app-version-ui@1.0.2) (2024-08-02)


### Bug Fixes

* app-version-ui's package.json `main` and `types` props were wrong, causing consumer builds to fail ([22c8455](https://github.com/proteinjs/notifications/commit/22c84555bcd566465285cc7ad4b3a9ab484c06bc))





## 1.0.1 (2024-08-02)


### Bug Fixes

* initial implementation of app-version-server and app-version-ui ([6ed1f7f](https://github.com/proteinjs/notifications/commit/6ed1f7fbed212a034256ec643afc937f9b7ff549))
