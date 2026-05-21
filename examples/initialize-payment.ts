import "dotenv/config";
import { PayIsland } from "@payisland/payisland-node";

const payisland = new PayIsland({
  secretKey: process.env.PAYISLAND_SECRET_KEY!,
});

async function main() {
  const response = await payisland.transactions.initialize({
    callback_url: "https://example.com/webhooks/payislands",
    payment_item_id: "6",
    transaction_reference: `order_${Date.now()}`,
    channel: "card",
    amount: "1000",
    customer_info: {
      email: "ada@example.com",
      phone_number: "08011112222",
      first_name: "Ada",
      last_name: "Lovelace",
    },
  });

  console.log(response.data.authorization_url);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
