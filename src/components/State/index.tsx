import { SelectHTMLAttributes, useEffect, useState } from "react";
import { UseFormRegisterReturn } from "react-hook-form";
import getState from "@/src/components/State/api/getState";
import cn from "classnames";
import { BiSolidDownArrow } from "react-icons/bi";

interface Option {
  label: string;
  value: string | number;
}

interface SelectStateProps extends SelectHTMLAttributes<HTMLSelectElement> {
  register?: UseFormRegisterReturn;
  placeholder?: string;
  countryId?: number;
  setFieldValue: (event: string) => void;
}

export default function SelectState({
  register,
  placeholder = "Select State",
  countryId,
  className = "",
  setFieldValue,
  onChange,
  onBlur,
  ...props
}: SelectStateProps) {
  const [states, setStates] = useState<Option[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Clear states if no country is selected
    if (!countryId) {
      setStates([]);
      return;
    }

    const fetchStates = async () => {
      try {
        setLoading(true);

        const { data, status } = await getState(countryId);

        if (status && data.length > 0) {
          setStates(
            data.map((item: any) => ({
              value: item.id,
              label: item.name,
            })),
          );
        } else {
          setStates([]);
        }
      } catch (error) {
        console.error(error);
        setStates([]);
      } finally {
        setLoading(false);
      }
    };

    fetchStates();
  }, [countryId]);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedLabel =
      event.target.options[event.target.selectedIndex]?.text;

    setFieldValue?.(selectedLabel || "");

    onChange?.(event);
  };

  return (
    <div className="relative w-full">
      <select
        {...register}
        {...props}
        onChange={handleChange}
        disabled={!countryId || loading}
        onBlur={(event) => {
          setOpen(false);
          onBlur?.(event);
        }}
        onClick={() => setOpen(!open)}
        className={`w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-600 disabled:bg-gray-100 disabled:cursor-not-allowed ${className} appearance-none`}
      >
        <option value="">
          {!countryId
            ? "Select Country First"
            : loading
              ? "Loading..."
              : placeholder}
        </option>

        {states.map((state) => (
          <option key={state.value} value={state.value}>
            {state.label}
          </option>
        ))}
      </select>
      <BiSolidDownArrow
        className={cn(
          "pointer-events-none absolute right-4 top-1/2 -translate-y-1/2",
          {
            "rotate-180": open,
            "rotate-0": !open,
          },
        )}
      />
    </div>
  );
}
