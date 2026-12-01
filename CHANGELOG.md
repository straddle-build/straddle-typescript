# Changelog

## [1.1.1](https://github.com/straddle-build/straddle-typescript/compare/v1.1.0...v1.1.1) (2026-12-01)


### Chores

* **api:** update generated SDK content ([a7d5ea6](https://github.com/straddle-build/straddle-typescript/commit/a7d5ea6e86e492c44e1f0267e2d6588e4df3d697))
* **api:** update generated SDK content ([f2be3ca](https://github.com/straddle-build/straddle-typescript/commit/f2be3ca0afdcc1f67a6a874ef333ccc903f985dd))


### Documentation

* hand README.md ownership to Scalar readme.sections config ([e33bd79](https://github.com/straddle-build/straddle-typescript/commit/e33bd79bfa384a8dd3374f9fa70f7edebdeace13))

## [1.1.0](https://github.com/straddle-build/straddle-typescript/compare/v1.0.4...v1.1.0) (2026-12-01)


### ⚠ BREAKING CHANGES

* **api:** 393 breaking changes to the SDK surface.
    - `400` error response of `accounts.retrieve` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `accounts.retrieve` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `accounts.retrieve` changed from `embed_error_response` to `text/plain`.
    - `404` error response of `accounts.retrieve` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `accounts.retrieve` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `accounts.retrieve` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `accounts.update` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `accounts.update` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `accounts.update` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `accounts.update` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `accounts.update` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `accounts.create` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `accounts.create` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `accounts.create` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `accounts.create` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `accounts.create` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `accounts.list` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `accounts.list` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `accounts.list` changed from `embed_error_response` to `text/plain`.
    - `404` error response of `accounts.list` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `accounts.list` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `accounts.list` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `accounts.onboard` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `accounts.onboard` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `accounts.onboard` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `accounts.onboard` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `accounts.onboard` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `accounts.simulateOnboarding` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `accounts.simulateOnboarding` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `accounts.simulateOnboarding` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `accounts.simulateOnboarding` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `accounts.simulateOnboarding` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `capabilityRequests.create` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `capabilityRequests.create` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `capabilityRequests.create` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `capabilityRequests.create` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `capabilityRequests.create` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `capabilityRequests.list` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `capabilityRequests.list` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `capabilityRequests.list` changed from `embed_error_response` to `text/plain`.
    - `404` error response of `capabilityRequests.list` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `capabilityRequests.list` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `capabilityRequests.list` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `linkedBankAccounts.create` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `linkedBankAccounts.create` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `linkedBankAccounts.create` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `linkedBankAccounts.create` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `linkedBankAccounts.create` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `linkedBankAccounts.list` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `linkedBankAccounts.list` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `linkedBankAccounts.list` changed from `embed_error_response` to `text/plain`.
    - `404` error response of `linkedBankAccounts.list` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `linkedBankAccounts.list` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `linkedBankAccounts.list` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `linkedBankAccounts.update` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `linkedBankAccounts.update` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `linkedBankAccounts.update` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `linkedBankAccounts.update` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `linkedBankAccounts.update` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `linkedBankAccounts.retrieve` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `linkedBankAccounts.retrieve` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `linkedBankAccounts.retrieve` changed from `embed_error_response` to `text/plain`.
    - `404` error response of `linkedBankAccounts.retrieve` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `linkedBankAccounts.retrieve` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `linkedBankAccounts.retrieve` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `linkedBankAccounts.listUnmasked` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `linkedBankAccounts.listUnmasked` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `linkedBankAccounts.listUnmasked` changed from `embed_error_response` to `text/plain`.
    - `404` error response of `linkedBankAccounts.listUnmasked` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `linkedBankAccounts.listUnmasked` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `linkedBankAccounts.listUnmasked` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `linkedBankAccounts.cancel` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `linkedBankAccounts.cancel` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `linkedBankAccounts.cancel` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `linkedBankAccounts.cancel` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `linkedBankAccounts.cancel` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `organizations.create` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `organizations.create` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `organizations.create` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `organizations.create` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `organizations.create` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `organizations.list` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `organizations.list` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `organizations.list` changed from `embed_error_response` to `text/plain`.
    - `404` error response of `organizations.list` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `organizations.list` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `organizations.list` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `organizations.retrieve` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `organizations.retrieve` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `organizations.retrieve` changed from `embed_error_response` to `text/plain`.
    - `404` error response of `organizations.retrieve` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `organizations.retrieve` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `organizations.retrieve` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `representatives.create` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `representatives.create` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `representatives.create` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `representatives.create` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `representatives.create` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `representatives.list` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `representatives.list` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `representatives.list` changed from `embed_error_response` to `text/plain`.
    - `404` error response of `representatives.list` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `representatives.list` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `representatives.list` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `representatives.update` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `representatives.update` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `representatives.update` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `representatives.update` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `representatives.update` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `representatives.retrieve` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `representatives.retrieve` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `representatives.retrieve` changed from `embed_error_response` to `text/plain`.
    - `404` error response of `representatives.retrieve` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `representatives.retrieve` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `representatives.retrieve` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `representatives.listUnmasked` changed from `embed_error_response` to `text/plain`.
    - `401` error response of `representatives.listUnmasked` changed from `embed_error_response` to `text/plain`.
    - `403` error response of `representatives.listUnmasked` changed from `embed_error_response` to `text/plain`.
    - `404` error response of `representatives.listUnmasked` changed from `embed_error_response` to `text/plain`.
    - `422` error response of `representatives.listUnmasked` changed from `embed_error_response` to `text/plain`.
    - `500` error response of `representatives.listUnmasked` changed from `embed_error_response` to `text/plain`.
    - `400` error response of `bridge.createBankAccountPaykey` changed from `error_response` to `application/json`.
    - `401` error response of `bridge.createBankAccountPaykey` changed from `error_response` to `text/plain`.
    - `403` error response of `bridge.createBankAccountPaykey` changed from `error_response` to `text/plain`.
    - `422` error response of `bridge.createBankAccountPaykey` changed from `error_response` to `text/plain`.
    - `500` error response of `bridge.createBankAccountPaykey` changed from `error_response` to `text/plain`.
    - `400` error response of `bridge.createPlaidPaykey` changed from `error_response` to `text/plain`.
    - `401` error response of `bridge.createPlaidPaykey` changed from `error_response` to `text/plain`.
    - `403` error response of `bridge.createPlaidPaykey` changed from `error_response` to `text/plain`.
    - `422` error response of `bridge.createPlaidPaykey` changed from `error_response` to `text/plain`.
    - `500` error response of `bridge.createPlaidPaykey` changed from `error_response` to `text/plain`.
    - `400` error response of `bridge.createToken` changed from `error_response` to `text/plain`.
    - `401` error response of `bridge.createToken` changed from `error_response` to `text/plain`.
    - `403` error response of `bridge.createToken` changed from `error_response` to `text/plain`.
    - `422` error response of `bridge.createToken` changed from `error_response` to `text/plain`.
    - `500` error response of `bridge.createToken` changed from `error_response` to `text/plain`.
    - `400` error response of `bridge.createQuilttPaykey` changed from `error_response` to `text/plain`.
    - `401` error response of `bridge.createQuilttPaykey` changed from `error_response` to `text/plain`.
    - `403` error response of `bridge.createQuilttPaykey` changed from `error_response` to `text/plain`.
    - `422` error response of `bridge.createQuilttPaykey` changed from `error_response` to `text/plain`.
    - `500` error response of `bridge.createQuilttPaykey` changed from `error_response` to `text/plain`.
    - `400` error response of `customers.retrieve` changed from `error_response` to `text/plain`.
    - `401` error response of `customers.retrieve` changed from `error_response` to `text/plain`.
    - `403` error response of `customers.retrieve` changed from `error_response` to `text/plain`.
    - `404` error response of `customers.retrieve` changed from `error_response` to `text/plain`.
    - `422` error response of `customers.retrieve` changed from `error_response` to `text/plain`.
    - `500` error response of `customers.retrieve` changed from `error_response` to `text/plain`.
    - `400` error response of `customers.update` changed from `error_response` to `text/plain`.
    - `401` error response of `customers.update` changed from `error_response` to `text/plain`.
    - `403` error response of `customers.update` changed from `error_response` to `text/plain`.
    - `422` error response of `customers.update` changed from `error_response` to `text/plain`.
    - `500` error response of `customers.update` changed from `error_response` to `text/plain`.
    - `400` error response of `customers.delete` changed from `error_response` to `text/plain`.
    - `401` error response of `customers.delete` changed from `error_response` to `text/plain`.
    - `403` error response of `customers.delete` changed from `error_response` to `text/plain`.
    - `422` error response of `customers.delete` changed from `error_response` to `text/plain`.
    - `500` error response of `customers.delete` changed from `error_response` to `text/plain`.
    - `400` error response of `customers.list` changed from `error_response` to `text/plain`.
    - `401` error response of `customers.list` changed from `error_response` to `text/plain`.
    - `403` error response of `customers.list` changed from `error_response` to `text/plain`.
    - `404` error response of `customers.list` changed from `error_response` to `text/plain`.
    - `422` error response of `customers.list` changed from `error_response` to `text/plain`.
    - `500` error response of `customers.list` changed from `error_response` to `text/plain`.
    - `400` error response of `customers.create` changed from `error_response` to `application/json`.
    - `401` error response of `customers.create` changed from `error_response` to `text/plain`.
    - `403` error response of `customers.create` changed from `error_response` to `text/plain`.
    - `422` error response of `customers.create` changed from `error_response` to `text/plain`.
    - `500` error response of `customers.create` changed from `error_response` to `text/plain`.
    - `400` error response of `customers.listUnmasked` changed from `error_response` to `text/plain`.
    - `401` error response of `customers.listUnmasked` changed from `error_response` to `text/plain`.
    - `403` error response of `customers.listUnmasked` changed from `error_response` to `text/plain`.
    - `404` error response of `customers.listUnmasked` changed from `error_response` to `text/plain`.
    - `422` error response of `customers.listUnmasked` changed from `error_response` to `text/plain`.
    - `500` error response of `customers.listUnmasked` changed from `error_response` to `text/plain`.
    - `400` error response of `customers.refreshReview` changed from `error_response` to `text/plain`.
    - `401` error response of `customers.refreshReview` changed from `error_response` to `text/plain`.
    - `403` error response of `customers.refreshReview` changed from `error_response` to `text/plain`.
    - `422` error response of `customers.refreshReview` changed from `error_response` to `text/plain`.
    - `500` error response of `customers.refreshReview` changed from `error_response` to `text/plain`.
    - `400` error response of `customers.review.list` changed from `error_response` to `text/plain`.
    - `401` error response of `customers.review.list` changed from `error_response` to `text/plain`.
    - `403` error response of `customers.review.list` changed from `error_response` to `text/plain`.
    - `404` error response of `customers.review.list` changed from `error_response` to `text/plain`.
    - `422` error response of `customers.review.list` changed from `error_response` to `text/plain`.
    - `500` error response of `customers.review.list` changed from `error_response` to `text/plain`.
    - `400` error response of `customers.review.setVerificationDecision` changed from `error_response` to `text/plain`.
    - `401` error response of `customers.review.setVerificationDecision` changed from `error_response` to `text/plain`.
    - `403` error response of `customers.review.setVerificationDecision` changed from `error_response` to `text/plain`.
    - `422` error response of `customers.review.setVerificationDecision` changed from `error_response` to `text/plain`.
    - `500` error response of `customers.review.setVerificationDecision` changed from `error_response` to `text/plain`.
    - `400` error response of `paykeys.retrieve` changed from `error_response` to `text/plain`.
    - `401` error response of `paykeys.retrieve` changed from `error_response` to `text/plain`.
    - `403` error response of `paykeys.retrieve` changed from `error_response` to `text/plain`.
    - `404` error response of `paykeys.retrieve` changed from `error_response` to `text/plain`.
    - `422` error response of `paykeys.retrieve` changed from `error_response` to `text/plain`.
    - `500` error response of `paykeys.retrieve` changed from `error_response` to `text/plain`.
    - `400` error response of `paykeys.listUnmasked` changed from `error_response` to `text/plain`.
    - `401` error response of `paykeys.listUnmasked` changed from `error_response` to `text/plain`.
    - `403` error response of `paykeys.listUnmasked` changed from `error_response` to `text/plain`.
    - `404` error response of `paykeys.listUnmasked` changed from `error_response` to `text/plain`.
    - `422` error response of `paykeys.listUnmasked` changed from `error_response` to `text/plain`.
    - `500` error response of `paykeys.listUnmasked` changed from `error_response` to `text/plain`.
    - `400` error response of `paykeys.list` changed from `error_response` to `text/plain`.
    - `401` error response of `paykeys.list` changed from `error_response` to `text/plain`.
    - `403` error response of `paykeys.list` changed from `error_response` to `text/plain`.
    - `404` error response of `paykeys.list` changed from `error_response` to `text/plain`.
    - `422` error response of `paykeys.list` changed from `error_response` to `text/plain`.
    - `500` error response of `paykeys.list` changed from `error_response` to `text/plain`.
    - `400` error response of `paykeys.reveal` changed from `error_response` to `text/plain`.
    - `401` error response of `paykeys.reveal` changed from `error_response` to `text/plain`.
    - `403` error response of `paykeys.reveal` changed from `error_response` to `text/plain`.
    - `404` error response of `paykeys.reveal` changed from `error_response` to `text/plain`.
    - `422` error response of `paykeys.reveal` changed from `error_response` to `text/plain`.
    - `500` error response of `paykeys.reveal` changed from `error_response` to `text/plain`.
    - `400` error response of `paykeys.cancel` changed from `error_response` to `text/plain`.
    - `401` error response of `paykeys.cancel` changed from `error_response` to `text/plain`.
    - `403` error response of `paykeys.cancel` changed from `error_response` to `text/plain`.
    - `422` error response of `paykeys.cancel` changed from `error_response` to `text/plain`.
    - `500` error response of `paykeys.cancel` changed from `error_response` to `text/plain`.
    - `400` error response of `paykeys.refreshReview` changed from `error_response` to `text/plain`.
    - `401` error response of `paykeys.refreshReview` changed from `error_response` to `text/plain`.
    - `403` error response of `paykeys.refreshReview` changed from `error_response` to `text/plain`.
    - `422` error response of `paykeys.refreshReview` changed from `error_response` to `text/plain`.
    - `500` error response of `paykeys.refreshReview` changed from `error_response` to `text/plain`.
    - `400` error response of `paykeys.refreshBalance` changed from `error_response` to `text/plain`.
    - `401` error response of `paykeys.refreshBalance` changed from `error_response` to `text/plain`.
    - `403` error response of `paykeys.refreshBalance` changed from `error_response` to `text/plain`.
    - `422` error response of `paykeys.refreshBalance` changed from `error_response` to `text/plain`.
    - `500` error response of `paykeys.refreshBalance` changed from `error_response` to `text/plain`.
    - `400` error response of `paykeys.unblock` changed from `error_response` to `text/plain`.
    - `401` error response of `paykeys.unblock` changed from `error_response` to `text/plain`.
    - `403` error response of `paykeys.unblock` changed from `error_response` to `text/plain`.
    - `422` error response of `paykeys.unblock` changed from `error_response` to `text/plain`.
    - `500` error response of `paykeys.unblock` changed from `error_response` to `text/plain`.
    - `400` error response of `paykeys.review.setVerificationDecision` changed from `error_response` to `text/plain`.
    - `401` error response of `paykeys.review.setVerificationDecision` changed from `error_response` to `text/plain`.
    - `403` error response of `paykeys.review.setVerificationDecision` changed from `error_response` to `text/plain`.
    - `422` error response of `paykeys.review.setVerificationDecision` changed from `error_response` to `text/plain`.
    - `500` error response of `paykeys.review.setVerificationDecision` changed from `error_response` to `text/plain`.
    - `400` error response of `paykeys.review.list` changed from `error_response` to `text/plain`.
    - `401` error response of `paykeys.review.list` changed from `error_response` to `text/plain`.
    - `403` error response of `paykeys.review.list` changed from `error_response` to `text/plain`.
    - `404` error response of `paykeys.review.list` changed from `error_response` to `text/plain`.
    - `422` error response of `paykeys.review.list` changed from `error_response` to `text/plain`.
    - `500` error response of `paykeys.review.list` changed from `error_response` to `text/plain`.
    - `400` error response of `charges.retrieve` changed from `error_response` to `text/plain`.
    - `401` error response of `charges.retrieve` changed from `error_response` to `text/plain`.
    - `403` error response of `charges.retrieve` changed from `error_response` to `text/plain`.
    - `404` error response of `charges.retrieve` changed from `error_response` to `text/plain`.
    - `422` error response of `charges.retrieve` changed from `error_response` to `text/plain`.
    - `500` error response of `charges.retrieve` changed from `error_response` to `text/plain`.
    - `400` error response of `charges.update` changed from `error_response` to `text/plain`.
    - `401` error response of `charges.update` changed from `error_response` to `text/plain`.
    - `403` error response of `charges.update` changed from `error_response` to `text/plain`.
    - `422` error response of `charges.update` changed from `error_response` to `text/plain`.
    - `500` error response of `charges.update` changed from `error_response` to `text/plain`.
    - `400` error response of `charges.create` changed from `error_response` to `application/json`.
    - `401` error response of `charges.create` changed from `error_response` to `text/plain`.
    - `403` error response of `charges.create` changed from `error_response` to `text/plain`.
    - `422` error response of `charges.create` changed from `error_response` to `text/plain`.
    - `500` error response of `charges.create` changed from `error_response` to `text/plain`.
    - `400` error response of `charges.hold` changed from `error_response` to `text/plain`.
    - `401` error response of `charges.hold` changed from `error_response` to `text/plain`.
    - `403` error response of `charges.hold` changed from `error_response` to `text/plain`.
    - `422` error response of `charges.hold` changed from `error_response` to `text/plain`.
    - `500` error response of `charges.hold` changed from `error_response` to `text/plain`.
    - `400` error response of `charges.release` changed from `error_response` to `text/plain`.
    - `401` error response of `charges.release` changed from `error_response` to `text/plain`.
    - `403` error response of `charges.release` changed from `error_response` to `text/plain`.
    - `422` error response of `charges.release` changed from `error_response` to `text/plain`.
    - `500` error response of `charges.release` changed from `error_response` to `text/plain`.
    - `400` error response of `charges.cancel` changed from `error_response` to `text/plain`.
    - `401` error response of `charges.cancel` changed from `error_response` to `text/plain`.
    - `403` error response of `charges.cancel` changed from `error_response` to `text/plain`.
    - `422` error response of `charg…

### Features

* **api:** update SDK surface (394 changes) ([dc2da95](https://github.com/straddle-build/straddle-typescript/commit/dc2da957d21730aabf5652fe86adf76baa3434af))


### Bug Fixes

* restore Idempotency-Key behavior (ME-899) and README quickstart after 1.0.6 sync ([31639aa](https://github.com/straddle-build/straddle-typescript/commit/31639aa307026aafd6010fadbcf31708f1f66f8a))
* send Idempotency-Key for the idempotencyKey request option ([c674dce](https://github.com/straddle-build/straddle-typescript/commit/c674dcef7205d8394fcca4dd0faee42f56d17ac6))
* send Idempotency-Key header for idempotencyKey request option ([496dddf](https://github.com/straddle-build/straddle-typescript/commit/496dddf00e0596ae0820f1a87b732ea9c1d94e95))


### Chores

* release 1.1.0 ([de37829](https://github.com/straddle-build/straddle-typescript/commit/de3782916ad0b317d8ab924affb5c67e4d5b7c56))
* temporarily align conflicting files for Scalar 0.47.0 / API 1.0.6 regeneration ([b61662a](https://github.com/straddle-build/straddle-typescript/commit/b61662a0859dd1489fccc44a75c85556b7774d31))


### Documentation

* refresh TypeScript SDK quickstart and examples ([#8](https://github.com/straddle-build/straddle-typescript/issues/8)) ([c6c2735](https://github.com/straddle-build/straddle-typescript/commit/c6c273527ebb24941a4f75cc39f298e4579d7e0d))

## [1.0.4](https://github.com/straddle-build/straddle-typescript/compare/v1.0.0...v1.0.4) (2026-09-13)


### ⚠ BREAKING CHANGES

* **api:** 16 breaking changes to the SDK surface.
    - Response content type of `bridge.createBankAccountPaykey` changed from `text/plain` to `application/json`.
    - `400` error response of `bridge.createBankAccountPaykey` changed from `error_response` to `error_response`.
    - Response content type of `customers.create` changed from `text/plain` to `application/json`.
    - `400` error response of `customers.create` changed from `error_response` to `error_response`.
    - Response content type of `charges.create` changed from `text/plain` to `application/json`.
    - `400` error response of `charges.create` changed from `error_response` to `error_response`.
    - Response content type of `payouts.create` changed from `text/plain` to `application/json`.
    - `400` error response of `payouts.create` changed from `error_response` to `error_response`.
    - Property `payout.created_at` is now required.
    - Property `payout.created_at` type changed from `string<date-time> | null` to `string<date-time>`.
    - Property `payout.updated_at` is now required.
    - Property `payout.updated_at` type changed from `string<date-time> | null` to `string<date-time>`.
    - Property `unmasked_payout.created_at` is now required.
    - Property `unmasked_payout.created_at` type changed from `string<date-time> | null` to `string<date-time>`.
    - Property `unmasked_payout.updated_at` is now required.
    - Property `unmasked_payout.updated_at` type changed from `string<date-time> | null` to `string<date-time>`.
* **api:** 4 breaking changes to the SDK surface.
    - Property `embed_error_response.data` type changed from `unknown | null` to `unknown`.
    - Schema `customer_address` shape changed.
    - Schema `unmasked_compliance_profile` shape changed.
    - Schema `compliance_profile` shape changed.
* **api:** 34 breaking changes to the SDK surface.
    - Request body of `accounts.update` is now required.
    - Request body of `accounts.create` is now required.
    - Request body of `accounts.onboard` is now required.
    - Request body of `capabilityRequests.create` is now required.
    - Request body of `linkedBankAccounts.create` is now required.
    - Request body of `linkedBankAccounts.update` is now required.
    - Request body of `organizations.create` is now required.
    - Request body of `representatives.create` is now required.
    - Request body of `representatives.update` is now required.
    - Request body of `bridge.createBankAccountPaykey` is now required.
    - Request body of `bridge.createPlaidPaykey` is now required.
    - Request body of `bridge.createToken` is now required.
    - Request body of `bridge.createQuilttPaykey` is now required.
    - Request body of `customers.update` is now required.
    - Request body of `customers.create` is now required.
    - Request body of `customers.review.setVerificationDecision` is now required.
    - Request body of `paykeys.review.setVerificationDecision` is now required.
    - Request body of `charges.update` is now required.
    - Request body of `charges.create` is now required.
    - Request body of `charges.uploadAuthorizationProof` is now required.
    - Request body of `fundingEvents.simulate` is now required.
    - Request body of `payouts.update` is now required.
    - Request body of `payouts.create` is now required.
    - Request body of `payouts.uploadAuthorizationProof` is now required.
    - Removed operation `bridge.createTanPaykey` (`POST /v1/bridge/tan`).
    - Removed operation `bridge.createSpeedchexPaykey` (`POST /v1/bridge/speedchex`).
    - Removed operation `reports.createCustomerStatusTotals` (`POST /v1/reports/total_customers_by_status`).
    - Property `update_payout_status_request.reason` is no longer required.
    - Property `update_payout_status_request.reason` type changed from `string` to `string | null`.
    - Property `refund_charge_request.amount` is no longer required.
    - Removed schema `customer_status_totals`.
    - Removed schema `customer_status_totals_response`.
    - Removed schema `create_tan_paykey_request`.
    - Removed schema `create_speedchex_paykey_request`.
* **api:** 7 breaking changes to the SDK surface.
    - Body field `amount` on `charges.refund` is now required.
    - Body field `reason` on `payouts.hold` is now required.
    - Body field `reason` on `payouts.release` is now required.
    - Body field `reason` on `payouts.cancel` is now required.
    - Property `update_payout_status_request.reason` is now required.
    - Property `update_payout_status_request.reason` type changed from `string | null` to `string`.
    - Property `refund_charge_request.amount` is now required.

### Features

* **api:** update property embed_error_response.data (+3 more changes) ([4ad658e](https://github.com/straddle-build/straddle-typescript/commit/4ad658ecfa4114c67f909a6e958dcf68a8d77c0e))
* **api:** update request body of accounts.update (+33 more changes) ([9dac789](https://github.com/straddle-build/straddle-typescript/commit/9dac78995bbf86ae0144fa029c335f108c0f2cd8))
* **api:** update SDK surface (14 changes) ([2d3e5e0](https://github.com/straddle-build/straddle-typescript/commit/2d3e5e0f34bb3c2388d0550cc9b669d7388f835c))
* **api:** update SDK surface (17 changes) ([096e145](https://github.com/straddle-build/straddle-typescript/commit/096e145515fed87c9f479e46978572b5153edf8e))


### Bug Fixes

* preserve npm release safeguards during SDK sync ([bbb891b](https://github.com/straddle-build/straddle-typescript/commit/bbb891b9b064ee2482ca033e34041a93e70f15e1))
* preserve npm safeguards across SDK regeneration ([cd8e222](https://github.com/straddle-build/straddle-typescript/commit/cd8e22226aa6a2010548464cd7baef7763610563))
* recover npm 1.0 publishing ([#3](https://github.com/straddle-build/straddle-typescript/issues/3)) ([0ff7206](https://github.com/straddle-build/straddle-typescript/commit/0ff7206aaaa830f5a1deb6d515320001f5e18846))


### Chores

* **api:** regenerate SDK ([ed0d78b](https://github.com/straddle-build/straddle-typescript/commit/ed0d78b11fcad8f8f40986f38543a514ded7128f))
* release 1.0.3 ([b901272](https://github.com/straddle-build/straddle-typescript/commit/b901272342c7635694b14d4435250875c3539621))
* release 1.0.3 ([17e1264](https://github.com/straddle-build/straddle-typescript/commit/17e12642fc1784eff071a753a32f88cdac31ba21))
* release 1.0.4 ([7035307](https://github.com/straddle-build/straddle-typescript/commit/70353076c02ad7a9424520fea58fa4789bb45080))
* release 1.0.4 ([842a053](https://github.com/straddle-build/straddle-typescript/commit/842a0536e8b193f5d3daf21091b34dfe9b4e5d48))
* remove npm recovery path ([#5](https://github.com/straddle-build/straddle-typescript/issues/5)) ([1873671](https://github.com/straddle-build/straddle-typescript/commit/18736710e5d01cd4c838b7e0dd3725ca682c2f6c))

## [1.0.0](https://github.com/straddle-build/straddle-typescript/compare/v0.1.0...v1.0.0) (2026-09-02)


### ⚠ BREAKING CHANGES

* **api:** 27 breaking changes to the SDK surface.
    - Request body of `accounts.update` is now required.
    - Request body of `accounts.create` is now required.
    - Request body of `accounts.onboard` is now required.
    - Request body of `capabilityRequests.create` is now required.
    - Request body of `linkedBankAccounts.create` is now required.
    - Request body of `linkedBankAccounts.update` is now required.
    - Request body of `organizations.create` is now required.
    - Request body of `representatives.create` is now required.
    - Request body of `representatives.update` is now required.
    - Request body of `bridge.createBankAccountPaykey` is now required.
    - Request body of `bridge.createPlaidPaykey` is now required.
    - Request body of `bridge.createToken` is now required.
    - Request body of `bridge.createQuilttPaykey` is now required.
    - Request body of `customers.update` is now required.
    - Request body of `customers.create` is now required.
    - Request body of `customers.review.setVerificationDecision` is now required.
    - Request body of `paykeys.review.setVerificationDecision` is now required.
    - Request body of `charges.update` is now required.
    - Request body of `charges.create` is now required.
    - Request body of `charges.uploadAuthorizationProof` is now required.
    - Request body of `fundingEvents.simulate` is now required.
    - Request body of `payouts.update` is now required.
    - Request body of `payouts.create` is now required.
    - Request body of `payouts.uploadAuthorizationProof` is now required.
    - Property `update_payout_status_request.reason` is no longer required.
    - Property `update_payout_status_request.reason` type changed from `string` to `string | null`.
    - Property `refund_charge_request.amount` is no longer required.

### Features

* **api:** initial SDK generation ([004b7a0](https://github.com/straddle-build/straddle-typescript/commit/004b7a0d67fdc1eb53f8dbcbcd98a805878c5364))
* **api:** update request body of accounts.update (+27 more changes) ([d235cc8](https://github.com/straddle-build/straddle-typescript/commit/d235cc82e931793383d90630ebdd7921ef747814))


### Chores

* **api:** update generated SDK content ([40b3456](https://github.com/straddle-build/straddle-typescript/commit/40b34560d6684d477aca3268aab5bff142df825f))
* release 1.0.0 ([883b975](https://github.com/straddle-build/straddle-typescript/commit/883b9756d010f8a9d0ea0ce259f441723db4bac3))
* release 1.0.0 ([9495588](https://github.com/straddle-build/straddle-typescript/commit/9495588f8ae2da85f47295f7c85bb26b6bc7a334))
