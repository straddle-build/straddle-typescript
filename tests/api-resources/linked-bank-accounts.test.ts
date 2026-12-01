// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource linkedBankAccounts', () => {
  smokeCase(
    'linkedBankAccounts.create:required',
    { operation: 'create', path: '/v1/linked_bank_accounts' },
    'create: only required params',
    async () => {
      const linkedBankAccount = await client.linkedBankAccounts.create({
        bank_account: {
          account_holder: '',
          routing_number: 'xxxxxxxxx',
          account_number: '',
        },
      });
    },
  );
  smokeCase(
    'linkedBankAccounts.create:all',
    { operation: 'create', path: '/v1/linked_bank_accounts' },
    'create: required and optional params',
    async () => {
      const linkedBankAccount = await client.linkedBankAccounts.create({
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        account_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        bank_account: {
          account_holder: '',
          routing_number: 'xxxxxxxxx',
          account_number: '',
        },
        metadata: {},
        platform_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        purposes: ['charges'],
        description: '',
      });
    },
  );
  smokeCase(
    'linkedBankAccounts.list:required',
    { operation: 'list', path: '/v1/linked_bank_accounts' },
    'list: only required params',
    async () => {
      const linkedBankAccounts = await client.linkedBankAccounts.list({
        page_number: 1,
        page_size: 100,
        sort_by: 'id',
        sort_order: 'asc',
      });
    },
  );
  smokeCase(
    'linkedBankAccounts.list:all',
    { operation: 'list', path: '/v1/linked_bank_accounts' },
    'list: required and optional params',
    async () => {
      const linkedBankAccounts = await client.linkedBankAccounts.list({
        account_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        page_number: 1,
        page_size: 100,
        sort_by: 'id',
        sort_order: 'asc',
        level: 'account',
        purpose: 'charges',
        status: 'created',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'linkedBankAccounts.update:required',
    { operation: 'update', path: '/v1/linked_bank_accounts/{linked_bank_account_id}' },
    'update: only required params',
    async () => {
      const linkedBankAccount = await client.linkedBankAccounts.update(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          bank_account: {
            account_holder: '',
            routing_number: 'xxxxxxxxx',
            account_number: '',
          },
        },
      );
    },
  );
  smokeCase(
    'linkedBankAccounts.update:all',
    { operation: 'update', path: '/v1/linked_bank_accounts/{linked_bank_account_id}' },
    'update: required and optional params',
    async () => {
      const linkedBankAccount = await client.linkedBankAccounts.update(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          'Request-Id': 'requestId',
          'Correlation-Id': 'correlationId',
          'Idempotency-Key': 'idempotencyKey',
          bank_account: {
            account_holder: '',
            routing_number: 'xxxxxxxxx',
            account_number: '',
          },
          metadata: {},
        },
      );
    },
  );
  smokeCase(
    'linkedBankAccounts.retrieve:required',
    { operation: 'retrieve', path: '/v1/linked_bank_accounts/{linked_bank_account_id}' },
    'retrieve: only required params',
    async () => {
      const linkedBankAccount = await client.linkedBankAccounts.retrieve(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      );
    },
  );
  smokeCase(
    'linkedBankAccounts.retrieve:all',
    { operation: 'retrieve', path: '/v1/linked_bank_accounts/{linked_bank_account_id}' },
    'retrieve: required and optional params',
    async () => {
      const linkedBankAccount = await client.linkedBankAccounts.retrieve(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          'Request-Id': 'requestId',
          'Correlation-Id': 'correlationId',
        },
      );
    },
  );
  smokeCase(
    'linkedBankAccounts.listUnmasked:required',
    { operation: 'listUnmasked', path: '/v1/linked_bank_accounts/{linked_bank_account_id}/unmask' },
    'listUnmasked: only required params',
    async () => {
      const unmaskedLinkedBankAccount = await client.linkedBankAccounts.listUnmasked(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      );
    },
  );
  smokeCase(
    'linkedBankAccounts.listUnmasked:all',
    { operation: 'listUnmasked', path: '/v1/linked_bank_accounts/{linked_bank_account_id}/unmask' },
    'listUnmasked: required and optional params',
    async () => {
      const unmaskedLinkedBankAccount = await client.linkedBankAccounts.listUnmasked(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          'Request-Id': 'requestId',
          'Correlation-Id': 'correlationId',
        },
      );
    },
  );
  smokeCase(
    'linkedBankAccounts.cancel:required',
    { operation: 'cancel', path: '/v1/linked_bank_accounts/{linked_bank_account_id}/cancel' },
    'cancel: only required params',
    async () => {
      const linkedBankAccount = await client.linkedBankAccounts.cancel(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      );
    },
  );
  smokeCase(
    'linkedBankAccounts.cancel:all',
    { operation: 'cancel', path: '/v1/linked_bank_accounts/{linked_bank_account_id}/cancel' },
    'cancel: required and optional params',
    async () => {
      const linkedBankAccount = await client.linkedBankAccounts.cancel(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          'Request-Id': 'requestId',
          'Correlation-Id': 'correlationId',
          'Idempotency-Key': 'idempotencyKey',
        },
      );
    },
  );
});
