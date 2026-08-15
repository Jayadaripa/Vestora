import Input from "../components/Input";
import StepHeading from "../components/StepHeading";

const AccountStep = ({
  formData,
  updateField,
  showPassword,
  setShowPassword,
}) => {
  return (
    <div>

      <StepHeading
        title="Create your account"
        description="Start by creating your Verodha login credentials."
      />

      <div className="grid md:grid-cols-2 gap-5">

        <Input
          label="Full Name"
          value={formData.fullName}
          onChange={(v) => updateField("fullName", v)}
          placeholder="Enter your name"
        />

        <Input
          label="Mobile Number"
          value={formData.mobile}
          onChange={(v) => updateField("mobile", v)}
          placeholder="+91 XXXXX XXXXX"
        />

        <div className="md:col-span-2">

          <Input
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(v) => updateField("email", v)}
            placeholder="you@example.com"
          />

        </div>

        <div>

          <label className="block text-sm text-[#a1a9b8] mb-2">
            Password
          </label>

          <div className="relative">

            <input
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={(e) =>
                updateField("password", e.target.value)
              }
              placeholder="Create password"
              className="w-full h-12 px-4 pr-16 rounded-lg bg-[#080b11] border border-white/10 outline-none focus:border-[#00d09c]"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="absolute right-3 top-3 text-xs text-[#00d09c]"
            >
              {showPassword ? "Hide" : "Show"}
            </button>

          </div>

        </div>

        <Input
          label="Confirm Password"
          type="password"
          value={formData.confirmPassword}
          onChange={(v) =>
            updateField("confirmPassword", v)
          }
          placeholder="Confirm password"
        />

      </div>

    </div>
  );
};

export default AccountStep;