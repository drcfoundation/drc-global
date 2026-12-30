import { Interpolation } from "@emotion/core";
import { Theme } from "../../../../types/theme";
import { Colors } from "../../ui-library/design-tokens/colors";
import { grid } from "../../ui-library/design-tokens/grid";
import { Device } from "../../ui-library/design-tokens/media-queries";

const root = (theme: Theme): Interpolation => ({
  position: "relative",
  color: Colors.White,
  backgroundColor: theme.headerFooterBackground,
  paddingTop: grid(3),
  paddingBottom: grid(3),

  [Device.Desktop]: {
    paddingTop: grid(1.5),
    paddingBottom: grid(1.5),
  },
});

const darkModeToggle: Interpolation = {
  position: "absolute",
  right: grid(1),
  bottom: grid(1),

  [Device.DesktopTablet]: {
    display: "none",
  },
};

const styles = {
  root,
  darkModeToggle,
};

export default styles;
