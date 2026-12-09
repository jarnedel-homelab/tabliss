import { Config } from "../../types";
import Countdown from "./Countdown";
import CountdownSettings from "./CountdownSettings";

const config: Config = {
  key: "widget/countdown",
  name: "Countdown",
  description: "Count down the days to something.",
  dashboardComponent: Countdown,
  settingsComponent: CountdownSettings,
};

export default config;
