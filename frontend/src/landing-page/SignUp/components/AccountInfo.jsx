const AccountInfo = ({ label, value }) => {
  return (
    <div>
      <p className="text-xs text-[#697386]">
        {label}
      </p>

      <p className="font-semibold mt-1">
        {value}
      </p>
    </div>
  );
};

export default AccountInfo;