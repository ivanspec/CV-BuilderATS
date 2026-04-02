"use client";

import { type TextareaHTMLAttributes, useId } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  charCount?: { current: number; max: number };
}

export function Textarea({
  label,
  error,
  charCount,
  className,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = props.id ?? generatedId;
  const errorId = `${textareaId}-error`;

  const isOverLimit = charCount
    ? charCount.current > charCount.max
    : false;

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-1">
        <label
          htmlFor={textareaId}
          data-testid={props.name ? `label-${props.name}` : undefined}
          className="block text-sm font-medium text-gray-700"
        >
          {label}
          {props.required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
        {charCount && (
          <span
            data-testid={props.name ? `char-count-${props.name}` : "char-count"}
            className={`text-xs ${isOverLimit ? "text-red-600 font-medium" : "text-gray-400"}`}
          >
            {charCount.current}/{charCount.max}
          </span>
        )}
      </div>
      <textarea
        data-testid={props.name ? `textarea-${props.name}` : undefined}
        {...props}
        id={textareaId}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`
          block w-full rounded-lg border px-3 py-2 text-sm text-gray-900
          placeholder:text-gray-400 resize-y min-h-[80px]
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          ${error ? "border-red-400 focus:ring-red-500 focus:border-red-500" : "border-gray-300"}
        `}
      />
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
