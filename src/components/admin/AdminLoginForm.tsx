"use client";

import { useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import {
  loginAdminAction,
  requestPasswordResetAction,
  updateAdminPasswordAction,
  verifyMfaChallengeAction,
} from "@/actions/auth";
import { AppIcon } from "@/components/icons/IconRegistry";
import { MayonLogo } from "@/components/website/MayonLogo";
import { LUXURY_EASE } from "@/components/animations";
import { sanitizeRedirectPath } from "@/lib/security/sanitize";

type ViewMode = "login" | "forgot" | "mfa" | "reset";

export function AdminLoginForm({
  clinicName,
  logoUrl,
}: {
  clinicName: string;
  logoUrl: string;
}) {
  const searchParams = useSearchParams();
  const reduceMotion = useReducedMotion();

  const initialMode: ViewMode = searchParams.get("mode") === "reset" ? "reset" : "login";
  const nextParam = sanitizeRedirectPath(searchParams.get("next"), "/admin");
  const urlError = searchParams.get("error");

  const [mode, setMode] = useState<ViewMode>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [mfaCode, setMfaCode] = useState("");
  const [factorId, setFactorId] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(
    urlError === "unauthorized"
      ? "Access denied. Please sign in with an active clinic administrator account."
      : urlError === "config"
        ? "Supabase configuration missing in server environment."
        : null
  );
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [loggedInSuccess, setLoggedInSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    if (!email.trim() || !password) {
      setErrorMsg("Please enter both your email address and password.");
      return;
    }

    startTransition(async () => {
      const formData = new FormData();
      formData.set("email", email.trim());
      formData.set("password", password);
      formData.set("next", nextParam);

      const res = await loginAdminAction({}, formData);
      if (res.requiresMfa && res.factorId) {
        setFactorId(res.factorId);
        setInfoMsg(res.message ?? "Enter your 6-digit MFA verification code.");
        setMode("mfa");
        return;
      }

      if (res.error) {
        setErrorMsg(res.error);
        return;
      }

      if (res.success) {
        setLoggedInSuccess(true);
        toast.success("Welcome back to Mayon Admin.");
        const target = sanitizeRedirectPath(res.redirectTo, "/admin");
        window.setTimeout(() => {
          window.location.assign(target);
        }, reduceMotion ? 50 : 350);
      }
    });
  };

  const handleMfaVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    startTransition(async () => {
      const res = await verifyMfaChallengeAction(factorId, mfaCode, nextParam);
      if (res.error) {
        setErrorMsg(res.error);
        return;
      }
      if (res.success) {
        setLoggedInSuccess(true);
        const target = sanitizeRedirectPath(res.redirectTo, "/admin");
        window.location.assign(target);
      }
    });
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    startTransition(async () => {
      const fd = new FormData();
      fd.set("email", email.trim());
      const res = await requestPasswordResetAction({}, fd);
      if (res.error) {
        setErrorMsg(res.error);
        return;
      }
      setInfoMsg(res.message ?? "Password recovery instructions sent.");
    });
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    startTransition(async () => {
      const res = await updateAdminPasswordAction(newPassword);
      if (res.error) {
        setErrorMsg(res.error);
        return;
      }
      setInfoMsg(res.message ?? "Password updated.");
      setMode("login");
    });
  };

  return (
    <motion.div
      initial={reduceMotion ? undefined : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: LUXURY_EASE }}
      className="card-luxury w-full overflow-hidden rounded-3xl border-[#DDDCD5] bg-white p-6 shadow-[0_24px_64px_rgba(24,56,45,0.1)] sm:p-9"
    >
      <div className="flex flex-col items-start text-left sm:items-center sm:text-center">
        <div className="lg:hidden">
          <MayonLogo
            logoUrl={logoUrl}
            alt={clinicName}
            tone="forest"
            className="w-[165px]"
          />
        </div>
        <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#DDDCD5] bg-[#E1E8DF]/65 px-3 py-1 font-body text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#234638] lg:mt-0">
          <AppIcon name="Lock" className="h-3.5 w-3.5" />
          <span>Authorized Clinic Portal</span>
        </div>
        <h1 className="mt-3.5 font-heading text-[28px] font-semibold leading-tight tracking-[-0.02em] text-[#262724] sm:text-[30px]">
          {mode === "forgot"
            ? "Reset Password"
            : mode === "mfa"
              ? "Two-Factor Verification"
              : mode === "reset"
                ? "Set New Password"
                : "Administrator Sign In"}
        </h1>
        <p className="mt-1.5 font-body text-[13.5px] leading-relaxed text-[#6B7069]">
          {mode === "forgot"
            ? "Enter your administrator email to receive a secure recovery link."
            : mode === "mfa"
              ? "Verify your identity with your 6-digit authenticator code."
              : mode === "reset"
                ? "Choose a strong password for your administrator account."
                : "Sign in to manage treatments, multi-brand CMS pages, and enquiries."}
        </p>
      </div>

      {loggedInSuccess ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6 flex flex-col items-center rounded-xl border border-emerald-700/25 bg-emerald-50 p-6 text-center text-emerald-950"
        >
          <AppIcon name="CheckCircle2" className="h-9 w-9 text-emerald-700" />
          <p className="mt-2 font-heading text-[18px] font-semibold">Authentication Verified</p>
          <p className="mt-1 font-body text-[13px] text-emerald-800">
            Redirecting to clinic dashboard…
          </p>
        </motion.div>
      ) : null}

      {errorMsg ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 font-body text-[13px] text-rose-900"
        >
          <AppIcon name="AlertCircle" className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
          <span>{errorMsg}</span>
        </div>
      ) : null}

      {infoMsg ? (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#234638]/25 bg-[#E1E8DF]/60 px-3.5 py-2.5 font-body text-[13px] text-[#18382D]"
        >
          <AppIcon name="CheckCircle2" className="mt-0.5 h-4 w-4 shrink-0 text-[#234638]" />
          <span>{infoMsg}</span>
        </div>
      ) : null}

      {!loggedInSuccess && mode === "login" ? (
        <form onSubmit={handleLogin} className="mt-6 space-y-4" noValidate>
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7069]"
            >
              Email Address
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 z-10 flex w-11 items-center justify-center text-[#6B7069]">
                <AppIcon name="Mail" className="h-4 w-4" />
              </span>
              <input
                id="admin-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="manager@mayonaesthetics.com"
                className="input-luxury min-h-[48px] pl-11"
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="admin-password"
                className="font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7069]"
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null);
                  setInfoMsg(null);
                  setMode("forgot");
                }}
                className="focus-luxury rounded font-body text-[12px] font-medium text-[#234638] hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-0 z-10 flex w-11 items-center justify-center text-[#6B7069]">
                <AppIcon name="Lock" className="h-4 w-4" />
              </span>
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="input-luxury min-h-[48px] pl-11 pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="focus-luxury absolute right-1.5 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#6B7069] hover:bg-[#F8F5EF] hover:text-[#234638]"
              >
                <AppIcon name={showPassword ? "EyeOff" : "Eye"} className="h-4 w-4" />
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="btn-luxury btn-luxury-primary focus-luxury mt-2 w-full disabled:opacity-60"
          >
            {isPending ? "Signing In…" : "Sign In to Dashboard"}
          </button>
        </form>
      ) : null}

      {!loggedInSuccess && mode === "mfa" ? (
        <form onSubmit={handleMfaVerify} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-mfa-code"
              className="mb-1.5 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7069]"
            >
              6-Digit Authenticator Code
            </label>
            <input
              id="admin-mfa-code"
              type="text"
              inputMode="numeric"
              maxLength={6}
              required
              value={mfaCode}
              onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ""))}
              placeholder="000000"
              className="input-luxury text-center text-lg tracking-[0.4em]"
            />
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="btn-luxury btn-luxury-primary focus-luxury w-full disabled:opacity-60"
          >
            {isPending ? "Verifying…" : "Verify & Continue"}
          </button>
          <button
            type="button"
            onClick={() => setMode("login")}
            className="btn-luxury btn-luxury-outline focus-luxury w-full"
          >
            Back to Sign In
          </button>
        </form>
      ) : null}

      {!loggedInSuccess && mode === "forgot" ? (
        <form onSubmit={handleForgot} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="reset-email"
              className="mb-1.5 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7069]"
            >
              Administrator Email
            </label>
            <input
              id="reset-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="manager@mayonaesthetics.com"
              className="input-luxury"
            />
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="btn-luxury btn-luxury-primary focus-luxury w-full disabled:opacity-60"
          >
            {isPending ? "Sending Link…" : "Send Recovery Link"}
          </button>
          <button
            type="button"
            onClick={() => {
              setErrorMsg(null);
              setInfoMsg(null);
              setMode("login");
            }}
            className="btn-luxury btn-luxury-outline focus-luxury w-full"
          >
            Back to Sign In
          </button>
        </form>
      ) : null}

      {!loggedInSuccess && mode === "reset" ? (
        <form onSubmit={handleResetPassword} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="new-password"
              className="mb-1.5 block font-body text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7069]"
            >
              New Password (min 8 chars)
            </label>
            <input
              id="new-password"
              type="password"
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="input-luxury"
            />
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="btn-luxury btn-luxury-primary focus-luxury w-full disabled:opacity-60"
          >
            {isPending ? "Updating…" : "Update Password"}
          </button>
        </form>
      ) : null}

      <p className="mt-6 border-t border-[#DDDCD5] pt-4 text-center font-body text-[11.5px] text-[#6B7069]">
        Access restricted to authorized {clinicName} personnel. Public registration is disabled.
      </p>
    </motion.div>
  );
}
