import { SimplePool, verifyEvent } from "nostr-tools";

// Inspired by NostrManager (utils/nostr/nostr-manager.ts)
// NostrManager wraps SimplePool with relay lifecycle management,
// event verification, and timeout handling. This script replicates
// the read path using SimplePool directly.

const defaultRelays = [
  "wss://relay.nostr.band",
  "wss://nos.lol",
  "wss://relay.damus.io",
];

// Source: utils/nostr/nostr-manager.ts (Shopstr)
// Note: i tried to simplified this version without timeout handling (that present in original)
export class NostrManager {
  constructor(relays = defaultRelays) {
    this.pool = new SimplePool();
    this.relays = relays;
  }

  subscribe(filters, handlers) {
    return this.pool.subscribeMany(this.relays, filters, {
      onevent(event) {
        if (!verifyEvent(event)) {
          console.warn("Invalid event signature:", event.id);
          return;
        }
        handlers.onevent(event);
      },
      oneose() {
        handlers.oneose?.();
      },
    });
  }
}
