import clsx from "clsx";
import React, { useState } from "react";
import { createRoot } from "react-dom/client";

export default function App() {
  // 👇 useStateを使って、タブの状態を管理しよう

  return (
    <div className="tab" role="tab">
      <div className="tab-list" role="tablist">
        <button>タブ1</button>
        <button>タブ2</button>
        <button>タブ3</button>
      </div>
      <div className="tab-panel">ここにタブ1のコンテンツが入ります。</div>
      <div className="tab-panel">ここにタブ2のコンテンツが入ります。</div>
      <div className="tab-panel">ここにタブ3のコンテンツが入ります。</div>
    </div>
  );
}

export const root = createRoot(document.getElementById("root"));
root.render(<App />);
