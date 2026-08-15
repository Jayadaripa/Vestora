const StepHeading = ({ title, description }) => {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-2">
        {title}
      </h2>

      <p className="text-sm text-[#8c95a5]">
        {description}
      </p>
    </div>
  );
};

export default StepHeading;