import { SelectHTMLAttributes, useEffect, useState } from "react";
import { UseFormRegisterReturn } from "react-hook-form";
import getState from "@/src/components/State/api/getState";

interface Option {
  label: string;
  value: string | number;
}

interface SelectStateProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  register?: UseFormRegisterReturn;
  placeholder?: string;
  countryId?: number;
}

export default function SelectState({
  register,
  placeholder = "Select State",
  countryId,
  className = "",
  ...props
}: SelectStateProps) {
  const [states, setStates] = useState<Option[]>([]);
  const [loading, setLoading] = useState(false);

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
            }))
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

  return (
    <select
      {...register}
      {...props}
      disabled={!countryId || loading}
      className={`w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-600 disabled:bg-gray-100 disabled:cursor-not-allowed ${className}`}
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
  );
}