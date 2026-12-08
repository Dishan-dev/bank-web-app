import { InlineLoader } from "@/src/components/ui/loader";
import LoginImage from "@/public/login.png";
import { Suspense } from "react";
import { AuthShell } from "@/app/components/auth-shell";
import { OtpVerificationForm } from "./verify-otp-form";

export default function VerifyOtpPage() {
  return (
    <AuthShell
      panelTitle={
        <>
          Two-Factor
          <br />
          Verification
          <br />
          <span className="text-[#4bb5f3]">for Extra Security</span>
        </>
      }
      panelDescription="Use the one-time code sent to your email or phone to continue securely."
      panelImage={LoginImage}
      panelAlt="OTP verification visual"
      modeTogglePosition="right"
      contentSide="right"
    >
      <Suspense fallback={<InlineLoader label="Loading verification…" />}>
        <OtpVerificationForm />
      </Suspense>
    </AuthShell>
  );
}
