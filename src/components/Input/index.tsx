type InputProps = {
  label: string;
  placeholder?: string;
};

export default function Input({ label, placeholder }: InputProps) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">
        {label} <span className="text-red-500">*</span>
      </label>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-600"
      />
    </div>
  );
}
