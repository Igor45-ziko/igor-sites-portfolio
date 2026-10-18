import { useState, useRef } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import Dialog from "./Dialog";
import { formats } from "../data";
import config from "../../site.config.json";
export default function Brief({
  initial,
  onClose,
}: {
  initial: string;
  onClose: () => void;
}) {
  const [type, setType] = useState(initial),
    [task, setTask] = useState(""),
    [error, setError] = useState(false),
    [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const textarea = useRef<HTMLTextAreaElement>(null),
    output = useRef<HTMLTextAreaElement>(null);
  const draft = `Здравствуйте, Игорь! Хочу обсудить сайт.\nФормат: ${formats.find((f) => f.id === type)?.name ?? "Пока не определился"}.\nЗадача: ${task.trim()}`;
  async function copy() {
    if (task.trim().length < 10) {
      setError(true);
      textarea.current?.focus();
      return;
    }
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("copied");
    } catch {
      setStatus("manual");
      requestAnimationFrame(() => {
        output.current?.focus();
        output.current?.select();
      });
    }
  }
  return (
    <Dialog open onClose={onClose} label="brief-title" className="brief-dialog">
      <span className="eyebrow">С ЧЕГО НАЧАТЬ</span>
      <h2 id="brief-title">
        Пара слов
        <br />о вашей задаче.
      </h2>
      <p className="dialog-description">
        Подготовьте описание, скопируйте и отправьте мне удобным способом. Эта
        форма сама ничего не отправляет.
      </p>
      <label className="field">
        Какой сайт нужен
        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setStatus("idle");
          }}
        >
          <option value="">Пока не определился</option>
          {formats.map((f) => (
            <option value={f.id} key={f.id}>
              {f.name}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        Что важно рассказать о вашем деле
        <textarea
          ref={textarea}
          rows={4}
          maxLength={2000}
          placeholder="Чем занимаетесь, для кого нужен сайт, какие задачи он должен решать…"
          value={task}
          onChange={(e) => {
            setTask(e.target.value);
            setError(false);
            setStatus("idle");
          }}
          aria-invalid={error}
          aria-describedby={error ? "brief-error" : undefined}
        />
      </label>
      {error && (
        <p className="error" id="brief-error">
          Опишите задачу хотя бы в 10 символах.
        </p>
      )}
      <button className="button button-dark" onClick={copy}>
        {status === "copied" ? "Описание скопировано" : "Скопировать описание"}
        {status === "copied" ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <div role="status" className="copy-status">
        {status === "copied" &&
          "Текст в буфере обмена. Теперь его можно вставить в сообщение."}
        {status === "manual" &&
          "Автоматическое копирование недоступно. Выделите и скопируйте текст ниже."}
      </div>
      {status === "manual" && (
        <textarea
          className="manual-copy"
          ref={output}
          readOnly
          value={draft}
          aria-label="Текст для ручного копирования"
          rows={6}
        />
      )}
      <div className="brief-links">
        {config.contacts.telegram && (
          <a
            href={String(config.contacts.telegram)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Открыть Telegram <ArrowUpRight size={17} />
          </a>
        )}
        {config.contacts.email && (
          <a
            href={`mailto:${config.contacts.email}?subject=${encodeURIComponent("Обсудить сайт")}&body=${encodeURIComponent(draft)}`}
          >
            Открыть письмо <ArrowUpRight size={17} />
          </a>
        )}
      </div>
    </Dialog>
  );
}
