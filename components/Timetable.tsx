"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { CLASS_FILTERS, DAYS, SLOTS, TIMETABLE } from "@/lib/data";

export default function Timetable() {
  const [f, setF] = useState("All");
  return (
    <div className="tt">
      <div className="chips" role="group" aria-label="Filter classes">
        {CLASS_FILTERS.map((c) => (
          <button key={c} className={`chip${f === c ? " is-on" : ""}`} aria-pressed={f === c} onClick={() => setF(c)}>
            {f === c && <motion.span layoutId="chip-bg" className="chip-bg" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span className="chip-t">{c}</span>
          </button>
        ))}
      </div>
      <ul className="tt-days" aria-label="Weekly class timetable">
        {DAYS.map((d) => (
          <li key={d}>
            <b>{d}</b>
            <div>
              {TIMETABLE[d].map((s) => (
                <span key={s.time} className={`tt-pill${f !== "All" && f !== s.name ? " dim" : ""}`}>
                  {s.name} <small>{s.time}</small>
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <div className="tt-grid" role="table" aria-label="Weekly class timetable">
        <div className="tt-row tt-head" role="row">
          <span role="columnheader" className="tt-time">Time</span>
          {DAYS.map((d) => (
            <span role="columnheader" key={d}>{d}</span>
          ))}
        </div>
        {SLOTS.map((slot) => (
          <div className="tt-row" role="row" key={slot}>
            <span role="rowheader" className="tt-time">{slot}</span>
            {DAYS.map((d) => {
              const s = TIMETABLE[d].find((x) => x.time === slot);
              const dim = s && f !== "All" && f !== s.name;
              return (
                <span role="cell" key={d} className={`tt-cell${s ? " has" : ""}${dim ? " dim" : ""}`}>
                  {s ? (
                    <>
                      <b>{s.name}</b>
                      <small>{s.time} to {s.end}</small>
                    </>
                  ) : null}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
