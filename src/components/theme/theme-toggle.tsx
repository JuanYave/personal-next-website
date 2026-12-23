"use client";

import type { ReactElement } from "react";
import { Fragment } from "react";
import { useLanguage } from "../language/language-provider";
import { Monitor, Moon, Sun } from "lucide-react";
import { Theme, useTheme } from "./theme-provider";

const OPTIONS: Array<{
  value: Theme;
  label: string;
  icon: typeof Sun;
}> = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

function isActiveOption(option: Theme, current: Theme): boolean {
  if (current === "system") {
    return option === "system";
  }

  return current === option;
}

export default function ThemeToggle(): ReactElement {
  const {theme, setTheme} = useTheme();
  const es = useLanguage().language === "es";
  return (
    <div
      role="group"
      aria-label={es ? "Cambiar tema" : "Change theme"}
      className="theme-toggle inline-flex items-center gap-1 rounded-full px-1 py-1 text-xs font-medium"
    >
      {OPTIONS.map(({ value, label, icon: Icon }, index) => {
        const active = isActiveOption(value, theme);
        const isLast = index === OPTIONS.length - 1;

        return (
          <Fragment key={value}>
            <button
              type="button"
              aria-pressed={active}
              aria-label={es ? ["Claro","Oscuro","Sistema"][index] : label}
              onClick={() => setTheme(value)}
              data-active={active}
              className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 transition-colors"
            >
              <Icon className="h-4 w-4" aria-hidden />
              <span className="hidden whitespace-nowrap sm:inline lg:hidden">{es ? ["Claro","Oscuro","Sistema"][index] : label}</span>
            </button>
            {!isLast ? <span className="h-4 w-px bg-white/10" aria-hidden /> : null}
          </Fragment>
        );
      })}

    </div>
  );
}
