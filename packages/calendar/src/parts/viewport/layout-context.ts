import { createContext } from "react";

import type { CalendarLayout } from "./layout";

export const CalendarLayoutContext = createContext<CalendarLayout | null>(null);
