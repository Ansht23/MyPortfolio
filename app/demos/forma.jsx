"use client";
import { useState } from "react";
import { ShoppingBag } from "lucide-react";
const catalog = [
  ["Solstice", 35, "#ee542a", "#24232a", "#f5e6ca"],
  ["Tide", 48, "#33429b", "#c1d7ec", "#f7f4ea"],
  ["Orchard", 32, "#202f24", "#e5df74", "#90a785"],
];
export default function Forma({ useData }) {
  const [bag, set] = useData([0, 0, 0]);
  const [view, show] = useState("shop");
  const count = bag.reduce((a, b) => a + b, 0);
  const adjust = (i, n) =>
    set(bag.map((x, j) => (j === i ? Math.max(0, x + n) : x)));
  return (
    <section className="demo forma">
      <header>
        Forma®
        <button onClick={() => show(view === "shop" ? "bag" : "shop")}>
          {view === "shop" ? (
            <>
              <ShoppingBag size={16} /> Bag ({count})
            </>
          ) : (
            "Shop prints"
          )}
        </button>
      </header>
      {view === "shop" ? (
        <>
          <h3>Art prints</h3>
          <div className="prints">
            {catalog.map(([name, price, a, b, c], i) => (
              <article key={name}>
                <svg viewBox="0 0 150 190" style={{ background: c }}>
                  <circle cx="75" cy="65" r="48" fill={a} />
                  {Array.from({ length: 10 }, (_, j) => (
                    <path
                      key={j}
                      stroke={b}
                      strokeWidth="6"
                      fill="none"
                      d={
                        "M0 " +
                        (80 + j * 9) +
                        " q40 " +
                        [70, -70, 120][i] +
                        " 75 0 t75 0"
                      }
                    />
                  ))}
                </svg>
                {name} · ${price}
                <button onClick={() => adjust(i, 1)}>
                  + Add{bag[i] ? " (" + bag[i] + ")" : ""}
                </button>
              </article>
            ))}
          </div>
        </>
      ) : view === "done" ? (
        <h3>Demo order confirmed.</h3>
      ) : (
        <>
          <h3>Your bag</h3>
          {!count ? (
            "Your bag is empty."
          ) : (
            <>
              {catalog.map(
                ([name, price], i) =>
                  bag[i] > 0 && (
                    <footer key={name}>
                      <span>
                        {name} · ${price * bag[i]}
                      </span>
                      <button
                        aria-label={"Remove " + name}
                        onClick={() => adjust(i, -1)}
                      >
                        −
                      </button>
                      {bag[i]}
                      <button
                        aria-label={"Add " + name}
                        onClick={() => adjust(i, 1)}
                      >
                        +
                      </button>
                    </footer>
                  ),
              )}
              <button
                onClick={() => {
                  set([0, 0, 0]);
                  show("done");
                }}
              >
                Demo checkout · $
                {bag.reduce((s, n, i) => s + n * catalog[i][1], 0)}
              </button>
            </>
          )}
        </>
      )}
    </section>
  );
}
