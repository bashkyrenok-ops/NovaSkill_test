import { Accordion } from "@base-ui/react/accordion";
import {
  ArrowUpRightIcon,
  CaretDownIcon,
  CheckIcon,
} from "@phosphor-icons/react";
import { assumptions, source } from "../data";
import { staffing } from "../model";

export default function Recommendation({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const model = staffing(7);
  return (
    <Accordion.Root
      value={open ? ["recommendation"] : []}
      onValueChange={(value) => onOpenChange(value.includes("recommendation"))}
      className="recommendation"
      id="recommendation"
    >
      <Accordion.Item value="recommendation">
        <Accordion.Header>
          <Accordion.Trigger className="recommendation-trigger">
            <span className="recommendation-title">Рекомендация</span>
            <CaretDownIcon className="accordion-chevron" size={20} />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel className="accordion-panel">
          <div className="recommendation-content">
            <p className="recommendation-summary">
              Создать собственный отдел с вечерним покрытием. Сохранить
              подрядчика на период перехода и {source.peakDays} пиковых дня
              запуска.
            </p>
            <div className="plan-grid">
              <div>
                <h3>График работы</h3>
                <p>
                  Обеспечить человеческий ответ в окне {source.eveningStart}–
                  {source.eveningEnd}. Отдельно контролировать обработку горячих
                  заявок.
                </p>
              </div>
              <div>
                <h3>{model.withReserve} человек в команде</h3>
                <p>
                  {model.requiredShift} в смене → {model.baseline} в штате при
                  5/2 → {model.withReserve} с резервом{" "}
                  {assumptions.reserve * 100}%. Резерв — плановое допущение;
                  покрытие пиков нужно проверить.
                </p>
              </div>
              <div>
                <h3>Контроль результата</h3>
                <p>
                  Сравнить время первого человеческого ответа, оплату за 14 дней
                  и стоимость продажи. Решение о полном переходе принять по
                  результатам проверки.
                </p>
              </div>
            </div>
            <div className="recommendation-caveat">
              <CheckIcon size={18} />
              <p>
                <strong>Окупаемость:</strong> нужны ФОТ, стоимость подрядчика и
                маржа. Этих данных нет, поэтому экономия и окупаемость пока не
                подтверждены.
              </p>
            </div>
            <a className="text-link" href="#staffing">
              Вернуться к расчёту <ArrowUpRightIcon size={16} />
            </a>
          </div>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>
  );
}
