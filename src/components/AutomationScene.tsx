import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n/getDictionary";
import type { AutomationView } from "@/lib/view";

type Labels = Dictionary["automation"]["scene"];

/**
 * Los dibujos que se mueven. En reposo ensenian el final, asi que sin movimiento
 * tambien se entienden. Son una ilustracion: no llevan ningun dato real.
 */
export function AutomationScene({ id, labels }: { id: AutomationView["id"]; labels: Labels }) {
  return id === "catalogue" ? <CatalogueScene labels={labels} /> : <ReportScene labels={labels} />;
}

const turn = (index: number) => ({ "--i": index }) as CSSProperties;

/** A que tabla va cada hoja: llegan mezcladas a proposito. */
const SHEETS = [0, 2, 1, 1, 0, 2];
const TABLE_Y = [28, 126, 224];

function CatalogueScene({ labels }: { labels: Labels }) {
  return (
    <svg className="scene" viewBox="0 0 480 320" aria-hidden="true">
      <text x="24" y="20">{labels.sheets}</text>
      {SHEETS.map((table, index) => {
        const x = 24 + (index % 2) * 72;
        const y = 36 + Math.floor(index / 2) * 96;
        return (
          <g key={index}>
            <rect className="scene__slot" x={x} y={y} width="58" height="76" rx="9" />
            <g className="scene__sheet" style={{ ...turn(index), "--dx": `${204 - x}px`, "--dy": `${132 - y}px` } as CSSProperties}>
              <rect className="scene__card" x={x} y={y} width="58" height="76" rx="9" />
              <rect className={`scene__kind scene__kind--${table}`} x={x + 9} y={y + 11} width="24" height="9" rx="4.5" />
              <path className="scene__ink" d={`M${x + 11} ${y + 34}h36M${x + 11} ${y + 46}h28M${x + 11} ${y + 58}h33`} />
            </g>
          </g>
        );
      })}
      <path className="scene__wire" d="M164 170H186M282 170H304" />
      <rect className="scene__core" x="186" y="122" width="96" height="96" rx="24" />
      <text className="scene__on" x="234" y="166" textAnchor="middle">{labels.ai}</text>
      <text className="scene__on scene__small" x="234" y="185" textAnchor="middle">{labels.reads}</text>
      {TABLE_Y.map((y, table) => (
        <g key={y}>
          <text x="312" y={y - 8}>{labels.tables[table]}</text>
          <rect className="scene__card" x="308" y={y} width="156" height="72" rx="12" />
          <path className="scene__rule" d={`M308 ${y + 20}h156`} />
          <rect className={`scene__kind scene__kind--${table}`} x="318" y={y + 7} width="24" height="7" rx="3.5" />
          {SHEETS.map((target, index) => {
            if (target !== table) return null;
            const row = SHEETS.slice(0, index).filter((item) => item === table).length;
            return (
              <g key={index} className="scene__row" style={turn(index)}>
                <rect className={`scene__fill scene__fill--${table}`} x="316" y={y + 27 + row * 21} width="140" height="16" rx="6" />
                <path className="scene__ink" d={`M326 ${y + 35 + row * 21}h34M376 ${y + 35 + row * 21}h22M414 ${y + 35 + row * 21}h28`} />
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

const SOURCE_Y = [40, 134, 228];
const HOURS = [82, 58, 70];

function ReportScene({ labels }: { labels: Labels }) {
  return (
    <svg className="scene" viewBox="0 0 480 320" aria-hidden="true">
      <text x="20" y="24">{labels.files}</text>
      {SOURCE_Y.map((y, index) => (
        <g key={y}>
          <path className="scene__wire" data-late={index === 2} d={`M108 ${y + 36}C146 ${y + 36} 132 104 168 104`} />
          <rect className="scene__slot" x="20" y={y} width="88" height="72" rx="14" />
          <g className="scene__source" data-late={index === 2}>
            <rect className="scene__card" x="20" y={y} width="88" height="72" rx="14" />
            <text x="64" y={y + 30} textAnchor="middle">{labels.sources[index]}</text>
            <path className="scene__ink" d={`M38 ${y + 46}h52M38 ${y + 56}h34`} />
          </g>
        </g>
      ))}
      <rect className="scene__core" x="168" y="64" width="112" height="80" rx="20" />
      <text className="scene__on" x="224" y="101" textAnchor="middle">{labels.ai}</text>
      <text className="scene__on scene__small" x="224" y="120" textAnchor="middle">{labels.sorts}</text>
      <path className="scene__wire" d="M224 144V196" />
      <rect className="scene__card" x="168" y="196" width="112" height="80" rx="20" />
      <text x="224" y="233" textAnchor="middle">{labels.rules}</text>
      <text className="scene__small" x="224" y="252" textAnchor="middle">{labels.counts}</text>
      <path className="scene__wire" d="M280 236C304 236 296 170 320 170" />
      <rect className="scene__card" x="320" y="40" width="144" height="260" rx="16" />
      <text x="336" y="68">{labels.report}</text>
      <path className="scene__rule" d="M320 84h144M336 226h112" />
      {HOURS.map((width, index) => (
        <g key={width} className="scene__line" data-late={index === 2} style={turn(index)}>
          <path className="scene__ink" d={`M338 ${106 + index * 40}h30`} />
          <rect className="scene__bar" x="336" y={114 + index * 40} width={width + 30} height="12" rx="6" />
        </g>
      ))}
      <g className="scene__status scene__status--missing">
        <rect className="scene__slot" x="332" y="244" width="120" height="36" rx="18" />
        <text className="scene__small" x="392" y="266" textAnchor="middle">{labels.missing}</text>
      </g>
      <g className="scene__status scene__status--done">
        <rect className="scene__core" x="332" y="244" width="120" height="36" rx="18" />
        <text className="scene__on scene__small" x="392" y="266" textAnchor="middle">{labels.done}</text>
      </g>
    </svg>
  );
}
