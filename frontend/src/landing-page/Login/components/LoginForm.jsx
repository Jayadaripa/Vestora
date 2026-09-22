import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, ArrowRight, Check, Loader2, AlertCircle } from "lucide-react";

/* ---------- Service placeholder ----------
   Keep API calls out of the component so swapping in the real
   Express endpoint later only touches this one function. */
async function loginUser({ email, password, remember }) {
  // TODO: replace with the real request, e.g.
  // const res = await fetch("/api/auth/login", { method: "POST", ... });
  // if (!res.ok) throw new Error("Incorrect email or password.");
  await new Promise((resolve) => setTimeout(resolve, 900));
  console.log("Login submitted", { email, remember });
}

/* ---------- Validation ---------- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ email, password }) {
  const errors = {};

  if (!email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!EMAIL_RE.test(email.trim())) {
    errors.email = "Enter a valid email, like you@example.com.";
  }

  if (!password) {
    errors.password = "Enter your password.";
  }

  return errors;
}

/* ---------- Shared input styles ---------- */
const inputBase =
  "w-full rounded-lg border bg-[#080E14] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#64748B] focus:ring-1";

const inputNormal =
  "border-[#2A3B4D] hover:border-[#35495E] focus:border-[#24C7AE] focus:ring-[#24C7AE]";

const inputInvalid =
  "border-[#e5484d] focus:border-[#e5484d] focus:ring-[#e5484d]";

export default function LoginForm() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const errors = validate(values);
  const fieldError = (name) =>
    (touched[name] || submitAttempted) && errors[name] ? errors[name] : "";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (serverError) setServerError("");
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setServerError("");

    if (errors.email) {
      emailRef.current?.focus();
      return;
    }
    if (errors.password) {
      passwordRef.current?.focus();
      return;
    }

    try {
      setLoading(true);
      await loginUser({
        email: values.email.trim(),
        password: values.password,
        remember,
      });
      // TODO: navigate to the dashboard after a successful login
    } catch (err) {
      setServerError(
        err?.message || "We couldn't sign you in. Check your details and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const emailError = fieldError("email");
  const passwordError = fieldError("password");

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Server error */}
      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-[#e5484d]/40 bg-[#e5484d]/10 px-4 py-3 text-sm text-[#ff9599]"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-[#E2E8F0]"
        >
          Email address
        </label>

        <input
          ref={emailRef}
          id="email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(emailError)}
          aria-describedby={emailError ? "email-error" : undefined}
          className={`${inputBase} ${emailError ? inputInvalid : inputNormal}`}
        />

        {emailError && (
          <p id="email-error" className="mt-1.5 text-xs text-[#ff7b80]">
            {emailError}
          </p>
        )}
      </div>

      {/* Password */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-[#E2E8F0]"
          >
            Password
          </label>

          <Link
            to="/forgot-password"
            className="rounded text-xs font-medium text-[#24C7AE] transition hover:text-[#35D8BE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24C7AE]/50"
          >
            Forgot password?
          </Link>
        </div>

        <div className="relative">
          <input
            ref={passwordRef}
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(passwordError)}
            aria-describedby={passwordError ? "password-error" : undefined}
            className={`${inputBase} pr-12 ${
              passwordError ? inputInvalid : inputNormal
            }`}
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#94A3B8] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24C7AE]/50"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {passwordError && (
          <p id="password-error" className="mt-1.5 text-xs text-[#ff7b80]">
            {passwordError}
          </p>
        )}
      </div>

      {/* Remember me */}
      <label
        htmlFor="remember"
        className="flex w-fit cursor-pointer select-none items-center gap-2.5 text-sm text-[#94A3B8]"
      >
        <span className="relative flex h-4 w-4 items-center justify-center">
          <input
            id="remember"
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-[#2A3B4D] bg-[#080E14] outline-none transition checked:border-[#24C7AE] checked:bg-[#24C7AE] hover:border-[#35495E] focus-visible:ring-2 focus-visible:ring-[#24C7AE]/50"
          />
          <Check
            size={12}
            strokeWidth={3}
            className="pointer-events-none absolute text-[#07100F] opacity-0 transition-opacity peer-checked:opacity-100"
          />
        </span>
        Remember me
      </label>

      {/* Sign in */}
      <button
        type="submit"
        disabled={loading}
        className="group flex w-full items-center justify-center gap-2 rounded-lg bg-[#24C7AE] px-5 py-3 text-sm font-semibold text-[#07100F] transition duration-200 hover:bg-[#35D8BE] hover:shadow-[0_0_25px_rgba(36,199,174,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24C7AE]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1620] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:bg-[#24C7AE] disabled:hover:shadow-none"
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Signing in…
          </>
        ) : (
          <>
            Sign in
            <ArrowRight
              size={18}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </>
        )}
      </button>

      {/* Divider */}
      <div className="flex items-center gap-4 py-1">
        <div className="h-px flex-1 bg-[#1E2B38]" />
        <span className="text-xs text-[#64748B]">OR</span>
        <div className="h-px flex-1 bg-[#1E2B38]" />
      </div>

      {/* Sign up */}
      <p className="text-center text-sm text-[#94A3B8]">
        Don't have an account?{" "}
        <Link
          to="/signup"
          className="rounded font-semibold text-[#24C7AE] transition hover:text-[#35D8BE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#24C7AE]/50"
        >
          Create one
        </Link>
      </p>
    </form>
  );
}
