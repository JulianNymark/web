"use client";

import { useTheme } from "@/components/theme";
import { useEffect, useState } from "react";
import { ThemeIcon } from "@navikt/aksel-icons";
import { Button, Tooltip } from "@navikt/ds-react";

function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button
        variant="tertiary-neutral"
        icon={<ThemeIcon aria-hidden />}
        aria-label="Change theme"
      />
    );
  }

  return (
    <Tooltip
      content={
        resolvedTheme === "dark"
          ? "Change to light theme"
          : "Change to dark theme"
      }
    >
      <Button
        variant="tertiary-neutral"
        icon={<ThemeIcon aria-hidden />}
        onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
        aria-label={
          resolvedTheme === "dark"
            ? "Change to light theme"
            : "Change to dark theme"
        }
      />
    </Tooltip>
  );
}

export { ThemeButton };
