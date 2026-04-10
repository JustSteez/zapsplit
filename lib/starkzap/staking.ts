"use client"

import { Amount, getPresets, sepoliaValidators, mainnetValidators } from "starkzap"
import type { ChainId } from "starkzap"
import type { ZapWallet } from "./wallets"
import type { Address } from "starkzap"

function getDefaultValidator(chainId: ChainId) {
  const isMainnet = chainId.toLiteral().includes("MAIN")
  const validators = isMainnet ? mainnetValidators : sepoliaValidators
  return Object.values(validators)[0]
}

export async function autoStake(wallet: ZapWallet, amountStrk: string) {
  const chainId = wallet.getChainId()
  const validator = getDefaultValidator(chainId)
  const sdk = getStarkZap()
  const pools = await sdk.getStakerPools(validator.stakerAddress)

  if (!pools[0]) return null

  const presets = getPresets(chainId)
  const tx = await wallet.stake(pools[0].poolContract, Amount.parse(amountStrk, presets.STRK))
  await tx.wait()
  return pools[0].poolContract
}

export async function unstakeAndClaim(wallet: ZapWallet, poolAddress: Address) {
  const position = await wallet.getPoolPosition(poolAddress)
  if (!position || position.staked.isZero()) return

  const exitTx = await wallet.exitPoolIntent(poolAddress, position.staked)
  await exitTx.wait()

  const updated = await wallet.getPoolPosition(poolAddress)
  if (updated?.unpoolTime && new Date() >= updated.unpoolTime) {
    const completeTx = await wallet.exitPool(poolAddress)
    await completeTx.wait()
  }
}

export async function getYield(wallet: ZapWallet, poolAddress: Address) {
  const position = await wallet.getPoolPosition(poolAddress)
  if (!position) return "0"
  return position.rewards.toFormatted()
}

function getStarkZap() {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { getStarkZap: _get } = require("./client")
  return _get()
}
