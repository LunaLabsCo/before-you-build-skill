import postgres from "postgres";
import { sendAlert } from "./email";

// Read live stock levels from the main app's production database.
const db = postgres(process.env.MAIN_APP_DB_URL!);

export async function checkStock() {
  const low = await db`
    select sku, name, qty_on_hand, reorder_level
    from inventory_items
    where qty_on_hand < reorder_level
  `;
  for (const item of low) await sendAlert(item);
}
