import { useState } from "react";

declare const __PORTFOLIO_CHANGES__: Record<string, number>;
const counts = __PORTFOLIO_CHANGES__;
const last = Object.keys(counts).sort().pop();
const end = new Date(last ?? 0);
const formatter = new Intl.DateTimeFormat("es-ES", { day:"numeric", month:"long", timeZone:"UTC" });
const months = ["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
const days = Array.from({length: 26 * 7}, (_, index) => {
  const date = new Date(end);
  date.setUTCDate(end.getUTCDate() - (end.getUTCDay()+6)%7 - 25*7 + index);
  const key = date.toISOString().slice(0,10);
  const count = counts[key] ?? 0;
  return { key, count, month: date.getUTCDate() <= 7 && index%7 === 0 ? months[date.getUTCMonth()] : "",
    label: formatter.format(date) + " · " + count + (count === 1 ? " cambio" : " cambios") };
});

export function ProjectActivity() {
  const [detail, setDetail] = useState("");
  if (!last) return null;
  return (
    <figure className="project-activity" onPointerLeave={() => setDetail("")} onBlur={() => setDetail("")}>
      <figcaption>{detail || "Actividad del portfolio"}</figcaption>
      <div className="activity-days">
        {days.map(({key,count,month,label}) => (
          <button key={key} type="button" disabled={key > last} tabIndex={count ? 0 : -1}
            aria-label={label} data-month={month}
            data-level={Math.min(4, Math.ceil(Math.log2(count+1)))}
            onPointerEnter={() => setDetail(label)} onFocus={() => setDetail(label)}
            onClick={() => setDetail(label)} />
        ))}
      </div>
    </figure>
  );
}
