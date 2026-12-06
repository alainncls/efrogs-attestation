export default function About() {
  return (
    <section className="about" aria-labelledby="about-title">
      <h2 id="about-title">eFrogs Attestation</h2>
      <p>
        eFrogs Attestation lets holders of the eFrogs NFT collection record an
        on-chain proof of ownership on Linea using the Verax Attestation
        Registry. The record shows what the wallet held when the attestation was
        issued; it does not track later transfers.
      </p>
      <p>
        It is for eFrogs holders who want a proof that other apps can verify
        without asking them to sign a new message. It does not move your NFTs or
        give the app approval to transfer them.
      </p>
      <h2>How it works</h2>
      <ol>
        <li>Connect an EVM wallet and select Linea or Linea Sepolia.</li>
        <li>
          The app reads the wallet’s eFrogs balance on the selected network.
        </li>
        <li>
          If the wallet holds an eFrog, sign one <code>attest</code> transaction
          to the Verax portal. The attestation is valid for 30 days and costs
          0.0001 ETH plus network gas.
        </li>
      </ol>
      <h2>FAQ</h2>
      <dl>
        <dt>What is an attestation?</dt>
        <dd>
          An attestation is a public record linked to a wallet address. Here it
          records the collection and the number of eFrogs held at issuance.
        </dd>
        <dt>What is Verax?</dt>
        <dd>
          Verax is an on-chain registry where apps can publish and read
          attestations. A portal defines how this app issues its records.
        </dd>
        <dt>What does it cost?</dt>
        <dd>
          The portal charges 0.0001 ETH per attestation. Your wallet shows the
          additional gas cost before you sign.
        </dd>
        <dt>Which networks are supported?</dt>
        <dd>
          Linea mainnet is for real eFrogs. Linea Sepolia is a test network;
          records issued there are separate from mainnet records.
        </dd>
        <dt>How do I verify a record?</dt>
        <dd>
          Open the Verax Explorer link shown after confirmation, or browse the{' '}
          <a href="https://explorer.ver.ax/linea/portals/0x5f47bCeB43B8114cf85d3Ac50e9850164dE2984e">
            Linea portal
          </a>
          . Check the subject address, the recorded balance and the expiry date.
        </dd>
        <dt>Is the source code open?</dt>
        <dd>
          Yes. The{' '}
          <a href="https://github.com/alainncls/efrogs-attestation">
            GitHub repository
          </a>{' '}
          contains the frontend and portal contracts.
        </dd>
      </dl>
    </section>
  );
}
