
"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export type UISelectOption = {
  label: string;
  value: string;
  disabled?: boolean;
};

type UISelectProps = {
  options: UISelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  helperText?: string;
  disabled?: boolean;
  className?: string;
};

export default function UISelect({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = "Select an option",
  label,
  helperText,
  disabled = false,
  className = "",
}: UISelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const containerRef = useRef<HTMLDivElement>(null);
  const selectId = useId();

  const isControlled = value !== undefined;
  const selectedValue = isControlled ? value : internalValue;

  const selectedOption = options.find(
    (option) => option.value === selectedValue
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (option: UISelectOption) => {
    if (option.disabled) return;

    if (!isControlled) {
      setInternalValue(option.value);
    }

    onChange?.(option.value);
    setIsOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Escape") {
      setIsOpen(false);
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setIsOpen((prev) => !prev);
    }

    if (event.key === "ArrowDown" && !isOpen) {
      event.preventDefault();
      setIsOpen(true);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex w-full text-left flex-col gap-2 ${className}`}
    >
      {label && (
        <label
          id={`${selectId}-label`}
          className="text-sm text-left font-medium text-foreground"
        >
          {label}
        </label>
      )}

      {/* Select trigger */}
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-labelledby={label ? `${selectId}-label` : undefined}
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        className={`flex h-11 w-full items-center justify-between gap-3 rounded-xl border px-3 text-left text-sm transition-all duration-200
          ${
            isOpen
              ? "border-primary bg-surface-elevated ring-2 ring-primary-soft"
              : "border-border-strong bg-surface hover:border-primary"
          }
          ${
            disabled
              ? "cursor-not-allowed opacity-50"
              : "cursor-pointer"
          }
        `}
      >
        <span
          className={
            selectedOption
              ? "truncate text-foreground"
              : "truncate text-muted"
          }
        >
          {selectedOption?.label ?? placeholder}
        </span>

        <ChevronDown
          size={17}
          className={`shrink-0 text-muted transition-transform duration-200 ${
            isOpen ? "rotate-180 text-primary" : ""
          }`}
        />
      </button>

      {/* Dropdown options */}
      {isOpen && !disabled && (
        <div
          role="listbox"
          aria-labelledby={label ? `${selectId}-label` : undefined}
          className="absolute left-0 top-full z-50 mt-2 max-h-60 w-full overflow-y-auto rounded-xl border border-border-strong bg-surface-elevated p-1.5 shadow-xl shadow-black/30 animate-in fade-in slide-in-from-top-1 duration-150">
          {options.map((option) => {
            const isSelected = selectedValue === option.value;

            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                disabled={option.disabled}
                onClick={() => handleSelect(option)}
                className={`
                  flex w-full items-center justify-between gap-3
                  rounded-lg px-3 py-2.5 text-left text-xs
                  transition-colors
                  ${
                    isSelected
                      ? "bg-primary-soft font-semibold text-primary"
                      : "text-foreground hover:bg-surface-hover"
                  }
                  ${
                    option.disabled
                      ? "cursor-not-allowed opacity-40"
                      : "cursor-pointer"
                  }
                `}
              >
                <span className="truncate">{option.label}</span>

                {isSelected && (
                  <Check
                    size={15}
                    className="shrink-0 text-primary"
                  />
                )}
              </button>
            );
          })}

          {options.length === 0 && (
            <p className="px-3 py-4 text-center text-xs text-muted">
              No options available
            </p>
          )}
        </div>
      )}

      {helperText && (
        <p className="text-[11px] text-muted">
          {helperText}
        </p>
      )}
    </div>
  );
}
