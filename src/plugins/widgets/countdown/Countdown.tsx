import React, { FC } from "react";

import { useTime } from "../../../hooks";
import { daysUntil, formatMessage } from "./countdown";
import { Props, defaultData } from "./types";

const Countdown: FC<Props> = ({ data = defaultData }) => {
  const time = useTime();
  const days = daysUntil(data.date, time);

  let text: string;
  if (days === null) {
    text = "Pick a date in the Countdown settings";
  } else if (days > 0) {
    text = formatMessage(data.message, days);
  } else {
    text = formatMessage(data.doneMessage, days);
  }

  return (
    <div className="Countdown">
      <h3 style={{ whiteSpace: "pre" }}>{text}</h3>
    </div>
  );
};

export default Countdown;
