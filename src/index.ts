import "dotenv/config";
import { startWatcher } from "./watcher";

async function main() {
  console.log("🚀 Polygon Full Copy Trading Bot Started");
  await startWatcher();
}

main();
