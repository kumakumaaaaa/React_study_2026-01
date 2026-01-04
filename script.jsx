import clsx from "clsx";
import React, { useState } from "react";
import { createRoot } from "react-dom/client";

export default function App() {
  // 👇 useStateを使って、タブの状態を管理しよう
  const [selectTab, setSelectTab] = useState(0);

  return (
    <div className="tab" role="tab">
      <div className="tab-list" role="tablist">
        <button
          className={clsx({ active: selectTab === 0 })}
          onClick={() => setSelectTab(0)}
        >
          タブ1
        </button>
        <button
          className={clsx({ active: selectTab === 1 })}
          onClick={() => setSelectTab(1)}
        >
          タブ2
        </button>
        <button
          className={clsx({ active: selectTab === 2 })}
          onClick={() => setSelectTab(2)}
        >
          タブ3
        </button>
      </div>
      {selectTab === 0 && (
        <div className="tab-panel">ここにタブ1のコンテンツが入ります。</div>
      )}
      {selectTab === 1 && (
        <div className="tab-panel">ここにタブ2のコンテンツが入ります。</div>
      )}
      {selectTab === 2 && (
        <div className="tab-panel">ここにタブ3のコンテンツが入ります。</div>
      )}
    </div>
  );
}

export const root = createRoot(document.getElementById("root"));
root.render(<App />);
