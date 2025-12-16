# FeedFlow JavaScript/TypeScript SDK

Official JavaScript/TypeScript SDK for FeedFlow API - Your intelligent information radar.

[![npm version](https://badge.fury.io/js/@feedflow%2Fsdk.svg)](https://badge.fury.io/js/@feedflow%2Fsdk)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Installation

```bash
npm install @feedflow/sdk
# or
yarn add @feedflow/sdk
# or
pnpm add @feedflow/sdk
```

## Quick Start

```typescript
import { FeedFlowClient } from '@feedflow/sdk';

// Initialize client
const client = new FeedFlowClient({
  apiKey: 'your-api-key'
});

// Get events
const events = await client.events.list({
  importance: 'high',
  limit: 10
});

events.forEach(event => {
  console.log(`${event.title} - Score: ${event.verificationScore}`);
});

// Verify a claim
const verification = await client.verify('OpenAI releases GPT-5');
console.log(`Verification score: ${verification.score}`);
```

## Features

- ✅ Full TypeScript support
- ✅ Promise-based API
- ✅ Automatic retries with exponential backoff
- ✅ Rate limit handling
- ✅ Works in Node.js and browsers
- ✅ Comprehensive error handling

## Documentation

Full documentation available at: https://feedflow.deltab.ai/docs/sdk/javascript

## Development

```bash
# Clone the repository
git clone https://github.com/feedflow/js-sdk.git
cd js-sdk

# Install dependencies
npm install

# Build
npm run build

# Run tests
npm test

# Development mode
npm run dev
```

## Browser Usage

The SDK works in modern browsers. Use a bundler like webpack, vite, or parcel:

```html
<script type="module">
  import { FeedFlowClient } from '@feedflow/sdk';

  const client = new FeedFlowClient({
    apiKey: 'your-api-key'
  });

  // Use the client...
</script>
```

## License

MIT License - see LICENSE file for details.