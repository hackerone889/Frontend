import { GalleryVerticalEnd } from "lucide-react";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signUpService } from "@/services/API/authentication";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { authenticationValidateForm } from "@/utils/validationSchemas/authentication";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";

export default function Signup() {
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({role: 'researcher'});
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const newErrors = await authenticationValidateForm(
      formData.role === "company" ? "companySignup" : "researcherSignup",
      formData
    );

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    try {
      const response = await signUpService({ data: formData });

      if (response && response.status === 200 && response.data.data.token) {
        localStorage.setItem("authToken", response.data.data.token);
        toast.success(response.data.message || "Successfully!");
        navigate("/otp");
      }
    } catch (error) {
      setErrors({
        submit:
          error?.response?.data?.message || "Signup failed. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    setIsLoading(true);
  };

  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-4 sm:p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className={cn("flex flex-col gap-6")}>
          <form onSubmit={handleSubmit} className="w-full">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center gap-1 text-center">
                <a
                  onClick={() => navigate("/")}
                  className="flex flex-col items-center gap-2 font-medium"
                >
                  <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <GalleryVerticalEnd className="size-6" />
                  </div>
                  <span className="sr-only">Acme Inc.</span>
                </a>
                <h1 className="text-xl font-bold">Welcome to Acme Inc.</h1>
                <p className="text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <a
                    href="/"
                    className="font-medium text-primary hover:underline"
                  >
                    Sign in
                  </a>
                </p>
              </div>

              {errors.submit && (
                <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                  {errors.submit}
                </div>
              )}

              <Tabs
                defaultValue="researcher"
                className="w-full"
                onValueChange={(value) =>
                  setFormData({ ...formData, role: value })
                }
              >
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="researcher">Researcher</TabsTrigger>
                  <TabsTrigger value="company">Company</TabsTrigger>
                </TabsList>

                <TabsContent
                  value="researcher"
                  className="flex flex-col gap-6 mt-4"
                >
                  <Card>
                    <CardContent className="grid gap-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-2">
                          <label
                            htmlFor="firstName"
                            className="text-sm font-medium"
                          >
                            First Name
                          </label>
                          <Input
                            id="firstName"
                            type="text"
                            placeholder="John"
                            value={formData.firstName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                firstName: e.target.value,
                              })
                            }
                            aria-invalid={!!errors.firstName}
                            aria-describedby={
                              errors.firstName ? "firstName-error" : undefined
                            }
                            disabled={isLoading}
                          />
                          {errors.firstName && (
                            <p
                              id="firstName-error"
                              className="text-xs text-destructive"
                            >
                              {errors.firstName}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-2">
                          <label
                            htmlFor="lastName"
                            className="text-sm font-medium"
                          >
                            Last Name
                          </label>
                          <Input
                            id="lastName"
                            type="text"
                            placeholder="Doe"
                            value={formData.lastName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                lastName: e.target.value,
                              })
                            }
                            aria-invalid={!!errors.lastName}
                            aria-describedby={
                              errors.lastName ? "lastName-error" : undefined
                            }
                            disabled={isLoading}
                          />
                          {errors.lastName && (
                            <p
                              id="lastName-error"
                              className="text-xs text-destructive"
                            >
                              {errors.lastName}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-sm font-medium">
                          Email
                        </label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="m@example.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          aria-invalid={!!errors.email}
                          aria-describedby={
                            errors.email ? "email-error" : undefined
                          }
                          disabled={isLoading}
                        />
                        {errors.email && (
                          <p
                            id="email-error"
                            className="text-xs text-destructive"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent
                  value="company"
                  className="flex flex-col gap-6 mt-4"
                >
                  <Card>
                    <CardContent className="grid gap-6 ">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-2">
                          <label
                            htmlFor="firstName"
                            className="text-sm font-medium"
                          >
                            First Name
                          </label>
                          <Input
                            id="firstName"
                            type="text"
                            placeholder="John"
                            value={formData.firstName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                firstName: e.target.value,
                              })
                            }
                            aria-invalid={!!errors.firstName}
                            aria-describedby={
                              errors.firstName ? "firstName-error" : undefined
                            }
                            disabled={isLoading}
                          />
                          {errors.firstName && (
                            <p
                              id="firstName-error"
                              className="text-xs text-destructive"
                            >
                              {errors.firstName}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-2">
                          <label
                            htmlFor="lastName"
                            className="text-sm font-medium"
                          >
                            Last Name
                          </label>
                          <Input
                            id="lastName"
                            type="text"
                            placeholder="Doe"
                            value={formData.lastName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                lastName: e.target.value,
                              })
                            }
                            aria-invalid={!!errors.lastName}
                            aria-describedby={
                              errors.lastName ? "lastName-error" : undefined
                            }
                            disabled={isLoading}
                          />
                          {errors.lastName && (
                            <p
                              id="lastName-error"
                              className="text-xs text-destructive"
                            >
                              {errors.lastName}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-sm font-medium">
                          Email
                        </label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="m@example.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          aria-invalid={!!errors.email}
                          aria-describedby={
                            errors.email ? "email-error" : undefined
                          }
                          disabled={isLoading}
                        />
                        {errors.email && (
                          <p
                            id="email-error"
                            className="text-xs text-destructive"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-2">
                          <label
                            htmlFor="companyName"
                            className="text-sm font-medium"
                          >
                            Company Name
                          </label>
                          <Input
                            id="companyName"
                            type="text"
                            placeholder="Enter company name"
                            value={formData.companyName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                companyName: e.target.value,
                              })
                            }
                            aria-invalid={!!errors.companyName}
                            aria-describedby={
                              errors.companyName
                                ? "companyName-error"
                                : undefined
                            }
                            disabled={isLoading}
                          />
                          {errors.companyName && (
                            <p
                              id="companyName-error"
                              className="text-xs text-destructive"
                            >
                              {errors.companyName}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-2">
                          <label
                            htmlFor="jobTitle"
                            className="text-sm font-medium"
                          >
                            Job Title
                          </label>
                          <Input
                            id="jobTitle"
                            type="text"
                            placeholder="Enter job title"
                            value={formData.jobTitle}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                jobTitle: e.target.value,
                              })
                            }
                            aria-invalid={!!errors.jobTitle}
                            aria-describedby={
                              errors.jobTitle ? "jobTitle-error" : undefined
                            }
                            disabled={isLoading}
                          />
                          {errors.jobTitle && (
                            <p
                              id="jobTitle-error"
                              className="text-xs text-destructive"
                            >
                              {errors.jobTitle}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-2">
                          <label
                            htmlFor="contactNumber"
                            className="text-sm font-medium"
                          >
                            Contact Number
                          </label>
                          <Input
                            id="contactNumber"
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            placeholder="Enter contact number"
                            value={formData.contactNumber}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                contactNumber: e.target.value,
                              })
                            }
                            aria-invalid={!!errors.contactNumber}
                            aria-describedby={
                              errors.contactNumber
                                ? "contactNumber-error"
                                : undefined
                            }
                            disabled={isLoading}
                          />
                          {errors.contactNumber && (
                            <p
                              id="contactNumber-error"
                              className="text-xs text-destructive"
                            >
                              {errors.contactNumber}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col gap-2">
                          <Label
                            htmlFor="country"
                            className="text-sm font-medium"
                          >
                            Country
                          </Label>
                          <Select
                            value={formData.country}
                            onValueChange={(value) =>
                              setFormData({ ...formData, country: value })
                            }
                          >
                            <SelectTrigger
                              id="country"
                              className={cn(
                                errors.country
                                  ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                                  : "border-gray-300 focus:ring-primary focus:border-primary"
                              )}
                              aria-invalid={!!errors.contactNumber}
                            >
                              <SelectValue placeholder="Select Country" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="india">India</SelectItem>
                              <SelectItem value="usa">USA</SelectItem>
                            </SelectContent>
                          </Select>
                          {errors.country && (
                            <p
                              id="country-error"
                              className="text-xs text-destructive"
                            >
                              {errors.country}
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>

              <Button
                type="submit"
                isDisable={isLoading}
                isLoading={isLoading}
                className="w-full"
              >
                Sign Up
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or
                  </span>
                </div>
              </div>

              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => handleSocialLogin("apple")}
                  isDisable={isLoading}
                  className="w-full"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="mr-2 h-4 w-4"
                  >
                    <path
                      d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
                      fill="currentColor"
                    />
                  </svg>
                  Apple
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => handleSocialLogin("google")}
                  isDisable={isLoading}
                  className="w-full"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="mr-2 h-4 w-4"
                  >
                    <path
                      d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                      fill="currentColor"
                    />
                  </svg>
                  Google
                </Button>
              </div>
            </div>
          </form>

          <p className="px-6 text-center text-xs text-muted-foreground">
            By clicking continue, you agree to our{" "}
            <a href="#" className="hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="hover:underline">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
