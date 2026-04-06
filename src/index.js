import { parseTags } from "./parser.js";
import { NostrManager } from "./nostr-manager.js";

const nostrManager = new NostrManager();

function isShopstrListing(product) {
  return (
    product.title !== "" &&
    product.currency !== "" &&
    product.price !== 0 &&
    product.images.length > 0 &&
    product.status === "active"
  );
}

function main() {
  console.log("Connecting and fetching...\n");

  nostrManager.subscribe(
    { kinds: [30402], limit: 5 },
    {
      onevent(event) {
        try {
          const product = parseTags(event);
          if (!product) return;
          if (!isShopstrListing(product)) return;

          console.log("--------------------\n");

          console.log("Event ID:", product.id);
          console.log("Title:   ", product.title);
          console.log("Price:   ", product.price, product.currency);
          console.log("Images:  ", product.images[0]);
          console.log("Status:  ", product.status);
          console.log("Location:", product.location || "(missing)");

          console.log("--------------------\n");
        } catch (err) {
          console.error("Error parsing event:", event.id, err);
        }
      },
      oneose() {
        console.log("Done fetching events");
        process.exit(0);
      },
    },
  );
}

main();
