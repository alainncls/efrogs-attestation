import type { Address, Hex } from 'viem';
import { linea, lineaSepolia } from 'wagmi/chains';

/**
 * Confirmed from @verax-attestation-registry/verax-sdk@5.4.0
 * VeraxSdk.DEFAULT_LINEA_MAINNET.attestationRegistryAddress and
 * VeraxSdk.DEFAULT_LINEA_SEPOLIA.attestationRegistryAddress.
 * Topic is keccak256("AttestationRegistered(bytes32)").
 */
export const LINEA_MAINNET_ATTESTATION_REGISTRY_ADDRESS: Address =
  '0x3de3893aa4Cdea029e84e75223a152FD08315138';
export const LINEA_SEPOLIA_ATTESTATION_REGISTRY_ADDRESS: Address =
  '0xDaf3C3632327343f7df0Baad2dc9144fa4e1001F';

export const ATTESTATION_REGISTERED_EVENT_TOPIC: Hex =
  '0xfe10586889e06530420fe4a0d86aa4f7afc3c9dc84b0c77b731a9615496ef18a';

export const USER_REJECTED_MESSAGE = 'Rejected in wallet';
export const RECEIPT_REVERTED_MESSAGE = 'Transaction reverted';
export const ATTESTATION_EVENT_MISSING_MESSAGE = 'No attestation in receipt';
export const RECEIPT_CLIENT_MISSING_MESSAGE = 'Network unavailable';
export const UNSUPPORTED_ORIGIN_CHAIN_MESSAGE = 'Unsupported network';

const REGISTRY_BY_CHAIN_ID: Record<number, Address> = {
  [linea.id]: LINEA_MAINNET_ATTESTATION_REGISTRY_ADDRESS,
  [lineaSepolia.id]: LINEA_SEPOLIA_ATTESTATION_REGISTRY_ADDRESS,
};

export const isSupportedLineaChainId = (
  chainId?: number,
): chainId is typeof linea.id | typeof lineaSepolia.id =>
  chainId === linea.id || chainId === lineaSepolia.id;

export const getAttestationRegistryAddress = (
  chainId: number,
): Address | undefined => REGISTRY_BY_CHAIN_ID[chainId];

export const getTransactionExplorerUrl = (
  chainId: number,
  txHash: Hex,
): string | undefined => {
  if (chainId === linea.id) {
    return `https://lineascan.build/tx/${txHash}`;
  }
  if (chainId === lineaSepolia.id) {
    return `https://sepolia.lineascan.build/tx/${txHash}`;
  }
  return undefined;
};

export const getAttestationExplorerUrl = (
  chainId: number,
  attestationId: Hex,
): string | undefined => {
  if (chainId === linea.id) {
    return `https://explorer.ver.ax/linea/attestations/${attestationId}`;
  }
  if (chainId === lineaSepolia.id) {
    return `https://explorer.ver.ax/linea-sepolia/attestations/${attestationId}`;
  }
  return undefined;
};
