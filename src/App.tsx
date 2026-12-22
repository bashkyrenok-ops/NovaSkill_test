import { useRef, useState } from "react";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  CalendarBlankIcon,
  ClockIcon,
  LightningIcon,
  ArrowUpIcon,
} from "@phosphor-icons/react";
import { periods, funnels, source, type Cohort } from "./data";
import { format, growth } from "./model";
import LeadChart from "./components/LeadChart";
import StaffingCalculator from "./components/StaffingCalculator";
import Recommendation from "./components/Recommendation";

function Brand() {
  return (
    <a
      className="brand"
      href="#overview"
      aria-label="NovaSkill — начало отчёта"
    >
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <path d="M3 23V5h5l12 12V5h5v18h-5L8 11v12z" fill="currentColor" />
      </svg>
      NovaSkill<span className="brand-dot">.</span>
    </a>
  );
}

export default function App() {
  const [periodIndex, setPeriodIndex] = useState(2);
  const [cohort, setCohort] = useState<Cohort>("warm");
  const [recommendationOpen, setRecommendationOpen] = useState(false);
  const recommendationRef = useRef<HTMLDivElement>(null);
  const period = periods[periodIndex];
  const warmGrowth = growth(period.warm, periods[0].warm);
  const hotGrowth = growth(period.hot, periods[0].hot);
  const currentFunnel = funnels[cohort];
  const [startHour, startMinute] = source.eveningStart.split(":").map(Number);
  const [endHour, endMinute] = source.eveningEnd.split(":").map(Number);
  const eveningStart = startHour + startMinute / 60;
  const eveningDuration = endHour + endMinute / 60 - eveningStart;
  function showRecommendation() {
    setRecommendationOpen(true);
    requestAnimationFrame(() => {
      recommendationRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
        block: "start",
      });
      recommendationRef.current
        ?.querySelector<HTMLButtonElement>(".recommendation-trigger")
        ?.focus({ preventScroll: true });
    });
  }
  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к отчёту
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav aria-label="Разделы отчёта">
            <a href="#overview">Обзор</a>
            <a href="#staffing">Расчёт команды</a>
          </nav>
          <span className="report-date">
            <CalendarBlankIcon size={16} /> Июнь — август {source.year}
          </span>
        </div>
      </header>
      <main id="main" className="report-container">
        <div className="page-heading" id="overview">
          <h1>Собственный отдел продаж</h1>
        </div>
        <section className="executive-summary" aria-label="Ключевой вывод">
          <div className="decision-copy">
            <div>
              <h2>Перейти к собственной команде</h2>
              <p>Сохранить подрядчика на период перехода и пиковых запусков.</p>
            </div>
          </div>
          <button className="primary-button" onClick={showRecommendation}>
            Показать рекомендацию <ArrowUpRightIcon size={17} />
          </button>
        </section>

        <div className="report-grid summary-grid">
          <section
            className="panel metrics-section"
            aria-labelledby="metrics-title"
          >
            <div className="metrics-toolbar">
              <h2 id="metrics-title">Контакты и заявки</h2>
              <div
                className="segmented months"
                role="group"
                aria-label="Период отчёта"
              >
                {periods.map((item, index) => (
                  <button
                    key={item.id}
                    aria-pressed={periodIndex === index}
                    onClick={() => setPeriodIndex(index)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="metrics-row" aria-live="polite">
              <div className="metric">
                <span className="metric-label">
                  Тёплые контакты <span>/ день</span>
                </span>
                <strong data-testid="warm-kpi">{period.warm}</strong>
                <span className="metric-note">
                  {periodIndex === 0 ? (
                    "Начало периода наблюдений"
                  ) : (
                    <>
                      <ArrowUpIcon size={12} /> +{format(warmGrowth!, 1)}%{" "}
                      <span>к июню</span>
                    </>
                  )}
                </span>
              </div>
              <div className="metric">
                <span className="metric-label">
                  Горячие заявки <span>/ день</span>
                </span>
                <strong data-testid="hot-kpi">{period.hot}</strong>
                <span className="metric-note">
                  {periodIndex === 0 ? (
                    "Начало периода наблюдений"
                  ) : (
                    <>
                      <ArrowUpIcon size={12} /> +{format(hotGrowth!, 1)}%{" "}
                      <span>к июню</span>
                    </>
                  )}
                </span>
              </div>
            </div>
          </section>

          <section className="panel speed-panel" aria-labelledby="speed-title">
            <div className="panel-heading">
              <h2 id="speed-title">Скорость обработки</h2>
            </div>
            <div className="metric">
              <span className="metric-label">
                Первое касание <span>· медиана</span>
              </span>
              <strong>
                {Math.floor(source.medianMinutes / 60)} <small>ч</small>{" "}
                {source.medianMinutes % 60} <small>мин</small>
              </strong>
              <span className="metric-note warning-text">
                <ClockIcon size={13} />
                Только {source.reply15min}% ответов за 15 минут
              </span>
            </div>
          </section>
        </div>

        <div className="report-grid first-grid">
          <section
            className="panel dynamics-panel"
            aria-labelledby="dynamics-title"
          >
            <div className="panel-heading">
              <div>
                <h2 id="dynamics-title">Динамика обращений</h2>
                <p>В среднем за день</p>
              </div>
            </div>
            <div className="chart-legend">
              <span>
                <i className="warm-key" />
                Тёплые контакты
              </span>
              <span>
                <i className="hot-key" />
                Горячие заявки
              </span>
            </div>
            <LeadChart selected={period} />
            <div className="panel-footnote">
              <LightningIcon size={15} />
              <span>
                На запуске: <strong>{source.launchAverage}</strong> контактов в
                среднем, до <strong>{source.launchMax}</strong> на пике.
              </span>
            </div>
          </section>
          <section
            className="panel timing-panel"
            aria-labelledby="timing-title"
          >
            <div className="panel-heading">
              <div>
                <h2 id="timing-title">Вечерняя нагрузка</h2>
              </div>
            </div>
            <div className="evening-stat">
              <strong>
                {source.eveningPercent}
                <small>%</small>
              </strong>
              <p>
                контактов приходят
                <br />с{" "}
                <b>
                  {source.eveningStart} до {source.eveningEnd}
                </b>
              </p>
            </div>
            <div
              className="time-strip"
              role="img"
              aria-label="Вечернее окно с 18:30 до 22:30 на шкале 24 часов"
            >
              <span
                style={{
                  left: `${(eveningStart / 24) * 100}%`,
                  width: `${(eveningDuration / 24) * 100}%`,
                }}
              />
            </div>
            <div className="time-ticks">
              <span>00:00</span>
              <span>06:00</span>
              <span>12:00</span>
              <span>18:00</span>
              <span>24:00</span>
            </div>
            <div className="timing-facts">
              <div>
                <strong>{source.peakDays} дня</strong>
                <span>обычно длится пик запуска</span>
              </div>
              <div>
                <strong>{source.hotPeak}</strong>
                <span>горячих заявок в пиковый день</span>
              </div>
            </div>
          </section>
        </div>

        <div className="report-grid second-grid">
          <section
            className="panel funnel-panel"
            aria-labelledby="funnel-title"
          >
            <div className="panel-heading">
              <div>
                <h2 id="funnel-title">Воронка продаж</h2>
                <p>На 100 контактов каждой группы</p>
              </div>
            </div>
            <div
              className="segmented funnel-switch"
              role="group"
              aria-label="Тип воронки"
            >
              {(Object.keys(funnels) as Cohort[]).map((key) => (
                <button
                  key={key}
                  aria-pressed={cohort === key}
                  onClick={() => setCohort(key)}
                >
                  {funnels[key].name}
                </button>
              ))}
            </div>
            <div className="funnel-rows" aria-live="polite">
              {[
                "Новые контакты",
                "Начали диалог",
                "Заказ или первый платёж",
                "Оплатили за 14 дней",
              ].map((label, index) => (
                <div
                  className={`funnel-row ${index === 3 ? "funnel-final" : ""}`}
                  key={label}
                >
                  <span>{label}</span>
                  <div className="funnel-bar-track">
                    <span
                      style={{
                        transform: `scaleX(${currentFunnel.stages[index] / 100})`,
                      }}
                    />
                  </div>
                  <strong data-testid={`funnel-value-${index}`}>
                    {currentFunnel.stages[index]}
                  </strong>
                </div>
              ))}
            </div>
            <div className="funnel-insight">
              <span>
                <ArrowDownIcon size={16} />
                Конверсия в полную оплату
              </span>
              <strong data-testid="funnel-conversion">
                {currentFunnel.stages[3]}%
              </strong>
            </div>
          </section>
          <section
            className="panel activity-panel"
            aria-labelledby="activity-title"
          >
            <div className="panel-heading">
              <div>
                <h2 id="activity-title">Команда подрядчика</h2>
              </div>
            </div>
            <div className="team-overview">
              <div>
                <strong>{source.contractorHeadcount}</strong>
                <span>в штате</span>
              </div>
              <span className="team-separator" />
              <div>
                <strong>{format(source.contractorShift, 1)}</strong>
                <span>в смене в среднем</span>
              </div>
            </div>
            <div className="activity-table">
              <div>
                <span>Попыток звонка / менеджер в день</span>
                <strong>{source.attempts}</strong>
              </div>
              <div>
                <span>Сообщений / менеджер в день</span>
                <strong>{source.messages}</strong>
              </div>
              <div>
                <span>Телефон, включая гудки / день</span>
                <strong>{source.phoneMinutes} мин</strong>
              </div>
              <div>
                <span>Зафиксированная активность / день</span>
                <strong>{format(source.activityHours, 1)} ч</strong>
              </div>
            </div>
            <div className="response-evidence">
              <span>
                <strong>{source.reply3hours}%</strong> получают ответ за 3
                рабочих часа
              </span>
              <span>
                <strong>{source.automationFirst}%</strong> сообщений сначала
                встречает автоматика
              </span>
            </div>
          </section>
        </div>
        <StaffingCalculator />
        <div ref={recommendationRef} className="recommendation-anchor">
          <Recommendation
            open={recommendationOpen}
            onOpenChange={setRecommendationOpen}
          />
        </div>
      </main>
    </>
  );
}
