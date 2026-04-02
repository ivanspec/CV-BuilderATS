"use client";

import { type InputHTMLAttributes, type ReactNode, useId } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: ReactNode;
}

export function Input({ label, error, hint, className, ...props }: InputProps) {
  const generatedId = useId();
  const inputId = props.id ?? generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  const describedBy = [error ? errorId : null, hint ? hintId : null]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <div className={className}>
      <label
        htmlFor={inputId}
        data-testid={props.name ? `label-${props.name}` : undefined}
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {label}
        {props.required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <input
        data-testid={props.name ? `input-${props.name}` : undefined}
        {...props}
        id={inputId}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        className={`
          block w-full rounded-lg border px-3 py-2 text-sm text-gray-900
          placeholder:text-gray-400
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          disabled:bg-gray-50 disabled:text-gray-500
          ${error ? "border-red-400 focus:ring-red-500 focus:border-red-500" : "border-gray-300"}
        `}
      />
      {hint && !error && (
        <p
          id={hintId}
          data-testid={props.name ? `hint-${props.name}` : undefined}
          className="mt-1 text-xs text-gray-500"
        >
          {hint}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          data-testid={props.name ? `error-${props.name}` : undefined}
          role="alert"
          className="mt-1 text-xs text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}
