import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const KEY = "ab-reading-step";
const STEPS = [17, 18, 20] as const;

type FontSizeContextValue = {
  step: number;
  size: number;
  decrease: () => void;
  increase: () => void;
};

const FontSizeContext = createContext<FontSizeContextValue | null>(null);

function readStep(): number {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "0" || saved === "1" || saved === "2") return Number(saved);
  } catch {
    /* private mode */
  }
  return 1;
}

export function FontSizeProvider({ children }: { children: ReactNode }) {
  const [step, setStep] = useState(1);

  useEffect(() => {
    setStep(readStep());
  }, []);

  useEffect(() => {
    document.documentElement.dataset.reading = String(step);
    try {
      localStorage.setItem(KEY, String(step));
    } catch {
      /* ignore */
    }
  }, [step]);

  const value: FontSizeContextValue = {
    step,
    size: STEPS[step] ?? 18,
    decrease: () => setStep((current) => Math.max(0, current - 1)),
    increase: () => setStep((current) => Math.min(STEPS.length - 1, current + 1)),
  };

  return <FontSizeContext.Provider value={value}>{children}</FontSizeContext.Provider>;
}

export function useFontSize(): FontSizeContextValue {
  const value = useContext(FontSizeContext);
  if (!value) throw new Error("useFontSize outside provider");
  return value;
}

export function FontSizeToggle({ compact = false }: { compact?: boolean }) {
  const { step, size, decrease, increase } = useFontSize();
  return (
    <div className={compact ? "font-toggle font-toggle-compact" : "font-toggle"} role="group" aria-label="Размер шрифта">
      <button type="button" onClick={decrease} disabled={step === 0} aria-label="Уменьшить шрифт">
        А−
      </button>
      <button type="button" onClick={increase} disabled={step === 2} aria-label={`Увеличить шрифт, сейчас ${size} пикселей`}>
        А+
      </button>
    </div>
  );
}
