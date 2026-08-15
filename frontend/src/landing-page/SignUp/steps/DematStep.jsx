import Input from "../components/Input";
import Select from "../components/Select";
import StepHeading from "../components/StepHeading";
import AccountInfo from "../components/AccountInfo";

const DematStep = ({
  formData,
  updateField,
}) => {
  return (
    <div>

      <StepHeading
        title="Create your Demat account"
        description="Set up your simulated securities holding account."
      />

      <div className="rounded-xl bg-[#080b11] border border-white/10 p-6 mb-6">

        <div className="flex items-center justify-between mb-5">

          <div>

            <p className="text-xs text-[#697386]">
              ACCOUNT TYPE
            </p>

            <h3 className="text-xl font-bold mt-1">
              Verodha Demat
            </h3>

          </div>

          <span className="px-3 py-1 rounded-full bg-[#00d09c]/10 text-[#00d09c] text-xs">
            DEMO
          </span>

        </div>

        <div className="grid md:grid-cols-2 gap-4">

          <AccountInfo
            label="DP ID"
            value="VERD000123"
          />

          <AccountInfo
            label="Client ID"
            value="78234156"
          />

        </div>

      </div>

      <h3 className="font-semibold mb-4">
        Demo bank details
      </h3>

      <div className="grid md:grid-cols-2 gap-5">

        <Input
          label="Bank Name"
          value={formData.bankName}
          onChange={(v) =>
            updateField("bankName", v)
          }
          placeholder="Example Bank"
        />

        <Select
          label="Account Type"
          value={formData.accountType}
          onChange={(v) =>
            updateField("accountType", v)
          }
          options={[
            "Savings",
            "Current",
          ]}
        />

      </div>

    </div>
  );
};

export default DematStep;