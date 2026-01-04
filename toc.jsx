import React from "react";

export function Toc({ title, items }) {
  return (
    <div className="toc">
      <div>{title}</div>
      <ol>
        {/* 
            ここにリストを表示してください。
            リンクのhrefは`#${id}`の形にしてください
        */}
      </ol>
    </div>
  );
}
