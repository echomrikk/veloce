import React, { useState as use, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
function saved(key, initial) {
  const [v, set] = use(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {}
  }, [v]);
  return [v, set];
}
createRoot(document.getElementById("root")).render(<App />);
import {
  ArrowUpRight,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Heart,
  X,
} from "lucide-react";
const cars = [
  [9, "Porsche", "Panamera", 2020, 84900, "Sport saloon"],
  [15, "Ferrari", "488 GTB", 2018, 247000, "Coupé"],
  [10, "BMW", "3 Series", 2019, 32900, "Saloon"],
  [11, "Tesla", "Roadster", 2027, 200000, "Concept"],
  [12, "Chevrolet", "Camaro", 2021, 42750, "Coupé"],
  [13, "Ford", "Mustang", 2020, 48500, "Coupé"],
];
const price = (p) => "$" + p.toLocaleString("en-US");
function App() {
  const [active, set] = use(0),
    [marks, save] = saved("veloce.saved", []),
    [fav, filter] = use(false),
    [brand, pick] = use(""),
    [max, budget] = use(300000),
    [detail, show] = use(null),
    [done, confirm] = use("");
  const [id, make, model, year, cost, body] = cars[active],
    visible = cars.filter(
      ([i, m, n, y, p]) =>
        (!fav || marks.includes(i)) && (!brand || brand === m) && p <= max,
    );
  function open(c) {
    confirm("");
    show(c);
  }
  function move(n) {
    set((active + n + cars.length) % cars.length);
  }
  const today = new Date(),
    date = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
  return (
    <>
      <header>
        <img key={id} src={"img/" + id + ".jpg"} alt={make + " " + model} />
        <nav>
          <b>V E L O C E</b>
          <a href="#cars" onClick={() => filter(false)}>
            Collection
          </a>
          <a href="#cars" onClick={() => filter(true)}>
            <Heart size={16} /> Saved ({marks.length})
          </a>
        </nav>
        <section key={model}>
          <small>0{active + 1}　 /　 FEATURED COLLECTION</small>
          <h1>
            {make}
            <br />
            <i>{model}</i>
          </h1>
          <button onClick={() => open(cars[active])} className="gold">
            Discover vehicle <ArrowUpRight size={18} />
          </button>
        </section>
        <nav>
          <a href="#cars">
            <ArrowDown size={17} />　 Explore collection
          </a>
          <button aria-label="Previous vehicle" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next vehicle" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </nav>
      </header>
      <main id="cars">
        <small>THE SHOWROOM　 /　 0{visible.length}</small>
        <h2>{fav ? "Your shortlist" : "Our collection"}</h2>
        <nav>
          <select
            aria-label="Brand"
            value={brand}
            onChange={(e) => pick(e.target.value)}
          >
            <option value="">All makes</option>
            {cars.map((c) => (
              <option key={c[0]}>{c[1]}</option>
            ))}
          </select>
          <select
            aria-label="Budget"
            value={max}
            onChange={(e) => budget(+e.target.value)}
          >
            {[300000, 50000, 100000, 225000].map((p) => (
              <option key={p} value={p}>
                {p === 300000 ? "All prices" : "Up to " + price(p)}
              </option>
            ))}
          </select>
          <button onClick={() => filter(!fav)}>
            <Heart size={16} fill={fav ? "currentColor" : "none"} /> Saved
          </button>
        </nav>
        <article>
          {visible.map((c) => {
            const [i, m, n, y, p] = c,
              marked = marks.includes(i);
            return (
              <div key={i}>
                <button className="card" onClick={() => open(c)}>
                  <img alt="" src={"img/" + i + ".jpg"} />
                  <small>
                    {y}　 /　 {c[5]}
                  </small>
                  <h3>
                    {m} {n}
                  </h3>
                  {price(p)} <ArrowUpRight size={18} />
                </button>
                <button
                  className="heart"
                  aria-label={"Save " + n}
                  aria-pressed={marked}
                  onClick={() =>
                    save(marked ? marks.filter((v) => v !== i) : [...marks, i])
                  }
                >
                  <Heart fill={marked ? "currentColor" : "none"} />
                </button>
              </div>
            );
          })}
        </article>
        {!visible.length && (
          <button
            className="gold"
            onClick={() => {
              pick("");
              filter(false);
              budget(300000);
            }}
          >
            Show all vehicles
          </button>
        )}
        <footer>
          Veloce　 /　 Concept showroom · Illustrative vehicle details and
          prices
        </footer>
      </main>
      {detail && (
        <div className="back" onClick={() => show(null)}>
          <aside role="dialog" onClick={(e) => e.stopPropagation()}>
            <button
              className="heart"
              aria-label="Close"
              onClick={() => show(null)}
            >
              <X />
            </button>
            <img alt="" src={"img/" + detail[0] + ".jpg"} />
            <section>
              <small>
                {detail[3]}　 /　 {detail[5]}
              </small>
              <h3>
                {detail[1]} {detail[2]} · {price(detail[4])}
              </h3>
              {done ? (
                <p>Demo visit planned for {done}. No request was sent.</p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    confirm(e.target.day.value + " at " + e.target.hour.value);
                  }}
                >
                  Plan a showroom visit · Demo
                  <input
                    type="date"
                    name="day"
                    aria-label="Date"
                    min={date}
                    required
                  />
                  <select name="hour" aria-label="Time">
                    {["10:00", "13:30", "16:00"].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                  <button className="gold">Confirm demo visit</button>
                </form>
              )}
            </section>
          </aside>
        </div>
      )}
    </>
  );
}
