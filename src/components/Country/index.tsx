import { SelectHTMLAttributes, useEffect, useState } from "react";
import { UseFormRegisterReturn } from "react-hook-form";
import getCountry from "@/src/components/Country/api/getCountry";
import cn from "classnames";
import { BiSolidDownArrow } from "react-icons/bi";

interface Option {
  label: string;
  value: string | number;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  register?: UseFormRegisterReturn;
  options?: Option[];
  placeholder?: string;
  valueField?: string;
  labelField?: string;
  setFieldValue: (event: string) => void;
}

export default function SelectCountry({
  register,
  options = [],
  placeholder = "Select",
  valueField = "id",
  labelField = "name",
  className = "",
  setFieldValue,
  onChange,
  onBlur,
  ...props
}: SelectProps) {
  const [datas, setData] = useState<Option[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const { data, status } = await getCountry();

        if (status && data.length > 0) {
          setData(
            data.map((item: any) => ({
              value: item.id,
              label: item.name,
            })),
          );
        } else {
          setData([]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [valueField, labelField]);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedLabel =
      event.target.options[event.target.selectedIndex]?.text;

    setFieldValue?.(selectedLabel || "");
    // Keep react-hook-form's onChange working
    onChange?.(event);
  };

  return (
    <div className="relative w-full">
      <select
        {...register}
        {...props}
        onChange={handleChange}
        onBlur={(event) => {
          setOpen(false);
          onBlur?.(event);
        }}
        onClick={() => setOpen(!open)}
        className={`w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-600 ${className} appearance-none`}
      >
        <option value="">{loading ? "Loading..." : placeholder}</option>
        {datas.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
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
