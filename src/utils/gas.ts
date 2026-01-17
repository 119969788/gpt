import { ethers } from "ethers";

export function boostGas(tx: ethers.TransactionResponse) {
  const gas: any = {};
  if (tx.maxFeePerGas) {
    gas.maxFeePerGas = tx.maxFeePerGas * 105n / 100n;
  }
  if (tx.maxPriorityFeePerGas) {
    gas.maxPriorityFeePerGas = tx.maxPriorityFeePerGas * 120n / 100n;
  }
  return gas;
}
