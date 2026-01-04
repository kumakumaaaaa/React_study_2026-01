import React from "react";

export function Toc({ title, items }) {
  return (
    <div className="toc">
      <div>{title}</div>
      <ol>
        {items.map((item) => (
          <li>
            <a href={`#${item.id}`}> {item.title}</a>
          </li>
        ))}
      </ol>
    </div>
  );
}
