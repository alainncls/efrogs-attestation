import { decodeEventLog, isAddressEqual, type Address, type Hex } from 'viem';
import {
  ATTESTATION_REGISTERED_EVENT_TOPIC,
  getAttestationRegistryAddress,
} from './attestationReceipt.ts';

const ATTESTATION_REGISTERED_EVENT = {
  type: 'event',
  name: 'AttestationRegistered',
  inputs: [
    {
      name: 'attestationId',
      type: 'bytes32',
      indexed: true,
    },
  ],
} as const;

interface ReceiptLog {
  address: Address;
  data?: Hex;
  topics: readonly Hex[];
}

export const extractAttestationIdFromReceipt = (
  chainId: number,
  logs: readonly ReceiptLog[] | undefined,
): Hex | undefined => {
  const registryAddress = getAttestationRegistryAddress(chainId);
  if (!registryAddress || !logs?.length) {
    return undefined;
  }

  for (const log of logs) {
    const topic0 = log.topics[0];
    const topic1 = log.topics[1];
    if (!topic0 || !topic1) {
      continue;
    }
    if (!isAddressEqual(log.address, registryAddress)) {
      continue;
    }
    if (topic0.toLowerCase() !== ATTESTATION_REGISTERED_EVENT_TOPIC) {
      continue;
    }

    try {
      const decoded = decodeEventLog({
        abi: [ATTESTATION_REGISTERED_EVENT],
        data: log.data ?? '0x',
        topics: [topic0, topic1],
      });
      return decoded.args.attestationId;
    } catch {
      continue;
    }
  }

  return undefined;
};
