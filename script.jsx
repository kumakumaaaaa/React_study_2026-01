import React from "react";
import { createRoot } from "react-dom/client";

import { Toc } from "./toc";

const titles = [
  { id: "id-1", title: "Reactとは" },
  { id: "id-2", title: "JSXとは" },
  { id: "id-3", title: "仮想DOMとは" },
  { id: "id-4", title: "コンポーネントとは" },
  { id: "id-5", title: "propsとは" },
  { id: "id-9", title: "stateとは" },
];

export default function App() {
  return <Toc items={titles} title="目次" />;
}

export const root = createRoot(document.getElementById("root"));
root.render(<App />);
