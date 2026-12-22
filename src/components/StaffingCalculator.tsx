import { useState } from "react";
import {
  ArrowCounterClockwiseIcon,
  MinusIcon,
  PlusIcon,
  InfoIcon,
} from "@phosphor-icons/react";
import { assumptions } from "../data";
import { format, staffing } from "../model";

const statuses = { deficit: "Дефицит", balance: "Баланс", reserve: "Резерв" };

export default function StaffingCalculator() {
  const [managers, setManagers] = useState(7);
  const model = staffing(managers);
  return (
    <section
      className="panel staffing-panel"
      id="staffing"
      aria-labelledby="staffing-title"
    >
      <div className="panel-heading">
        <div>
          <h2 id="staffing-title">Расчёт штата</h2>
        </div>
      </div>
      <dl className="staffing-baseline">
        <div>
          <dt>Менеджеров в смене</dt>
          <dd>{model.requiredShift}</dd>
        </div>
        <div>
          <dt>Штат при графике 5/2</dt>
          <dd>{model.baseline}</dd>
        </div>
        <div>
          <dt>С резервом {assumptions.reserve * 100}%</dt>
          <dd>{model.withReserve}</dd>
        </div>
      </dl>
      <p className="reserve-assumption">
        Резерв {assumptions.reserve * 100}% — допущение для планирования.
      </p>
      <div className="staffing-grid">
        <div className="staffing-controls">
          <div className="slider-heading">
            <label htmlFor="managers">Менеджеров в смене</label>
            <div className="stepper">
              <button
                aria-label="Уменьшить число менеджеров"
                disabled={managers === 2}
                onClick={() => setManagers((n) => n - 1)}
              >
                <MinusIcon />
              </button>
              <output htmlFor="managers" data-testid="manager-count">
                {managers}
              </output>
              <button
                aria-label="Увеличить число менеджеров"
                disabled={managers === 14}
                onClick={() => setManagers((n) => n + 1)}
              >
                <PlusIcon />
              </button>
            </div>
          </div>
          <input
            id="managers"
            type="range"
            min="2"
            max="14"
            step="1"
            value={managers}
            onChange={(event) => setManagers(Number(event.target.value))}
            aria-describedby="model-assumptions"
          />
          <div className="slider-limits">
            <span>2 человека</span>
            <span>14 человек</span>
          </div>
          <div className="scenario-buttons" aria-label="Сценарии смены">
            {[6, 7, 9].map((n) => (
              <button
                key={n}
                onClick={() => setManagers(n)}
                aria-pressed={managers === n}
              >
                {n} в смене{" "}
                <span>
                  {n === 7 ? "минимум" : n === 6 ? "дефицит" : "с запасом"}
                </span>
              </button>
            ))}
          </div>
          <p className="model-assumptions" id="model-assumptions">
            <InfoIcon size={15} />
            {assumptions.workload} полезных ч/день ÷ {assumptions.usefulHours} ч
            на менеджера. Текущая нагрузка; не зависит от выбранного месяца.
          </p>
          <button className="reset-button" onClick={() => setManagers(7)}>
            <ArrowCounterClockwiseIcon size={14} /> Сбросить сценарий
          </button>
        </div>
        <div
          className="scenario-result"
          aria-live="polite"
          aria-atomic="true"
          data-testid="scenario-result"
        >
          <div className="result-top">
            <span>Нагрузка на менеджера</span>
            <span
              className={`status ${model.status}`}
              data-testid="capacity-status"
            >
              <i />
              {statuses[model.status]}
            </span>
          </div>
          <div className="load-value">
            <strong data-testid="hours-per-person">
              {format(model.hoursPerPerson, 2)}
            </strong>
            <span> / {assumptions.usefulHours} ч в день</span>
          </div>
          <div className="utilization-label">
            <span>Загрузка</span>
            <strong data-testid="utilization">
              {format(model.utilization * 100, 1)}%
            </strong>
          </div>
          <div className="utilization-track">
            <span
              className={model.status}
              style={{ transform: `scaleX(${Math.min(model.utilization, 1)})` }}
            />
          </div>
          <p className="capacity-message" data-testid="capacity-message">
            {model.gap < 0
              ? `Не хватает ${format(-model.gap)} ч полезной работы в день.`
              : `Запас мощности: ${format(model.gap)} ч полезной работы в день.`}{" "}
          </p>
          <div className="scenario-bottom">
            <span>Для такой смены при 5/2</span>
            <strong>{model.scenarioHeadcount} человек в штате</strong>
          </div>
          <p className="threshold-note">
            Дефицит: &gt;100% · баланс: 80–100% · резерв: &lt;80%
          </p>
        </div>
      </div>
    </section>
  );
}
