import { memo } from 'react';
import './Footer.css';
import LogoGitHub from '../assets/icons/github.svg';
import XLogo from '../assets/icons/x.svg';
import LogoVerax from '../assets/icons/verax.svg';

function Footer() {
  return (
    <footer className="footer">
      <a
        href="https://github.com/alainncls/efrogs-attestation"
        rel="me noopener noreferrer"
        target="_blank"
        aria-label="Source on GitHub"
      >
        <img src={LogoGitHub} alt="" className="svg-white" aria-hidden="true" />
      </a>
      <a
        href="https://x.com/Alain_Ncls"
        rel="me noopener noreferrer"
        target="_blank"
        aria-label="@Alain_Ncls on X"
      >
        <img src={XLogo} alt="" className="svg-white" aria-hidden="true" />
      </a>
      <a
        href="https://www.ver.ax"
        rel="nofollow noopener noreferrer"
        target="_blank"
        aria-label="Verax"
      >
        <img src={LogoVerax} alt="" aria-hidden="true" />
      </a>
      <nav aria-label="Related projects" className="footer-links">
        <a href="https://alainnicolas.fr/en/projects/efrogs-attestation/">
          About this project
        </a>
        <a href="https://alainnicolas.fr/en/blog/attest-nfts-efrogs-linea-verax/">
          How it was built
        </a>
        <a href="https://alainnicolas.fr/en/">Alain Nicolas</a>
        <a href="https://alainnicolas.fr/discord/">Discord Attestation</a>
        <a href="https://alainnicolas.fr/effortprint/">Effortprint</a>
      </nav>
    </footer>
  );
}

export default memo(Footer);
