import { ethers } from "ethers";
import { followTx } from "./follower";

const ws = new ethers.WebSocketProvider(process.env.RPC_WS!);
const TARGET = process.env.TARGET_ADDRESS!.toLowerCase();
const seen = new Set<string>();

export async function startWatcher() {
  ws.on("pending", async (hash) => {
    try {
      const tx = await ws.getTransaction(hash);
      if (!tx || !tx.from || !tx.to || !tx.data) return;
      if (tx.from.toLowerCase() !== TARGET) return;
      if (seen.has(tx.hash)) return;

      seen.add(tx.hash);
      console.log("🎯 Target pending tx:", tx.hash);
      await followTx(tx);
    } catch {}
  });
}
