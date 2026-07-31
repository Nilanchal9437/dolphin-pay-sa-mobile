import { InputHTMLAttributes } from "react";
import cn from "classnames";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  placeholder?: string;
  error?: string;
}

export default function Input({
  label,
  placeholder,
  error,
  ...props
}: InputProps) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">
        {label} <span className="text-red-500">*</span>
      </label>
      <input
        type="text"
        {...props}
        placeholder={placeholder}
        className={cn(
          "w-full rounded-lg px-4 py-3 focus:outline-none focus:ring-2",
          {
            "border border-gray-300 focus:border-teal-600 focus:ring-teal-600":
              !error,
            "border border-red-500 focus:border-red-500 focus:ring-red-500":
              !!error,
          },
        )}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
