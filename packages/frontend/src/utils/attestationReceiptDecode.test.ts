import { describe, expect, it } from 'vitest';
import { linea, lineaSepolia } from 'wagmi/chains';
import {
  ATTESTATION_REGISTERED_EVENT_TOPIC,
  LINEA_MAINNET_ATTESTATION_REGISTRY_ADDRESS,
  LINEA_SEPOLIA_ATTESTATION_REGISTRY_ADDRESS,
} from './attestationReceipt.ts';
import { extractAttestationIdFromReceipt } from './attestationReceiptDecode.ts';

describe('deferred receipt decoding', () => {
  const id =
    '0xabababababababababababababababababababababababababababababababab';
  const topics = [ATTESTATION_REGISTERED_EVENT_TOPIC, id] as const;

  it('decodes an attestation from the originating Sepolia registry only', () => {
    const mainnet = {
      address: LINEA_MAINNET_ATTESTATION_REGISTRY_ADDRESS,
      topics,
    };
    const sepolia = {
      address: LINEA_SEPOLIA_ATTESTATION_REGISTRY_ADDRESS,
      topics,
    };
    expect(extractAttestationIdFromReceipt(lineaSepolia.id, [mainnet])).toBe(
      undefined,
    );
    expect(
      extractAttestationIdFromReceipt(lineaSepolia.id, [mainnet, sepolia]),
    ).toBe(id);
    expect(extractAttestationIdFromReceipt(linea.id, [sepolia])).toBe(
      undefined,
    );
  });

  it('ignores a malformed event and decodes the next valid event', () => {
    const address = LINEA_SEPOLIA_ATTESTATION_REGISTRY_ADDRESS;
    expect(
      extractAttestationIdFromReceipt(lineaSepolia.id, [
        { address, topics: [topics[0]] },
        { address, topics },
      ]),
    ).toBe(id);
  });
});
