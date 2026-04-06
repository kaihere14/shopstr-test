// Source: utils/parsers/product-parser-functions.ts (Shopstr)
export function parseTags(productEvent) {
  const parsedData = {
    id: "",
    pubkey: "",
    createdAt: 0,
    title: "",
    summary: "",
    publishedAt: "",
    images: [],
    categories: [],
    location: "",
    price: 0,
    currency: "",
    totalCost: 0,
  };

  parsedData.pubkey = productEvent.pubkey;
  parsedData.id = productEvent.id;
  parsedData.createdAt = productEvent.created_at;

  const tags = productEvent.tags;
  if (!tags) return null;

  tags.forEach((tag) => {
    const [key, ...values] = tag;
    switch (key) {
      case "title":
        parsedData.title = values[0];
        break;
      case "summary":
        parsedData.summary = values[0];
        break;
      case "published_at":
        parsedData.publishedAt = values[0];
        break;
      case "image":
        parsedData.images.push(values[0]);
        break;
      case "t":
        parsedData.categories.push(values[0]);
        break;
      case "location":
        parsedData.location = values[0];
        break;
      case "price":
        parsedData.price = Number(values[0]);
        parsedData.currency = values[1];
        break;
      case "shipping":
        if (values.length === 3) {
          parsedData.shippingType = values[0];
          parsedData.shippingCost = Number(values[1]);
        } else if (values.length === 2) {
          parsedData.shippingType = "Added Cost";
          parsedData.shippingCost = Number(values[0]);
        } else if (values.length === 1) {
          parsedData.shippingType = values[0];
          parsedData.shippingCost = 0;
        }
        break;
      case "d":
        parsedData.d = values[0];
        break;
      case "content-warning":
        parsedData.contentWarning = true;
        break;
      case "quantity":
        parsedData.quantity = Number(values[0]);
        break;
      case "condition":
        parsedData.condition = values[0];
        break;
      case "status":
        parsedData.status = values[0];
        break;
      case "pickup_location":
        if (!parsedData.pickupLocations) parsedData.pickupLocations = [];
        parsedData.pickupLocations.push(values[0]);
        break;
      case "valid_until":
        parsedData.expiration = Number(values[0]);
        break;
      default:
        break;
    }
  });

  parsedData.totalCost = parsedData.price + (parsedData.shippingCost || 0);
  return parsedData;
}
