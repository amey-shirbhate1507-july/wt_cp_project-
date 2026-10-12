"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Phone, 
  Loader2, 
  CheckCircle2, 
  AlertCircle, 
  ArrowLeft,
  RefreshCw,
  Building2,
  Lock,
  UserCheck
} from "lucide-react";
import Appbar from "../components/screens/Appbar";
import FormInput from "../components/ui/elements/FormInput";
import { sendOtp, verifyOtp, login, LoginRequest } from "@/services/auth";
import { registerVendor, RegisterVendorReq } from "@/services/vendor/registerVendor";
import { registerCorporate, RegisterCorporateReq } from "@/services/corporate/registerCorporate";

const VendorRegisterInit: RegisterVendorReq = {
  name: "",
  location: "",
  mobileNumber: "",
  emailAddress: "",
  password: "",
};

const CorporateRegisterInit: RegisterCorporateReq = {
  companyName: "",
  companyLocation: "",
  companyAdminName: "",
  companyAdminMobileNumber: "",
  companyAdminEmailAddress: "",
  password: "",
  role: "ROLE_CORPORATE",
};

export default function LoginPage() {
  const router = useRouter();

  // Active view: 'login-phone' | 'login-otp' | 'password-login' | 'vendor-register' | 'corporate-register'
  const [viewState, setViewState] = useState<
    "login-phone" | "login-otp" | "password-login" | "vendor-register" | "corporate-register"
  >("login-phone");

  // Phone number state
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");

  // OTP state: 6 separate digits
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [otpError, setOtpError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(45);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [devOtp, setDevOtp] = useState<string | null>(null);

  // References for the 6 OTP input boxes
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Password login state
  const [passwordAuth, setPasswordAuth] = useState<LoginRequest>({
    mobileNumber: "",
    password: "",
  });

  // Registration states
  const [vendorRegister, setVendorRegister] = useState<RegisterVendorReq>(VendorRegisterInit);
  const [corporateRegister, setCorporateRegister] = useState<RegisterCorporateReq>(CorporateRegisterInit);

  // Countdown timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerActive && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timer]);

  // Focus the first OTP box when entering OTP view
  useEffect(() => {
    if (viewState === "login-otp") {
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 150);
    }
  }, [viewState]);

  // Format masked phone number: e.g. 89******2839
  const formatMaskedPhone = (num: string) => {
    const digits = num.replace(/\D/g, "");
    if (digits.length >= 6) {
      const start = digits.slice(0, 2);
      const end = digits.slice(-4);
      return `${start}******${end}`;
    }
    return digits || "89******2839";
  };

  // Handle phone input changes
  const handlePhoneChange = (val: string) => {
    // Only allow digits up to 10
    const cleaned = val.replace(/\D/g, "").slice(0, 10);
    setPhoneNumber(cleaned);
    if (phoneError) setPhoneError("");
  };

  // Generate OTP handler
  const handleGenerateOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = phoneNumber.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(cleaned)) {
      setPhoneError("Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9");
      return;
    }

    setLoading(true);
    setPhoneError("");
    try {
      const res = await sendOtp({ mobileNumber: cleaned });
      setDevOtp(res.devOtp || null);
      setOtp(["", "", "", "", "", ""]);
      setOtpError("");
      setSuccessMsg(res.message || "OTP sent successfully to your mobile number");
      setTimer(45);
      setIsTimerActive(true);
      setViewState("login-otp");
    } catch (err: any) {
      setPhoneError(err?.message || "Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // OTP single digit change handler
  const handleOtpChange = (value: string, index: number) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);
    if (otpError) setOtpError("");

    // Auto-advance to next input if digit entered
    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace navigation in OTP inputs
  const handleOtpKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    } else if (e.key === "Enter") {
      handleVerifyOtp();
    }
  };

  // Handle paste in OTP inputs
  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pastedData) return;

    const newOtp = [...otp];
    for (let i = 0; i < 6; i++) {
      newOtp[i] = pastedData[i] || "";
    }
    setOtp(newOtp);

    // Focus last filled or next input
    const nextIdx = Math.min(pastedData.length, 5);
    inputRefs.current[nextIdx]?.focus();
  };

  // Verify OTP handler
  const handleVerifyOtp = async () => {
    const fullOtp = otp.join("");
    if (fullOtp.length < 6) {
      setOtpError("Please enter the complete 6-digit OTP");
      return;
    }

    setLoading(true);
    setOtpError("");
    try {
      const resp = await verifyOtp({
        mobileNumber: phoneNumber,
        otp: fullOtp,
      });

      // Save token if available
      if (typeof window !== "undefined") {
        if (resp.token) localStorage.setItem("token", resp.token);
        localStorage.setItem("userPhone", phoneNumber);
      }

      setSuccessMsg("OTP verified successfully! Redirecting...");
      setTimeout(() => {
        router.push("/");
      }, 1000);
    } catch (err: any) {
      setOtpError(err?.message || "Invalid OTP. Please check and try again.");
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP handler
  const handleResendOtp = async () => {
    if (timer > 0) return;
    setLoading(true);
    setOtpError("");
    setSuccessMsg("");
    try {
      const res = await sendOtp({ mobileNumber: phoneNumber });
      setDevOtp(res.devOtp || null);
      setOtp(["", "", "", "", "", ""]);
      setTimer(45);
      setIsTimerActive(true);
      setSuccessMsg(res.message || "New OTP sent successfully");
      inputRefs.current[0]?.focus();
    } catch (err: any) {
      setOtpError(err?.message || "Failed to resend OTP.");
    } finally {
      setLoading(false);
    }
  };

  // Change phone number handler
  const handleChangePhone = () => {
    setOtp(["", "", "", "", "", ""]);
    setOtpError("");
    setSuccessMsg("");
    setIsTimerActive(false);
    setViewState("login-phone");
  };

  // Handlers for optional password / vendor / corporate flows
  const handlePasswordLogin = async () => {
    setLoading(true);
    try {
      const resp = await login(passwordAuth);
      if (typeof window !== "undefined" && resp.token) {
        localStorage.setItem("token", resp.token);
      }
      setSuccessMsg("Logged in successfully! Redirecting...");
      setTimeout(() => router.push("/"), 1000);
    } catch {
      setPhoneError("Login failed. Check your mobile number and password.");
    } finally {
      setLoading(false);
    }
  };

  const handleVendorSubmit = async () => {
    setLoading(true);
    try {
      await registerVendor(vendorRegister);
      setSuccessMsg("Vendor registered successfully!");
      setTimeout(() => setViewState("login-phone"), 1500);
    } catch {
      setPhoneError("Registration failed. Please check information.");
    } finally {
      setLoading(false);
    }
  };

  const handleCorporateSubmit = async () => {
    setLoading(true);
    try {
      await registerCorporate(corporateRegister);
      setSuccessMsg("Corporate registered successfully!");
      setTimeout(() => setViewState("login-phone"), 1500);
    } catch {
      setPhoneError("Corporate registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex flex-col justify-between selection:bg-[#1b6b3e]/20 selection:text-[#1b6b3e]">
      {/* Top Navbar */}
      <Appbar />

      {/* Main Content Area */}
      <main className="flex-1 flex items-center justify-center pt-24 sm:pt-28 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-24">
          
          {/* Left Column: Sanjivani Logo */}
          <div className="flex-1 flex flex-col items-center justify-center text-center max-w-[340px] sm:max-w-[420px] lg:max-w-[460px]">
            <Link href="/" className="inline-block transition-transform hover:scale-[1.02] duration-200">
              <Image
                src="/images/sanjivani-logo.png"
                alt="Sanjivani - Building a better tomorrow"
                width={480}
                height={300}
                priority
                className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-sm"
              />
            </Link>
          </div>

          {/* Right Column: Card Container */}
          <div className="w-full max-w-[440px]">
            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100 p-7 sm:p-9 transition-all">

              {/* ────────────────────────────────────────────────────────── */}
              {/* STEP 1: WELCOME BACK / ENTER PHONE NUMBER                  */}
              {/* ────────────────────────────────────────────────────────── */}
              {viewState === "login-phone" && (
                <div>
                  <h2 className="text-2xl sm:text-[28px] font-bold text-[#14532d] text-center mb-1 tracking-tight">
                    Welcome Back
                  </h2>
                  <p className="text-center text-xs sm:text-sm mb-6">
                    <span className="text-[#ea580c] font-medium">Please log in to continue</span>{" "}
                    <span className="text-[#0284c7] font-medium">your healthcare journey.</span>
                  </p>

                  <form onSubmit={handleGenerateOtp} className="space-y-4">
                    <div>
                      <label
                        htmlFor="phoneNumber"
                        className="block text-xs sm:text-sm font-semibold text-gray-700 mb-1.5"
                      >
                        Phone Number
                      </label>
                      <div
                        className={`flex items-center border rounded-lg px-3.5 py-3 bg-white transition-all ${
                          phoneError
                            ? "border-red-400 focus-within:ring-2 focus-within:ring-red-100"
                            : "border-gray-200 focus-within:border-[#1b6b3e] focus-within:ring-2 focus-within:ring-[#1b6b3e]/15"
                        }`}
                      >
                        <Phone className="w-4 h-4 text-gray-400 mr-2.5 flex-shrink-0" />
                        <input
                          id="phoneNumber"
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          value={phoneNumber}
                          onChange={(e) => handlePhoneChange(e.target.value)}
                          placeholder="Enter your phone number"
                          className="w-full text-sm text-gray-800 placeholder:text-gray-400 outline-none bg-transparent font-normal"
                        />
                      </div>

                      {phoneError && (
                        <p className="text-xs text-red-500 mt-1.5 flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{phoneError}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={loading || phoneNumber.length < 10}
                      className="w-full mt-6 py-3.5 bg-[#1b6b3e] hover:bg-[#155a33] active:bg-[#114728] text-white font-semibold text-sm sm:text-base rounded-lg transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Sending OTP...</span>
                        </>
                      ) : (
                        "Generate OTP"
                      )}
                    </button>
                  </form>

                  {/* Secondary Options */}
                  <div className="mt-6 pt-5 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                    <button
                      type="button"
                      onClick={() => setViewState("corporate-register")}
                      className="hover:text-[#1b6b3e] transition-colors flex items-center gap-1"
                    >
                      <Building2 className="w-3.5 h-3.5" />
                      <span>Corporate Register</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewState("password-login")}
                      className="hover:text-[#1b6b3e] transition-colors flex items-center gap-1"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Password Login</span>
                    </button>
                  </div>
                </div>
              )}

              {/* ────────────────────────────────────────────────────────── */}
              {/* STEP 2: VERIFY OTP SCREEN                                   */}
              {/* ────────────────────────────────────────────────────────── */}
              {viewState === "login-otp" && (
                <div>
                  <h2 className="text-2xl sm:text-[28px] font-bold text-[#14532d] text-center mb-1.5 tracking-tight">
                    Verify your phone number
                  </h2>
                  <p className="text-center text-xs sm:text-sm text-gray-600 mb-1">
                    Enter the 6-digit OTP sent to your phone number.
                  </p>
                  <p className="text-center font-bold text-gray-800 text-sm sm:text-base tracking-wider mb-6">
                    {formatMaskedPhone(phoneNumber)}
                  </p>

                  {/* Development fallback alert if no external SMS gateway is configured yet */}
                  {devOtp && (
                    <div className="mb-4 py-2 px-3 bg-amber-50 border border-amber-200 rounded-lg text-center text-xs text-amber-800">
                      <span>SMS Gateway not configured in .env.local yet.</span>
                      <div className="mt-1 font-semibold text-amber-900">
                        Dispatched OTP: <span className="font-bold tracking-widest text-sm bg-white px-2 py-0.5 rounded border border-amber-300 ml-1 select-all">{devOtp}</span>
                      </div>
                    </div>
                  )}

                  {/* 6 Digit Input Boxes */}
                  <div className="flex justify-center items-center gap-2 sm:gap-3 mb-6">
                    {otp.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={(el) => {
                          inputRefs.current[idx] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(e.target.value, idx)}
                        onKeyDown={(e) => handleOtpKeyDown(e, idx)}
                        onPaste={handleOtpPaste}
                        className={`w-10 h-12 sm:w-12 sm:h-14 text-center text-lg sm:text-xl font-bold rounded-lg border transition-all outline-none bg-white ${
                          otpError
                            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100 text-red-600"
                            : digit
                            ? "border-[#1b6b3e] text-gray-900 focus:ring-2 focus:ring-[#1b6b3e]/20"
                            : "border-gray-300 text-gray-900 focus:border-[#1b6b3e] focus:ring-2 focus:ring-[#1b6b3e]/20"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Status Messages */}
                  {otpError && (
                    <p className="text-xs text-red-500 text-center mb-4 flex items-center justify-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{otpError}</span>
                    </p>
                  )}
                  {successMsg && (
                    <p className="text-xs text-emerald-600 text-center mb-4 flex items-center justify-center gap-1 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{successMsg}</span>
                    </p>
                  )}

                  {/* Verify OTP Button */}
                  <button
                    type="button"
                    onClick={handleVerifyOtp}
                    disabled={loading || otp.join("").length < 6}
                    className="w-full py-3.5 bg-[#1b6b3e] hover:bg-[#155a33] active:bg-[#114728] text-white font-semibold text-sm sm:text-base rounded-lg transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Verifying...</span>
                      </>
                    ) : (
                      "Verify OTP"
                    )}
                  </button>

                  {/* Timer & Change Phone */}
                  <div className="mt-5 text-center">
                    {timer > 0 ? (
                      <p className="text-xs sm:text-sm text-gray-600">
                        Resend OTP in{" "}
                        <span className="text-[#1b6b3e] font-bold">
                          00:{timer < 10 ? `0${timer}` : timer}
                        </span>
                      </p>
                    ) : (
                      <p className="text-xs sm:text-sm text-gray-600">
                        Didn&apos;t receive OTP?{" "}
                        <button
                          type="button"
                          onClick={handleResendOtp}
                          className="text-[#1b6b3e] font-bold hover:underline cursor-pointer"
                        >
                          Resend OTP
                        </button>
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={handleChangePhone}
                      className="block mx-auto mt-2 text-xs sm:text-sm text-gray-500 hover:text-gray-800 hover:underline transition-colors cursor-pointer"
                    >
                      Change phone number
                    </button>
                  </div>
                </div>
              )}

              {/* ────────────────────────────────────────────────────────── */}
              {/* OPTIONAL: PASSWORD LOGIN                                    */}
              {/* ────────────────────────────────────────────────────────── */}
              {viewState === "password-login" && (
                <div>
                  <button
                    type="button"
                    onClick={() => setViewState("login-phone")}
                    className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-800 mb-4 transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to OTP Login</span>
                  </button>

                  <h2 className="text-2xl font-bold text-[#14532d] text-center mb-1">
                    Password Login
                  </h2>
                  <p className="text-center text-xs text-gray-500 mb-6">
                    Enter your registered mobile number and password
                  </p>

                  <div className="space-y-3">
                    <FormInput
                      label="Mobile Number"
                      icon="phone"
                      type="tel"
                      placeholder="ENTER MOBILE NUMBER"
                      value={passwordAuth.mobileNumber}
                      onChange={(val) =>
                        setPasswordAuth((prev) => ({ ...prev, mobileNumber: val }))
                      }
                    />
                    <FormInput
                      label="Password"
                      icon="password"
                      type="password"
                      placeholder="ENTER PASSWORD"
                      value={passwordAuth.password}
                      onChange={(val) =>
                        setPasswordAuth((prev) => ({ ...prev, password: val }))
                      }
                    />
                  </div>

                  {phoneError && (
                    <p className="text-xs text-red-500 mt-2 text-center">{phoneError}</p>
                  )}
                  {successMsg && (
                    <p className="text-xs text-emerald-600 mt-2 text-center">{successMsg}</p>
                  )}

                  <button
                    type="button"
                    onClick={handlePasswordLogin}
                    disabled={loading}
                    className="w-full mt-6 py-3 bg-[#1b6b3e] hover:bg-[#155a33] text-white font-semibold rounded-lg text-sm transition-all"
                  >
                    {loading ? "Logging in..." : "LOGIN"}
                  </button>
                </div>
              )}

              {/* ────────────────────────────────────────────────────────── */}
              {/* OPTIONAL: CORPORATE REGISTRATION                           */}
              {/* ────────────────────────────────────────────────────────── */}
              {viewState === "corporate-register" && (
                <div>
                  <button
                    type="button"
                    onClick={() => setViewState("login-phone")}
                    className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-800 mb-4 transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back to Login</span>
                  </button>

                  <h2 className="text-xl font-bold text-[#14532d] text-center mb-1">
                    Corporate Register
                  </h2>
                  <p className="text-center text-xs text-gray-500 mb-4">
                    Register your company details
                  </p>

                  <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                    <FormInput
                      label="Company Name"
                      icon="user"
                      type="text"
                      placeholder="Enter Company Name"
                      value={corporateRegister.companyName}
                      onChange={(val) =>
                        setCorporateRegister((p) => ({ ...p, companyName: val }))
                      }
                    />
                    <FormInput
                      label="Company Location"
                      icon="location"
                      type="text"
                      placeholder="Enter Company Location"
                      value={corporateRegister.companyLocation}
                      onChange={(val) =>
                        setCorporateRegister((p) => ({ ...p, companyLocation: val }))
                      }
                    />
                    <FormInput
                      label="Admin Name"
                      icon="user"
                      type="text"
                      placeholder="Enter Admin Name"
                      value={corporateRegister.companyAdminName}
                      onChange={(val) =>
                        setCorporateRegister((p) => ({ ...p, companyAdminName: val }))
                      }
                    />
                    <FormInput
                      label="Admin Mobile Number"
                      icon="phone"
                      type="tel"
                      placeholder="Enter Admin Mobile Number"
                      value={corporateRegister.companyAdminMobileNumber}
                      onChange={(val) =>
                        setCorporateRegister((p) => ({ ...p, companyAdminMobileNumber: val }))
                      }
                    />
                    <FormInput
                      label="Admin Email"
                      icon="email"
                      type="email"
                      placeholder="Enter Admin Email"
                      value={corporateRegister.companyAdminEmailAddress}
                      onChange={(val) =>
                        setCorporateRegister((p) => ({ ...p, companyAdminEmailAddress: val }))
                      }
                    />
                    <FormInput
                      label="Password"
                      icon="password"
                      type="password"
                      placeholder="Enter Password"
                      value={corporateRegister.password}
                      onChange={(val) =>
                        setCorporateRegister((p) => ({ ...p, password: val }))
                      }
                    />
                  </div>

                  {phoneError && (
                    <p className="text-xs text-red-500 mt-2 text-center">{phoneError}</p>
                  )}
                  {successMsg && (
                    <p className="text-xs text-emerald-600 mt-2 text-center">{successMsg}</p>
                  )}

                  <button
                    type="button"
                    onClick={handleCorporateSubmit}
                    disabled={loading}
                    className="w-full mt-5 py-3 bg-[#1b6b3e] hover:bg-[#155a33] text-white font-semibold rounded-lg text-sm transition-all"
                  >
                    {loading ? "Registering..." : "SUBMIT REGISTRATION"}
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>
      </main>

      {/* Subtle Footer Note */}
      <footer className="text-center py-4 text-xs text-gray-500">
        © {new Date().getFullYear()} Sanjivani National Party. All rights reserved.
      </footer>
    </div>
  );
}
