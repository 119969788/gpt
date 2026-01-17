import { ethers } from "ethers";
import { boostGas } from "./utils/gas";

const provider = new ethers.JsonRpcProvider(process.env.RPC_HTTP!);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY!, provider);

export async function followTx(tx: ethers.TransactionResponse) {
  const gas = boostGas(tx);

  const sent = await wallet.sendTransaction({
    to: tx.to!,
    data: tx.data,
    value: tx.value ?? 0n,
    gasLimit: tx.gasLimit ? tx.gasLimit * 120n / 100n : 600_000n,
    ...gas
  });

  console.log("✅ Follow tx sent:", sent.hash);
}
