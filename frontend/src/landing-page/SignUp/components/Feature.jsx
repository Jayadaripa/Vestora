const Feature = ({ icon, title, text }) => {
  return (
    <div className="flex gap-3">

      <div className="w-9 h-9 rounded-lg bg-[#00d09c]/10 text-[#00d09c] flex items-center justify-center font-bold">
        {icon}
      </div>

      <div>

        <p className="text-sm font-medium">
          {title}
        </p>

        <p className="text-xs text-[#697386] mt-1 leading-5">
          {text}
        </p>

      </div>

    </div>
  );
};

export default Feature;