import React from "react";
import s from "./Container.module.css";

export default function Container({ children }: { children: React.ReactNode }) {
  return <div className={s.container}>{children}</div>;
}
