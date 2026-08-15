import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AccountStep from "./steps/AccountStep";
import PersonalStep from "./steps/PersonalStep";
import KycStep from "./steps/KycStep";
import DematStep from "./steps/DematStep";
import TradingStep from "./steps/TradingStep";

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
    navigate("/");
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

        {/* Form */}
        <div className="max-w-5xl mx-auto">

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

            {/* Navigation */}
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

        </div>

      </main>

    </div>
  );
};

export default Signup;