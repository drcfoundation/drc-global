import * as React from "react";
import { Language } from "../../../../types/language";
import PageHeading from "../../modules/page-heading/page-heading";
import Container from "../../ui-library/container/container";
import { grid } from "../../ui-library/design-tokens/grid";
import MarginBox from "../../ui-library/margin-box/margin-box";
import LinksSection from "../../ui-library/links-section/links-section";
import { ecosystemResourceLinks } from "../../../data/resource-link-sections";
import LogoDivider from "./logo-divider/logo-divider";

const headings = {
  ecosystem: {
    en: "Ecosystem Resources",
    zh: "Ecosystem Resources",
  },
  media: {
    en: "Press and Media",
    zh: "媒体 - 新闻",
  },
  information: {
    en: "Information and Media",
    zh: "信息媒体",
  },
};

interface ResourcesProps {
  lang?: Language;
}

const Resources: React.FC<ResourcesProps> = ({ lang = "en" }) => {
  return (
    <Container>
      <MarginBox
        margin={{ desktop: { bottom: grid(5) }, mobile: { bottom: grid(4) } }}
      >
        <PageHeading />
      </MarginBox>

      <LogoDivider />

      <MarginBox margin={{ bottom: grid(3) }}>
        <LinksSection
          heading={headings.ecosystem[lang]}
          links={ecosystemResourceLinks}
        />
      </MarginBox>

      {/* <MarginBox margin={{ bottom: grid(3) }}>
        <LinksSection heading={headings.media[lang]} links={mediaPostLinks} />
      </MarginBox> */}
    </Container>
  );
};

export default Resources;
