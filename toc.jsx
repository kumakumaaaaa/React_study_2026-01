import React from "react";

export function Toc({ title, items }) {
  return (
    <div className="toc">
      <div>{title}</div>
      <ol>
        {items.map(({ id, title }) => (
          <li key={id}>
            <a href={`#${id}`}>{title}</a>
          </li>
        ))}
      </ol>
    </div>
  );
}
