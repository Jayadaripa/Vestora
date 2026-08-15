const CheckBox = ({
  checked,
  onChange,
  title,
  description,
}) => {
  return (
    <label className="flex gap-4 p-4 rounded-xl border border-white/10 hover:border-[#00d09c]/30 cursor-pointer transition">

      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 accent-[#00d09c]"
      />

      <div>
        <p className="font-medium">
          {title}
        </p>

        <p className="text-xs text-[#697386] mt-1">
          {description}
        </p>
      </div>

    </label>
  );
};

export default CheckBox;