import StepHeading from "../components/StepHeading";
import CheckBox from "../components/CheckBox";

const TradingStep = ({
  formData,
  updateField,
}) => {
  return (
    <div>

      <StepHeading
        title="Set up trading"
        description="Choose the simulated market segments you want to explore."
      />

      <div className="rounded-xl bg-[#080b11] border border-white/10 p-6">

        <p className="text-sm text-[#a1a9b8] mb-5">
          Trading segments
        </p>

        <div className="space-y-4">

          <CheckBox
            checked={formData.equity}
            onChange={(v) =>
              updateField("equity", v)
            }
            title="Equity"
            description="Explore simulated stock trading."
          />

          <CheckBox
            checked={formData.mutualFunds}
            onChange={(v) =>
              updateField("mutualFunds", v)
            }
            title="Mutual Funds"
            description="Explore simulated mutual fund investing."
          />

        </div>

      </div>

      <div className="mt-6 rounded-xl border border-white/10 p-5">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-xs text-[#697386]">
              SIMULATED TRADING ID
            </p>

            <p className="font-semibold mt-1">
              VERD-782341
            </p>

          </div>

          <span className="text-[#00d09c] text-sm">
            ● Ready
          </span>

        </div>

      </div>

    </div>
  );
};

export default TradingStep;