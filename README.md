# Sikka SDK for JavaScript/TypeScript

TypeScript SDK for [Sikka ONE API](https://www.sikkasoft.com/oneapi). This library provides type-safe wrappers for Sikka's REST APIs, enabling integration with 400+ practice management systems across dental, medical, and veterinary healthcare.

> [!NOTE]
> This is an unofficial third-party SDK for integrating with Sikka APIs. It is not affiliated with or endorsed by Sikka Software. Learn more [about us](#about-us).

[![npm version](https://img.shields.io/npm/v/@fincuratech/sikka-sdk-js.svg)](https://www.npmjs.com/package/@fincuratech/sikka-sdk-js)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## Features

- Complete TypeScript definitions for API methods and responses
- Type-safe client for Sikka ONE API
- Automatic token refresh handling
- Flexible logging with support for custom loggers (Winston, Pino, etc.)

## Table of Contents

- [Installation](#installation)
- [Quick Start](#quick-start)
- [API Reference](#api-reference)
- [TypeScript Support](#typescript-support)
- [Logging](#logging)
- [Contributing](#contributing)
- [License](#license)
- [Resources](#resources)
- [Support](#support)
- [About Us](#about-us)

## Requirements

- Node.js >= 20.x
- TypeScript >= 5.0 (for development)

## Installation

```bash
npm install @fincuratech/sikka-sdk-js
```

or with yarn:

```bash
yarn add @fincuratech/sikka-sdk-js
```

or with pnpm:

```bash
pnpm add @fincuratech/sikka-sdk-js
```

## Quick Start

```typescript
import { createSikkaClient } from '@fincuratech/sikka-sdk-js';

// Create a client with your credentials
const sikka = createSikkaClient({
  appId: 'your-app-id',
  appKey: 'your-app-key',
  officeId: 'practice-office-id',
  secretKey: 'practice-secret-key',
});

// Authenticate (required before making other API calls)
await sikka.authenticate();

// Example: Search for patients
const patients = await sikka.patients.list({
  firstname: 'John',
  lastname: 'Doe',
});
```

## API Reference

### Authentication

The client is initialized with all credentials upfront:

- `appId` - Your Sikka app ID
- `appKey` - Your Sikka app key
- `officeId` - The practice/office identifier
- `secretKey` - The practice secret key

#### `authenticate()`

Authenticate with the Sikka API for a specific practice. Must be called before making any other API requests. The request key is valid for 24 hours and is automatically refreshed when needed.

```typescript
await sikka.authenticate();
```

**Additional methods:**

- `isAuthenticated()` - Check if authenticated
- `getRequestKey()` - Get current request key (throws if not authenticated)
- `clearAuth()` - Clear authentication
- `refreshAuthentication()` - Manually refresh the token

---

### Patients

#### `patients.list(params)`

Search for patients by name, birthdate, or patient ID.

**Parameters:**

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `firstname` | string | | Filter by first name |
| `lastname` | string | | Filter by last name |
| `birthdate` | string | | Filter by birthdate |
| `patient_id` | string | | Filter by patient ID |
| `limit` | number | | Results per page |
| `offset` | number | | Pagination offset |

**Returns:** `Promise<SikkaPatient[]>`

```typescript
const patients = await sikka.patients.list({
  firstname: 'John',
  lastname: 'Doe',
});
```

---

### Claims

#### `claims.list(params)`

Retrieve insurance claims for patients.

**Parameters:**

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `patient_id` | string | | Filter by patient ID |
| `claim_id` | string | | Filter by claim ID |
| `status` | string | | Filter by claim status |
| `start_date` | string | | Filter claims after this date |
| `end_date` | string | | Filter claims before this date |
| `limit` | number | | Results per page |
| `offset` | number | | Pagination offset |

**Returns:** `Promise<SikkaClaim[]>`

```typescript
const claims = await sikka.claims.list({
  patient_id: '12345',
  status: 'Pending',
  start_date: '2024-01-01',
  end_date: '2024-12-31',
});
```

---

### Payment Types

#### `paymentTypes.list(params)`

List payment types configured for the practice.

**Parameters:**

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `code` | string | | Filter by payment type code |
| `practice_id` | string | | Filter by practice ID |
| `customer_id` | string | | Filter by customer ID |
| `is_insurance_type` | boolean | | Return only insurance payment types |
| `is_adjustment_type` | boolean | | Return only credit adjustment types |
| `is_debit_adjustment_type` | boolean | | Return only debit adjustment types |
| `are_credit_card_details_required` | boolean | | Return types requiring credit card details (Planet DDS only) |
| `limit` | number | | Results per page |
| `offset` | number | | Pagination offset |

**Returns:** `Promise<SikkaPaymentType[]>`

```typescript
// Get all payment types
const types = await sikka.paymentTypes.list();

// Get only insurance payment types
const insuranceTypes = await sikka.paymentTypes.list({
  is_insurance_type: true,
});

// Find a specific payment type by code
const cashType = await sikka.paymentTypes.list({ code: '1' });
```

---

### PMS Users

> [!NOTE]
> **Provisional.** Surfaced to support the Eaglesoft-only `user` field on `claimPayment.post()`. The `/v4/pms_users` path is confirmed, but the per-item response shape is pending written confirmation from Sikka support.

#### `pmsUsers.list(params)`

List the users configured in the practice management system. Use this to resolve a valid value for the Eaglesoft-only `user` writeback field.

**Parameters:**

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `practice_id` | string | | Filter by practice ID |
| `user_id` | string | | Filter by PMS user ID |
| `limit` | number | | Results per page |
| `offset` | number | | Pagination offset |

**Returns:** `Promise<SikkaPmsUser[]>`

```typescript
// Get all PMS users
const users = await sikka.pmsUsers.list();

// Resolve a value for the Eaglesoft `user` writeback field
const userId = users[0]?.user_id;
```

---

### Insurance Company Details

#### `insuranceCompanyDetails.list(params)`

List insurance company details from practices.

**Parameters:**

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `practice_id` | string | | Filter by practice ID |
| `insurance_company_id` | string | | Filter by insurance company ID |
| `sort_by` | string | | Sort results by: `insurance_company_id` (default), `insurance_company_name`, or `practice_id` |
| `limit` | number | | Results per page |
| `offset` | number | | Pagination offset |

**Returns:** `Promise<SikkaInsuranceCompanyDetail[]>`

```typescript
// Get all insurance companies
const companies = await sikka.insuranceCompanyDetails.list();

// Get insurance companies for a specific practice
const practiceCompanies = await sikka.insuranceCompanyDetails.list({
  practice_id: '1',
});

// Get a specific insurance company
const company = await sikka.insuranceCompanyDetails.list({
  insurance_company_id: '1677',
});
```

---

### Subscribers

#### `subscribers.list(params)`

List insurance subscriber data from practices.

**Parameters:**

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `patient_id` | string | | Filter by patient ID |
| `practice_id` | string | | Filter by practice ID |
| `subscriber_id` | string | | Filter by subscriber ID |
| `sort_by` | string | | Sort results by: `patient_id` (default) or `practice_id` |
| `limit` | number | | Results per page |
| `offset` | number | | Pagination offset |

**Returns:** `Promise<SikkaSubscriber[]>`

```typescript
// Get all subscribers
const subscribers = await sikka.subscribers.list();

// Get subscribers for a specific patient
const patientSubscribers = await sikka.subscribers.list({
  patient_id: '994',
});

// Get subscribers for a specific practice
const practiceSubscribers = await sikka.subscribers.list({
  practice_id: '1',
});
```

---

### Transactions

Transactions represent both procedures (service line items) and payments.

#### `transactions.list(params)`

List transactions for a claim or patient.

**Parameters:**

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `claim_sr_no` | string | | Filter by claim serial number |
| `patient_id` | string | | Filter by patient ID |
| `transaction_type` | string | | Filter by type (`Procedure` or `Payment`) |
| `limit` | number | | Results per page |
| `offset` | number | | Pagination offset |

**Returns:** `Promise<SikkaTransaction[]>`

```typescript
const transactions = await sikka.transactions.list({
  claim_sr_no: '123456',
});
```

---

#### `transactions.listProcedures(claimSrNo)`

Convenience method to list only procedure transactions for a claim.

**Returns:** `Promise<SikkaTransaction[]>`

```typescript
const procedures = await sikka.transactions.listProcedures('123456');
```

---

### Claim Payments

#### `claimPayment.post(request)`

Post a payment to a claim. Uses pipe-delimited values for posting payments across multiple line items.

**Parameters:**

Fields are optional on this shared type when Sikka marks them unsupported or optional on any PMS. `payment_mode` is the `description` from `payment_types` where `is_insurance_type=true`, not a fixed Cash/Check/EFT set.

| Name | Type | Required | Description |
|------|------|----------|-------------|
| `claim_sr_no` | string | ✓ | Claim id. Must already exist. |
| `practice_id` | string | ✓ | Practice id from the Practices API |
| `payment_amount` | string | | Amount string. Pipe-separated per procedure. Documented format `xx.x`. WinOMS may omit it when `is_denial` is `'true'`. DSN may leave it blank for a write-off-only or debit-adjustment-only command. |
| `is_payment_by_procedure_code` | `'true' \| 'false'` | | Optional for Eaglesoft, Sensei Cloud, and DSN. Tracker and WinOMS must send `'true'`. |
| `transaction_sr_no` | string | | Pipe-separated transaction ids. Required when paying by procedure. |
| `claim_payment_date` | string | | `yyyy-MM-dd`. Optional for Eaglesoft, Sensei Cloud, and DSN. |
| `payment_mode` | string | | Payment-type description (`is_insurance_type=true`). Not supported for Eaglesoft. |
| `patient_id` | string | | Patient on the claim. Required for Sensei Cloud. The DSN overview also lists it as required. |
| `payment_type_id` | string | | Payment-type code (`is_insurance_type=true`). Sensei Cloud, WinOMS, and DSN. |
| `method` | `'Cash' \| 'Check' \| 'Credit card' \| 'Electronic deposit' \| 'Money order'` | | WinOMS insurance-payment method. Required unless `is_denial` is `'true'`. |
| `credit_card` | string | | WinOMS. Required when `method` is `'Credit card'`, unless that section is a denial. |
| `action` | string | | WinOMS. Pipe-separated per procedure. Practice Action list. |
| `billing_category` | string | | WinOMS. Required there. Value from writeback details, category Billing Category. |
| `is_denial` | `'true' \| 'false'` | | WinOMS. Defaults to `'false'`. Denial of the insurance payment only. |
| `note` | string | | No `<`, `>`, `&`, or comma. Length caps vary by PMS. |
| `deductible` | string | | `xx.xx`, or `0`. Not supported for Tracker, Eaglesoft, Sensei Cloud, or WinOMS. |
| `write_off` | string | | `xx.xx`, or `0`. Pipe-separated on Dentrix G6. Not supported for Tracker or Eaglesoft. |
| `write_off_transaction_sr_no` | string | | Pipe-separated charge ids. Sensei Cloud and WinOMS. |
| `is_write_off_writeback` | `'true' \| 'false'` | | WinOMS. No default. Switches the write-off section on. |
| `is_write_off_denial` | `'true' \| 'false'` | | WinOMS. Defaults to `'false'`. |
| `write_off_date` | string | | `yyyy-MM-dd`. WinOMS. No future date. |
| `write_off_payment_mode` | string | | WinOMS adjustment-type description. |
| `write_off_payment_type_id` | string | | WinOMS adjustment-type code. Pairs with `write_off_payment_mode`. |
| `write_off_cheque_no` | string | | WinOMS. Maximum 15 characters. |
| `write_off_bank_no` | string | | WinOMS. Maximum 15 characters. |
| `write_off_note` | string | | WinOMS. Maximum 80 characters. |
| `write_off_method` | string | | WinOMS. Refundable debit-adjustment write-off. See the method matrix. |
| `write_off_credit_card` | string | | WinOMS. Required when `write_off_method` is Credit card, unless the write-off is a denial. |
| `write_off_action` | string | | WinOMS. Pipe-separated, aligned with `write_off_transaction_sr_no`. |
| `adjustment_type` | string | | Adjustment-type description. Dentrix Enterprise, Dentrix G6, Sensei Cloud, DSN. |
| `credit_adjustment_provider` | string | | Provider id. Dentrix G6 onwards. Pipe count matches `write_off`. |
| `impacts` | `'Production' \| 'Collection' \| 'Adjustment'` | | Eaglesoft only. Defaults to `Adjustment` when omitted. |
| `is_final_payment` | `'true' \| 'false'` | | Eaglesoft and DSN. Defaults to `'true'`. |
| `is_credit_adjustment_writeback` | `'true' \| 'false'` | | Eaglesoft and WinOMS. |
| `is_credit_adjustment_by_procedure` | `'true' \| 'false'` | | Eaglesoft and WinOMS. Required when the credit-adjustment flag is `'true'`. |
| `credit_adjustment_amount` | string | | `xx.xx`, pipe-separated per procedure. Eaglesoft, Sensei Cloud, WinOMS. |
| `credit_adjustment_transaction_sr_no` | string | | Procedure ids for the credit adjustment. Eaglesoft, Sensei Cloud, WinOMS. |
| `credit_adjustment_type` | string | | Eaglesoft and WinOMS. Required when the credit-adjustment flag is `'true'`. |
| `credit_adjustment_note` | string | | Eaglesoft (max 42) and WinOMS (max 80). |
| `is_credit_adjustment_denial` | `'true' \| 'false'` | | WinOMS. Defaults to `'false'`. |
| `credit_adjustment_date` | string | | `yyyy-MM-dd`. WinOMS. No future date. |
| `credit_adjustment_payment_type_id` | string | | WinOMS credit-adjustment type code. Pairs with `credit_adjustment_type`. |
| `credit_adjustment_action` | string | | WinOMS. Pipe-separated, aligned with `credit_adjustment_transaction_sr_no`. |
| `user` | string | | Active `user_id` from `pms_users`. Eaglesoft optional, WinOMS required. |
| `is_debit_adjustment_writeback` | `'true' \| 'false'` | | Not supported for Tracker or Sensei Cloud. Eaglesoft rejects `'true'`. WinOMS must send true or false. When `'true'`, DSN requires a non-zero `debit_adjustment_amount`. |
| `debit_adjustment_amount` | string | | `xx.xx`. WinOMS: required when the debit-adjustment flag is `'true'`, unless that section is a denial. Pipe-separated, one value per procedure, each non-zero. |
| `debit_adjustment_date` | string | | `yyyy-MM-dd`. Required for Open Dental and WinOMS when posting a debit adjustment. Not supported for Sensei Cloud. |
| `debit_adjustment_type` | string | | Debit adjustment type id. WinOMS pairs it with `debit_adjustment_payment_type_id`. DSN is a single value. Not supported for Sensei Cloud. |
| `debit_adjustment_note` | string | | No `<`, `>`, `&`, or comma. Not supported for Sensei Cloud. |
| `is_debit_adjustment_by_procedure` | `'true' \| 'false'` | | Open Dental, DSN, and WinOMS. WinOMS must send `'true'` when the section is posted. |
| `debit_adjustment_transaction_sr_no` | string | | Transaction ids. Required when the debit adjustment is by procedure. Open Dental, DSN, and WinOMS. |
| `debit_adjustment_provider` | string | | Provider id. Open Dental (required when posting) and Dentrix G6 onwards. DSN is a single value. |
| `is_debit_adjustment_denial` | `'true' \| 'false'` | | WinOMS. Defaults to `'false'`. |
| `debit_adjustment_payment_type_id` | string | | WinOMS debit-adjustment type code. Pairs with `debit_adjustment_type`. |
| `debit_adjustment_cheque_no` | string | | WinOMS. Maximum 15 characters. Applied when the method is Check. |
| `debit_adjustment_bank_no` | string | | WinOMS. Maximum 15 characters. Applied when the method is Check. |
| `debit_adjustment_method` | `'Check' \| 'Credit card'` | | WinOMS. Refundable debit adjustment, unless that section is a denial. |
| `debit_adjustment_credit_card` | string | | WinOMS. Required when the debit-adjustment method is Credit card, unless that section is a denial. |
| `debit_adjustment_action` | string | | WinOMS. Pipe-separated, aligned with `debit_adjustment_transaction_sr_no`. |
| `cheque_no` | string | | Mandatory for Tracker when the payment mode is Cheque. |
| `bank_no` | string | | Not supported for Eaglesoft or Sensei Cloud. WinOMS maximum 15 characters, for Check, Electronic deposit, or Money order. DSN passes the value through. |
| `bank_name` | string | | Mandatory for Tracker. Not supported for Eaglesoft, Sensei Cloud, or WinOMS. |
| `direct_deposit_number` | string | | Mandatory for Tracker when the payment mode is Direct Deposit. Not supported for Eaglesoft, Sensei Cloud, or WinOMS. |
| `guarantor_id` | string | | DSN. Guarantor id from the patients API. Passed through. |
| `pay_to_provider` | string | | DSN doctor id the payment is credited to. |
| `provider_id` | string | | Tracker, Dentrix, Eaglesoft, and Sensei Cloud (required on Sensei Cloud). |

**Returns:** `Promise<SikkaClaimPaymentResult>`

```typescript
const result = await sikka.claimPayment.post({
  claim_sr_no: '123456',
  practice_id: 'practice-id',
  payment_amount: '100.00|50.00',
  transaction_sr_no: '789|790',
  write_off: '0.00|0.00',
  claim_payment_date: '2024-01-15',
  payment_mode: 'Insurance EFT',
  cheque_no: 'CHK123',
  is_payment_by_procedure_code: 'true',
  note: 'Insurance payment',
});
```

---

## TypeScript Support

This SDK is written in TypeScript and provides full type definitions.

### Available Types

```typescript
import type {
  // Client & Config
  SikkaClient,
  SikkaClientConfig,
  SikkaClientCredentials,

  // Authentication
  SikkaRequestKeyRequest,
  SikkaRequestKeyResponse,
  SikkaGrantType,

  // Patients
  SikkaPatient,
  SikkaPatientListParams,
  SikkaPatientListResponse,

  // Claims
  SikkaClaim,
  SikkaClaimListParams,
  SikkaClaimListResponse,

  // Transactions
  SikkaTransaction,
  SikkaTransactionType,
  SikkaTransactionListParams,
  SikkaTransactionListResponse,

  // Payment Types
  SikkaPaymentType,
  SikkaPaymentTypeListParams,
  SikkaPaymentTypeListResponse,

  // PMS Users
  SikkaPmsUser,
  SikkaPmsUserListParams,
  SikkaPmsUserListResponse,

  // Insurance Company Details
  SikkaInsuranceCompanyDetail,
  SikkaInsuranceCompanyDetailListParams,
  SikkaInsuranceCompanyDetailListResponse,

  // Subscribers
  SikkaSubscriber,
  SikkaSubscriberListParams,
  SikkaSubscriberListResponse,

  // Claim Payments
  SikkaClaimPaymentRequest,
  SikkaClaimPaymentResponse,
  SikkaClaimPaymentResult,

  // Common
  SikkaPaginatedResponse,
  SikkaApiError,
} from '@fincuratech/sikka-sdk-js';
```

## Logging

The SDK is **silent by default**. Enable logging for debugging:

```typescript
import { createSikkaClient, setLogger, createConsoleLogger } from '@fincuratech/sikka-sdk-js';

setLogger(createConsoleLogger('debug'));

const sikka = createSikkaClient({
  appId: 'your-app-id',
  appKey: 'your-app-key',
  officeId: 'office-id',
  secretKey: 'secret-key',
});
```

Available log levels: `'debug'` | `'info'` | `'warn'` | `'error'`

### Custom Logger

Integrate any logging framework by implementing the `Logger` interface:

```typescript
import { setLogger, type Logger } from '@fincuratech/sikka-sdk-js';

const customLogger: Logger = {
  debug: (message, meta) => { /* ... */ },
  info: (message, meta) => { /* ... */ },
  warn: (message, meta) => { /* ... */ },
  error: (message, meta) => { /* ... */ },
};

setLogger(customLogger);
```

## Contributing

Contributions are welcome. Please follow these guidelines:

### Development Setup

**Use pnpm** - npm has issues with platform-specific native bindings (especially on macOS).

```bash
pnpm install
pnpm test
pnpm run lint
pnpm run build
```

### Guidelines

- Write tests for new features
- Follow the existing code style
- Update documentation for API changes
- Ensure all tests pass before submitting PRs
- Use conventional commit messages

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for full details.

Copyright (c) 2024 Fincura Technologies, Inc.

## Resources

- [Sikka ONE API](https://www.sikkasoft.com/oneapi)
- [Sikka Software](https://www.sikkasoft.com)

## Support

For issues and questions:

- Open an issue on [GitHub](https://github.com/fincura-ai/sikka-sdk-js/issues)
- Contact Us at [tech@fincura.ai](mailto:tech@fincura.ai)

## About Us

Developed by [Fincura Technologies, Inc.](https://fincura.ai)

We provide healthcare practices and providers with automated insurance payment reconciliation and posting software, enabling provider staff to get paid 2.5x faster by payers and automate 40 hours per month in payment reconciliations.

Our platform leverages multiple sources to access ERA 835 payment remittance details of health insurance claims, including direct payer integrations and clearinghouse partners. This SDK powers integrations with Sikka's ONE API for patient management, claims data, and payment posting across 400+ practice management systems.
