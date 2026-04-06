# Shopstr Test Utility

[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen.svg)](https://nodejs.org/)
[![Nostr Protocol](https://img.shields.io/badge/protocol-nostr-purple.svg)](https://github.com/nostr-protocol/nips)

A lightweight, high-performance Node.js utility designed to discover, fetch, and parse decentralized marketplace listings (Kind 30402) from the Nostr network. This project implements core logic inspired by the Shopstr protocol to interface with distributed commerce data.

## 📋 Overview

`shopstr-test` serves as a technical demonstration and utility for interacting with Nostr-based classified listings. It connects to multiple relays, subscribes to specific event kinds, verifies cryptographic signatures, and transforms raw event tags into structured product data.

### Key Value Proposition
- **Decentralized Discovery**: Query multiple relays simultaneously to find marketplace data.
- **NIP-99/30402 Compliant**: Specifically tuned for "Classified Listing" event types.
- **Data Integrity**: Built-in event verification using `nostr-tools`.
- **Structured Parsing**: Converts complex Nostr tag arrays into clean, usable JavaScript objects.

## ✨ Features

- **Relay Management**: Automated connection pooling across multiple global relays.
- **Event Verification**: Cryptographic validation of every event signature before processing.
- **Advanced Parsing**:
    - Price and currency extraction.
    - Shipping cost calculation (supports multiple NIP-99 formats).
    - Image and category aggregation.
    - Status and condition tracking.
- **Quality Filtering**: Logic to filter out incomplete or inactive listings (requires title, price, images, and active status).
- **Stream Processing**: Real-time logging of marketplace events as they arrive from the network.

## 🛠 Tech Stack

- **Runtime**: Node.js (ES Modules)
- **Nostr Interface**: [nostr-tools](https://github.com/nbd-wtf/nostr-tools) (v2.23.3)
- **Package Manager**: pnpm (recommended) or npm

## 🏗 Architecture

The project follows a modular functional design:

```text
src/
├── index.js          # Application entry point & orchestration
├── nostr-manager.js  # Relay lifecycle & subscription management
└── parser.js         # Tag-to-Object transformation logic
```

1.  **NostrManager**: Wraps `SimplePool` to handle concurrent relay connections and ensures only cryptographically valid events reach the application logic.
2.  **Parser**: A specialized utility that iterates through Nostr's `[["tag", "value"]]` structure to build a comprehensive `product` object.
3.  **Main Logic**: Applies business rules (filtering) and handles the output stream.

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v20.19.0 or higher
- **Package Manager**: `npm` or `pnpm`

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/kaihere14/shopstr-test.git
   cd shopstr-test
   ```

2. Install dependencies:
   ```bash
   pnpm install
   # OR
   npm install
   ```

### Configuration

The utility uses a default set of high-traffic relays defined in `src/nostr-manager.js`:
- `wss://relay.nostr.band`
- `wss://nos.lol`
- `wss://relay.damus.io`

## 📖 Usage

To start fetching and parsing live marketplace listings:

```bash
npm run dev
```

### Example Output
```text
Connecting and fetching...

--------------------
Event ID: <hex-id>
Title:    Vintage Camera
Price:    50000 sats
Images:   https://example.com/image.jpg
Status:   active
Location: Tokyo, JP
--------------------
```

### Filtering Logic
The application currently filters for "Shopstr-ready" listings using the `isShopstrListing` utility:
- Must have a non-empty **Title**.
- Must have a defined **Currency** and **Price** > 0.
- Must contain at least one **Image**.
- Status must be explicitly set to **"active"**.

## 🔧 Development

### Directory Structure
- `src/index.js`: Contains the subscription filters (`kinds: [30402]`) and the main event loop.
- `src/parser.js`: Contains the `parseTags` function. If you need to support new NIP-99 tags (like `hashtags` or `geohashes`), add them to the `switch` statement here.
- `src/nostr-manager.js`: Handles the `SimplePool` instance.

### Running Tests
```bash
npm test
```
*(Note: Currently placeholders for test suites)*

## 📡 API Reference (Internal)

### `parseTags(productEvent)`
Parses a raw Nostr event into a structured object.
- **Input**: `NostrEvent`
- **Output**: 
  ```typescript
  {
    id: string,
    pubkey: string,
    title: string,
    price: number,
    currency: string,
    images: string[],
    totalCost: number, // price + shipping
    // ...additional metadata
  }
  ```

### `NostrManager.subscribe(filters, handlers)`
Subscribes to relays with automatic verification.
- **filters**: `Filter[]` (e.g., `{ kinds: [30402] }`)
- **handlers**: `{ onevent: Function, oneose: Function }`

## 🤝 Contributing

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the **ISC License**. See `package.json` for more information.

## ⚡ Acknowledgments

- [Nostr Tools](https://github.com/nbd-wtf/nostr-tools) for the excellent primitives.
- The Shopstr community for the protocol inspiration.