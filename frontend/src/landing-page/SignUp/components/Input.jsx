const Input = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
}) => {
  return (
    <div>
      <label className="block text-sm text-[#a1a9b8] mb-2">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-12 px-4 rounded-lg bg-[#080b11] border border-white/10 text-white placeholder:text-[#4f5868] outline-none focus:border-[#00d09c] transition"
      />
    </div>
  );
};

export default Input;