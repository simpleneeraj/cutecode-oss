"use client";

import dynamic from "next/dynamic";

export const LazySiteSearchDialog = dynamic(() => import("./search-dialog").then((module) => module.SiteSearchDialog));
