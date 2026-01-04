import React from "react";
import { createRoot } from "react-dom/client";

function Card({ title, children, hasNew }) {
  return (
    <div className="card">
      <div className="card-title">{title}</div>
      <div className="card-content">{children}</div>
      <div className="card-meta">
        <div className="card-date">2030/01/01</div>
        {hasNew && <span className="card-new">NEW</span>}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div>
      {/* Fragmentを使って、タイトルに改行を追加してください */}
      <Card hasNew title="Reactとは。なぜReactを使うのか？">
        この記事では、Reactの魅力や特徴、使い方を解説します。
      </Card>
      {/* Fragmentを使って、タイトルに改行を追加してください */}
      <Card title="ReactとVueの違い。どっちを使うべき？">
        この記事では、ReactとVueの違いについて解説します。
      </Card>
    </div>
  );
}

export const root = createRoot(document.getElementById("root"));
root.render(<App />);
