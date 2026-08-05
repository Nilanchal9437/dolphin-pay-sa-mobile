import { SelectHTMLAttributes, useEffect, useState } from "react";
import { UseFormRegisterReturn } from "react-hook-form";
import getCountry from "@/src/components/Country/api/getCountry";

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
}

export default function SelectCountry({
  register,
  options = [],
  placeholder = "Select",
  valueField = "id",
  labelField = "name",
  className = "",
  ...props
}: SelectProps) {
  const [datas, setData] = useState<Option[]>([]);
  const [loading, setLoading] = useState(false);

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

  return (
    <select
      {...register}
      {...props}
      className={`w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-600 ${className}`}
    >
      <option value="">{loading ? "Loading..." : placeholder}</option>

      {datas.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
