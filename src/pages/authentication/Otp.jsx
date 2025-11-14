import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GalleryVerticalEnd } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { authenticationValidateForm } from "@/utils/validationSchemas/authentication";
import {
  resendOTPService,
  verifyOTPService,
} from "@/services/API/authentication";
import { toast } from "sonner";

function Otp() {
  const navigate = useNavigate();
  const [OTP, setOTP] = useState();
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const formData = { otp: OTP };
    const newErrors = await authenticationValidateForm("verifyOtp", formData);

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);

    try {
      const response = await verifyOTPService({ data: { otp: OTP } });
      if (response && response.status === 200 && response.data.data.token) {
        localStorage.setItem("authToken", response.data.data.token);
        toast.success(response.data.message || "Successfully!");
        navigate("/dashboard");
      }
    } catch (error) {
      setErrors({
        submit: error?.response?.data?.message || "Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async (e) => {
    e.preventDefault();
    setErrors({});

    setIsLoading(true);
    try {
      const response = await resendOTPService({ data: {} });
      if (response && response.status === 200) {
        toast.success(response.data.message || "Successfully!");
      }
    } catch (error) {
      setErrors({
        submit: error.response.data.message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className={cn("flex flex-col gap-6")}>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <a
                  href="#"
                  className="flex flex-col items-center gap-2 font-medium"
                >
                  <div className="flex size-8 items-center justify-center rounded-md">
                    <GalleryVerticalEnd className="size-6" />
                  </div>
                  <span className="sr-only">Acme Inc.</span>
                </a>
                <h1 className="text-xl font-bold">Enter verification code</h1>
                <FieldDescription>
                  We sent a 6-digit code to your email address
                </FieldDescription>
              </div>
              {errors.submit && (
                <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                  {errors.submit}
                </div>
              )}
              <Field>
                <FieldLabel htmlFor="otp" className="sr-only">
                  Verification code
                </FieldLabel>
                <InputOTP
                  maxLength={6}
                  id="otp"
                  containerClassName="gap-4"
                  value={OTP}
                  onChange={(value) => setOTP(value)}
                >
                  <InputOTPGroup className="gap-2.5 *:data-[slot=input-otp-slot]:h-16 *:data-[slot=input-otp-slot]:w-12 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border *:data-[slot=input-otp-slot]:text-xl">
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup className="gap-2.5 *:data-[slot=input-otp-slot]:h-16 *:data-[slot=input-otp-slot]:w-12 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border *:data-[slot=input-otp-slot]:text-xl">
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
                {errors.otp && (
                  <p
                    id="name-error"
                    className="text-xs text-destructive flex justify-center"
                  >
                    {errors.otp}
                  </p>
                )}
                <FieldDescription className="text-center">
                  Didn&apos;t receive the code?{" "}
                  <a href="#" onClick={handleResendOTP}>
                    Resend
                  </a>
                </FieldDescription>
              </Field>
              <Field>
                <Button
                  type="submit"
                  isLoading={isLoading}
                  isDisable={isLoading}
                >
                  {"Verify"}
                </Button>
              </Field>
            </FieldGroup>
          </form>
          <FieldDescription className="px-6 text-center">
            By clicking continue, you agree to our{" "}
            <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
          </FieldDescription>
        </div>
      </div>
    </div>
  );
}

export default Otp;
