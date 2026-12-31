# @metorial/fetch

Fetch utilities for Metorial. Provides enhanced fetch functionality with automatic retries, timeout handling, rate limiting support, and configurable backoff strategies.

## Installation

| Package manager | Command |
| --- | --- |
| npm | `npm install @metorial/fetch` |
| Yarn | `yarn add @metorial/fetch` |
| pnpm | `pnpm add @metorial/fetch` |
| Bun | `bun add @metorial/fetch` |

## Usage

### Basic Fetch with Retries

```typescript
import { createFetchWithRetry } from '@metorial/fetch';

let fetchWithRetry = createFetchWithRetry({
  retries: 3,
  baseDelayMs: 1000,
  timeoutMs: 5000
});

async function fetchUserData(userId: string) {
  try {
    let response = await fetchWithRetry(`https://api.example.com/users/${userId}`);
    return await response.json();
  } catch (error) {
    console.error('Failed to fetch user data:', error);
    throw error;
  }
}
```

### Advanced Configuration

```typescript
import { createFetchWithRetry } from '@metorial/fetch';

let fetchWithRetry = createFetchWithRetry({
  retries: 5,
  baseDelayMs: 2000,
  timeoutMs: 10000,
  backoffStrategy: 'exponential',
  respectRateLimitReset: true
});

async function makeApiCall(endpoint: string, options?: RequestInit) {
  let response = await fetchWithRetry(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer your-token'
    },
    body: JSON.stringify({ data: 'example' }),
    ...options
  });

  if (!response.ok) {
    throw new Error(`API call failed: ${response.status}`);
  }

  return response.json();
}
```

### Rate Limiting Support

```typescript
import { createFetchWithRetry } from '@metorial/fetch';

let fetchWithRetry = createFetchWithRetry({
  retries: 3,
  respectRateLimitReset: true,
  timeoutMs: 30000
});

async function fetchWithRateLimitHandling(url: string) {
  let response = await fetchWithRetry(url);
  if (response.status === 429) {
    console.log('Still rate limited', response.headers.get('RateLimit-Reset'));
  }

  return response;
}
```

### Different Backoff Strategies

```typescript
import { createFetchWithRetry } from '@metorial/fetch';

let linearFetch = createFetchWithRetry({
  retries: 5,
  baseDelayMs: 1000,
  backoffStrategy: 'linear'
});

let exponentialFetch = createFetchWithRetry({
  retries: 5,
  baseDelayMs: 1000,
  backoffStrategy: 'exponential'
});

async function fetchData() {
  let simpleData = await linearFetch('https://api.example.com/simple');

  let complexData = await exponentialFetch('https://api.example.com/complex');
}
```

### Error Handling Examples

```typescript
import { createFetchWithRetry } from '@metorial/fetch';

let fetchWithRetry = createFetchWithRetry({
  retries: 3,
  timeoutMs: 5000
});

async function robustApiCall(url: string) {
  try {
    let response = await fetchWithRetry(url);

    if (response.status === 404) {
      throw new Error('Resource not found');
    }

    if (response.status === 403) {
      throw new Error('Access forbidden');
    }

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      console.error('Network error - check your connection');
    } else if (error.message.includes('timed out')) {
      console.error('Request timed out');
    } else if (error.message.includes('429')) {
      console.error('Rate limited');
    } else {
      console.error('Request failed:', error.message);
    }

    throw error;
  }
}
```

### Custom Request Wrapper

```typescript
import { createFetchWithRetry } from '@metorial/fetch';

class ApiClient {
  private fetchWithRetry: ReturnType<typeof createFetchWithRetry>;
  private baseUrl: string;
  private apiKey: string;

  constructor(baseUrl: string, apiKey: string) {
    this.baseUrl = baseUrl;
    this.apiKey = apiKey;

    this.fetchWithRetry = createFetchWithRetry({
      retries: 3,
      baseDelayMs: 1000,
      timeoutMs: 10000,
      respectRateLimitReset: true
    });
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    let url = `${this.baseUrl}${endpoint}`;

    let config: RequestInit = {
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    };

    let response = await this.fetchWithRetry(url, config);

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async get(endpoint: string) {
    return this.request(endpoint, { method: 'GET' });
  }

  async post(endpoint: string, data: any) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async put(endpoint: string, data: any) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  async delete(endpoint: string) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}

let apiClient = new ApiClient('https://api.example.com', 'your-api-key');

try {
  let users = await apiClient.get('/users');
  let newUser = await apiClient.post('/users', { name: 'John', email: 'john@example.com' });
} catch (error) {
  console.error('API call failed:', error);
}
```

## API Reference

### `createFetchWithRetry(options?)`

Creates an enhanced fetch function with retry capabilities.

**Parameters:**

- `options`: Configuration options (optional)

**Options:**

- `retries` sets the maximum number of attempts, including the first. The default is 5. Set it to 0 or 1 to make a single attempt.
- `baseDelayMs`: Base delay between retries in milliseconds (default: 1000)
- `timeoutMs`: Request timeout in milliseconds (default: 10000)
- `backoffStrategy`: Backoff strategy ('linear' | 'exponential', default: 'linear')
- `respectRateLimitReset`: Whether to respect RateLimit-Reset headers (default: true)

**Returns:** Enhanced fetch function with the same signature as global fetch

### Retry Behavior

Only bodyless GET, HEAD and OPTIONS requests are retried. Other requests run once, even on a timeout or HTTP 429. A server may already have committed a write when the connection fails.

- Network errors, timeouts and HTTP 5xx responses (including Cloudflare 52x errors) can trigger another attempt. HTTP 501 and 505 are returned immediately.
- The linear strategy waits `baseDelayMs` between attempts. Exponential backoff doubles that delay after each retry.
- Each attempt has up to `timeoutMs`. The total budget, including waits, is `timeoutMs` multiplied by the maximum number of attempts.
- A timeout aborts the pending fetch. Aborting the caller’s signal stops both pending requests and retry waits.

### Rate Limit Support

With `respectRateLimitReset` enabled, HTTP 429 can trigger a retry after the number of seconds in `Retry-After`. If that header is absent, `RateLimit-Reset` can specify a delay in seconds or a Unix timestamp in seconds. If the delay is invalid, the wait would exhaust the budget, or no attempts remain, the function returns the 429 response.

## License

MIT License - see [LICENSE](../../LICENSE) file for details.
