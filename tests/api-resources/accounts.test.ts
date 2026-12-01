// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accounts', () => {
  smokeCase(
    'accounts.retrieve:required',
    { operation: 'retrieve', path: '/v1/accounts/{account_id}' },
    'retrieve: only required params',
    async () => {
      const account = await client.accounts.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'accounts.retrieve:all',
    { operation: 'retrieve', path: '/v1/accounts/{account_id}' },
    'retrieve: required and optional params',
    async () => {
      const account = await client.accounts.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'accounts.update:required',
    { operation: 'update', path: '/v1/accounts/{account_id}' },
    'update: only required params',
    async () => {
      const account = await client.accounts.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        business_profile: {
          name: '',
          website: 'https://example.com',
        },
      });
    },
  );
  smokeCase(
    'accounts.update:all',
    { operation: 'update', path: '/v1/accounts/{account_id}' },
    'update: required and optional params',
    async () => {
      const account = await client.accounts.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        business_profile: {
          name: '',
          website: 'https://example.com',
          legal_name: '',
          description: '',
          use_case: '',
          tax_id: '',
          phone: '',
          address: {
            line1: '',
            city: '',
            state: '',
            postal_code: '',
          },
          industry: {},
          support_channels: {},
        },
        metadata: {},
        external_id: '',
      });
    },
  );
  smokeCase(
    'accounts.create:required',
    { operation: 'create', path: '/v1/accounts' },
    'create: only required params',
    async () => {
      const account = await client.accounts.create({
        organization_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        account_type: 'business',
        business_profile: {
          name: '',
          website: 'https://example.com',
        },
        access_level: 'standard',
      });
    },
  );
  smokeCase(
    'accounts.create:all',
    { operation: 'create', path: '/v1/accounts' },
    'create: required and optional params',
    async () => {
      const account = await client.accounts.create({
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        organization_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        account_type: 'business',
        business_profile: {
          name: '',
          website: 'https://example.com',
          legal_name: '',
          description: '',
          use_case: '',
          tax_id: '',
          phone: '',
          address: {
            line1: '',
            city: '',
            state: '',
            postal_code: '',
          },
          industry: {},
          support_channels: {},
        },
        access_level: 'standard',
        metadata: {},
        external_id: '',
      });
    },
  );
  smokeCase(
    'accounts.list:required',
    { operation: 'list', path: '/v1/accounts' },
    'list: only required params',
    async () => {
      const accounts = await client.accounts.list({
        page_number: 1,
        page_size: 100,
        sort_by: 'id',
        sort_order: 'asc',
      });
    },
  );
  smokeCase(
    'accounts.list:all',
    { operation: 'list', path: '/v1/accounts' },
    'list: required and optional params',
    async () => {
      const accounts = await client.accounts.list({
        page_number: 1,
        page_size: 100,
        sort_by: 'id',
        sort_order: 'asc',
        search_text: 'searchText',
        status: 'created',
        type: 'business',
        external_id: 'externalId',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
      });
    },
  );
  smokeCase(
    'accounts.onboard:required',
    { operation: 'onboard', path: '/v1/accounts/{account_id}/onboard' },
    'onboard: only required params',
    async () => {
      const account = await client.accounts.onboard('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        terms_of_service: {
          accepted_date: '2024-01-01T00:00:00.000Z',
          agreement_url: '',
          agreement_type: 'embedded',
        },
      });
    },
  );
  smokeCase(
    'accounts.onboard:all',
    { operation: 'onboard', path: '/v1/accounts/{account_id}/onboard' },
    'onboard: required and optional params',
    async () => {
      const account = await client.accounts.onboard('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
        terms_of_service: {
          accepted_date: '2024-01-01T00:00:00.000Z',
          accepted_ip: '',
          accepted_user_agent: '',
          agreement_url: '',
          agreement_type: 'embedded',
        },
      });
    },
  );
  smokeCase(
    'accounts.simulateOnboarding:required',
    { operation: 'simulateOnboarding', path: '/v1/accounts/{account_id}/simulate' },
    'simulateOnboarding: only required params',
    async () => {
      const account = await client.accounts.simulateOnboarding('7c9e6679-7425-40de-944b-e07fc1f90ae7');
    },
  );
  smokeCase(
    'accounts.simulateOnboarding:all',
    { operation: 'simulateOnboarding', path: '/v1/accounts/{account_id}/simulate' },
    'simulateOnboarding: required and optional params',
    async () => {
      const account = await client.accounts.simulateOnboarding('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        final_status: 'onboarding',
        'Request-Id': 'requestId',
        'Correlation-Id': 'correlationId',
        'Idempotency-Key': 'idempotencyKey',
      });
    },
  );
});
