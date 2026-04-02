"use client";

import { useRef, useState, useCallback } from "react";
import { useCVContext } from "@/context/CVContext";
import { parseAndValidateCVJSON } from "@/lib/import";
import { Download, AlertCircle } from "lucide-react";

export function ImportButton() {
  const { dispatch } = useCVContext();
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  const handleClick = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        const content = reader.result as string;
        const result = parseAndValidateCVJSON(content);

        if (!result.success) {
          setError(result.error);
          setTimeout(() => setError(null), 5000);
          return;
        }

        const confirmed = window.confirm(
          "This will replace your current CV data. Continue?"
        );
        if (!confirmed) return;

        dispatch({ type: "LOAD_DATA", payload: result.data });
        setError(null);
      };

      reader.onerror = () => {
        setError("Failed to read the file. Please try again.");
        setTimeout(() => setError(null), 5000);
      };

      reader.readAsText(file);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    },
    [dispatch]
  );

  return (
    <div data-testid="import-button-wrapper" className="relative">
      <input
        ref={inputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        className="hidden"
        aria-hidden="true"
        tabIndex={-1}
      />
      <button
        type="button"
        data-testid="btn-import"
        onClick={handleClick}
        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
        aria-label="Import CV data from JSON file"
      >
        <Download size={14} />
        <span className="hidden sm:inline">Import</span>
      </button>
      {error && (
        <div
          role="alert"
          data-testid="import-error-alert"
          className="absolute right-0 top-full mt-2 flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700 shadow-md whitespace-nowrap z-50"
        >
          <AlertCircle size={14} className="shrink-0" />
          {error}
        </div>
      )}
    </div>
  );
}
