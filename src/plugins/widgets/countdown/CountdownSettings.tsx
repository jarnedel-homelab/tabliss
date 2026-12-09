import React, { FC } from "react";

import { Props, defaultData } from "./types";

const CountdownSettings: FC<Props> = ({ data = defaultData, setData }) => (
  <div className="CountdownSettings">
    <label>
      Date
      <input
        type="date"
        value={data.date}
        onChange={(event) => setData({ ...data, date: event.target.value })}
      />
    </label>

    <label>
      Message
      <input
        type="text"
        value={data.message}
        onChange={(event) => setData({ ...data, message: event.target.value })}
      />
    </label>
    <p className="info">Use {"{days}"} where the number of days should go.</p>

    <label>
      Message on the day
      <input
        type="text"
        value={data.doneMessage}
        onChange={(event) =>
          setData({ ...data, doneMessage: event.target.value })
        }
      />
    </label>
  </div>
);

export default CountdownSettings;
