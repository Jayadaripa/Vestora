import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const steps = [
  "Account",
  "Personal",
  "KYC",
  "Demat",
  "Trading",
];

const Signup = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",

    dob: "",
    occupation: "",
    income: "",
    experience: "",

    pan: "",
    address: "",
    city: "",
    state: "",

    bankName: "",
    accountType: "",

    equity: true,
    mutualFunds: false,
  });

  const [showPassword, setShowPassword] = useState(false);

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const nextStep = () => {
    if (step < 5) {
      setStep(step + 1);
    }
  };

  const previousStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const completeSignup = () => {
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#080b11] text-white">

      {/* Navbar */}

      <nav className="h-20 border-b border-white/5 bg-[#080b11]">
        <div className="max-w-[1400px] mx-auto h-full px-6 lg:px-16 flex items-center justify-between">

          <Link to="/" className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-xl bg-[#00d09c] flex items-center justify-center">
              <span className="text-[#06100d] font-black text-xl">
                ↗
              </span>
            </div>

            <span className="text-2xl font-bold">
              Verodha
            </span>

          </Link>

          <div className="text-sm text-[#8c95a5]">
            Already have an account?
            <Link
              to="/login"
              className="ml-2 text-[#00d09c] hover:underline"
            >
              Login
            </Link>
          </div>

        </div>
      </nav>


      {/* Main */}

      <main className="max-w-[1200px] mx-auto px-6 py-10">

        {/* Heading */}

        <div className="text-center mb-10">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00d09c]/20 bg-[#00d09c]/5 text-[#00d09c] text-sm mb-5">

            <span className="w-2 h-2 rounded-full bg-[#00d09c]" />

            Demo Account Opening

          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Open your Verodha account
          </h1>

          <p className="text-[#8c95a5] max-w-xl mx-auto">
            Create your simulated trading account and explore
            the markets without using real money.
          </p>

        </div>


        {/* Progress */}

        <div className="max-w-4xl mx-auto mb-12">

          <div className="flex items-center justify-between">

            {steps.map((item, index) => {

              const number = index + 1;
              const active = number <= step;

              return (
                <React.Fragment key={item}>

                  <div className="flex flex-col items-center">

                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold border transition-all
                      ${
                        active
                          ? "bg-[#00d09c] text-[#06100d] border-[#00d09c]"
                          : "bg-[#101620] text-[#697386] border-white/10"
                      }`}
                    >
                      {number}
                    </div>

                    <span
                      className={`mt-2 text-xs md:text-sm
                      ${
                        active
                          ? "text-white"
                          : "text-[#697386]"
                      }`}
                    >
                      {item}
                    </span>

                  </div>

                  {number !== steps.length && (
                    <div
                      className={`flex-1 h-[2px] mx-2 md:mx-5
                      ${
                        number < step
                          ? "bg-[#00d09c]"
                          : "bg-white/10"
                      }`}
                    />
                  )}

                </React.Fragment>
              );

            })}

          </div>

        </div>


        {/* Content */}

        <div className="max-w-5xl mx-auto grid lg:grid-cols-[1fr_320px] gap-8">

          {/* Form */}

          <div className="bg-[#101620] border border-white/5 rounded-2xl p-6 md:p-8">

            {step === 1 && (
              <AccountStep
                formData={formData}
                updateField={updateField}
                showPassword={showPassword}
                setShowPassword={setShowPassword}
              />
            )}

            {step === 2 && (
              <PersonalStep
                formData={formData}
                updateField={updateField}
              />
            )}

            {step === 3 && (
              <KycStep
                formData={formData}
                updateField={updateField}
              />
            )}

            {step === 4 && (
              <DematStep
                formData={formData}
                updateField={updateField}
              />
            )}

            {step === 5 && (
              <TradingStep
                formData={formData}
                updateField={updateField}
              />
            )}


            {/* Buttons */}

            <div className="flex items-center justify-between mt-10 pt-6 border-t border-white/5">

              <button
                onClick={previousStep}
                disabled={step === 1}
                className={`px-5 py-3 rounded-lg border border-white/10 transition
                ${
                  step === 1
                    ? "opacity-30 cursor-not-allowed"
                    : "hover:bg-white/5"
                }`}
              >
                ← Back
              </button>

              {step < 5 ? (

                <button
                  onClick={nextStep}
                  className="px-7 py-3 rounded-lg bg-[#00d09c] text-[#06100d] font-bold hover:bg-[#00e6ad] transition"
                >
                  Continue →
                </button>

              ) : (

                <button
                  onClick={completeSignup}
                  className="px-7 py-3 rounded-lg bg-[#00d09c] text-[#06100d] font-bold hover:bg-[#00e6ad] transition"
                >
                  Complete Account →
                </button>

              )}

            </div>

          </div>


          {/* Side Card */}

          <div className="hidden lg:block">

            <div className="sticky top-8 space-y-5">

              <div className="bg-[#101620] border border-white/5 rounded-2xl p-6">

                <p className="text-xs uppercase tracking-wider text-[#697386] mb-3">
                  Your account
                </p>

                <h3 className="text-xl font-bold mb-6">
                  What you'll get
                </h3>

                <div className="space-y-5">

                  <Feature
                    icon="₹"
                    title="Virtual Capital"
                    text="Start with ₹1,00,000 simulated funds."
                  />

                  <Feature
                    icon="◈"
                    title="Paper Trading"
                    text="Practice buying and selling without real money."
                  />

                  <Feature
                    icon="⌁"
                    title="Market Insights"
                    text="Explore stocks, charts and market movements."
                  />

                  <Feature
                    icon="↗"
                    title="Portfolio"
                    text="Track your simulated investments and P&L."
                  />

                </div>

              </div>


              <div className="rounded-2xl border border-[#00d09c]/20 bg-[#00d09c]/5 p-5">

                <div className="flex gap-3">

                  <div className="text-[#00d09c]">
                    🔒
                  </div>

                  <div>

                    <h4 className="font-semibold mb-1">
                      Demo & Privacy Notice
                    </h4>

                    <p className="text-xs leading-5 text-[#8c95a5]">
                      This project uses simulated onboarding.
                      Do not enter real PAN, Aadhaar, bank or
                      other sensitive financial information.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
};


/* ---------------- Components ---------------- */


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


/* Step 1 */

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
              onClick={() => setShowPassword(!showPassword)}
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

      <div className="mt-6 flex items-start gap-3">

        <input
          type="checkbox"
          className="mt-1 accent-[#00d09c]"
        />

        <p className="text-xs leading-5 text-[#697386]">
          I understand that Verodha is a simulated trading
          platform and this account does not provide real
          brokerage or investment services.
        </p>

      </div>

    </div>
  );
};


/* Step 2 */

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


/* Step 3 */

const KycStep = ({ formData, updateField }) => {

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
          onChange={(v) => updateField("pan", v)}
          placeholder="ABCDE1234F"
        />

        <Input
          label="Address"
          value={formData.address}
          onChange={(v) => updateField("address", v)}
          placeholder="Enter demo address"
        />

        <div className="grid md:grid-cols-2 gap-5">

          <Input
            label="City"
            value={formData.city}
            onChange={(v) => updateField("city", v)}
            placeholder="City"
          />

          <Input
            label="State"
            value={formData.state}
            onChange={(v) => updateField("state", v)}
            placeholder="State"
          />

        </div>

      </div>

    </div>
  );
};


/* Step 4 */

const DematStep = ({ formData, updateField }) => {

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
          onChange={(v) => updateField("bankName", v)}
          placeholder="Example Bank"
        />

        <Select
          label="Account Type"
          value={formData.accountType}
          onChange={(v) => updateField("accountType", v)}
          options={[
            "Savings",
            "Current",
          ]}
        />

      </div>

    </div>
  );
};


/* Step 5 */

const TradingStep = ({ formData, updateField }) => {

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
            onChange={(v) => updateField("equity", v)}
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


/* Helpers */

const StepHeading = ({ title, description }) => (

  <div className="mb-8">

    <h2 className="text-2xl font-bold mb-2">
      {title}
    </h2>

    <p className="text-sm text-[#8c95a5]">
      {description}
    </p>

  </div>

);


const Select = ({
  label,
  value,
  onChange,
  options,
}) => (

  <div>

    <label className="block text-sm text-[#a1a9b8] mb-2">
      {label}
    </label>

    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-12 px-4 rounded-lg bg-[#080b11] border border-white/10 text-white outline-none focus:border-[#00d09c]"
    >

      <option value="">
        Select
      </option>

      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}

    </select>

  </div>
);


const AccountInfo = ({ label, value }) => (

  <div>

    <p className="text-xs text-[#697386]">
      {label}
    </p>

    <p className="font-semibold mt-1">
      {value}
    </p>

  </div>

);


const CheckBox = ({
  checked,
  onChange,
  title,
  description,
}) => (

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


const Feature = ({ icon, title, text }) => (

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

export default Signup;