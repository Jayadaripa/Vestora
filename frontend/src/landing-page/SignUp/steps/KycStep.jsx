import Input from "../components/Input";
import StepHeading from "../components/StepHeading";

const KycStep = ({
  formData,
  updateField,
}) => {
  return (
    <div>

      <StepHeading
        title="KYC simulation"
        description="Complete your demo KYC profile."
      />

      <div className="rounded-xl border border-[#00d09c]/20 bg-[#00d09c]/5 p-4 mb-6">

        <p className="text-sm text-[#00d09c] font-medium">
          Demo KYC
        </p>

        <p className="text-xs text-[#8c95a5] mt-1">
          This is a simulated onboarding experience.
          Use dummy information only.
        </p>

      </div>

      <div className="space-y-5">

        <Input
          label="Demo PAN Number"
          value={formData.pan}
          onChange={(v) =>
            updateField("pan", v)
          }
          placeholder="ABCDE1234F"
        />

        <Input
          label="Address"
          value={formData.address}
          onChange={(v) =>
            updateField("address", v)
          }
          placeholder="Enter demo address"
        />

        <div className="grid md:grid-cols-2 gap-5">

          <Input
            label="City"
            value={formData.city}
            onChange={(v) =>
              updateField("city", v)
            }
            placeholder="City"
          />

          <Input
            label="State"
            value={formData.state}
            onChange={(v) =>
              updateField("state", v)
            }
            placeholder="State"
          />

        </div>

      </div>

    </div>
  );
};

export default KycStep;