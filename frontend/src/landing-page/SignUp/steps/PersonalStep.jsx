import Input from "../components/Input";
import Select from "../components/Select";
import StepHeading from "../components/StepHeading";

const PersonalStep = ({ formData, updateField }) => {
  return (
    <div>
      <StepHeading
        title="Personal details"
        description="Tell us a little about yourself."
      />

      <div className="grid md:grid-cols-2 gap-5">

        <Input
          label="Date of Birth"
          type="date"
          value={formData.dob}
          onChange={(v) => updateField("dob", v)}
        />

        <Select
          label="Occupation"
          value={formData.occupation}
          onChange={(v) => updateField("occupation", v)}
          options={[
            "Student",
            "Salaried",
            "Self Employed",
            "Business Owner",
            "Other",
          ]}
        />

        <Select
          label="Annual Income"
          value={formData.income}
          onChange={(v) => updateField("income", v)}
          options={[
            "Below ₹5 Lakh",
            "₹5 - ₹10 Lakh",
            "₹10 - ₹25 Lakh",
            "Above ₹25 Lakh",
          ]}
        />

        <Select
          label="Trading Experience"
          value={formData.experience}
          onChange={(v) => updateField("experience", v)}
          options={[
            "New to Markets",
            "Less than 1 year",
            "1 - 3 years",
            "3+ years",
          ]}
        />

      </div>
    </div>
  );
};

export default PersonalStep;