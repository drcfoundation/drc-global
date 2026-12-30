import * as React from "react";
import { Language } from "../../../../types/language";

import DarkModeAngLanguageToggle from "../dark-mode-and-language-toggle/dark-mode-and-language-toggle";
import styles from "./footer.styles";

interface FooterProps {
  lang?: Language;
}

const Footer: React.FC<FooterProps> = ({ lang }) => {
  return (
    <footer css={styles.root}>
      <div css={styles.darkModeToggle}>
        <DarkModeAngLanguageToggle currentLang={lang} />
      </div>
    </footer>
  );
};

export default Footer;
