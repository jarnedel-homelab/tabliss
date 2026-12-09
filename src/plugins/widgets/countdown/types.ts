import { API } from "../../types";

type Data = {
  /** Target day as `yyyy-MM-dd`. Empty until the user picks one. */
  date: string;
  /** Shown before the day arrives. `{days}` is replaced with the count. */
  message: string;
  /** Shown on the day itself and after it. */
  doneMessage: string;
};

export type Props = API<Data>;

export const defaultData: Data = {
  date: "",
  message: "{days} days to go",
  doneMessage: "Today's the day!",
};
