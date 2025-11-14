"use client";

import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Upload, Pencil, X, Save } from "lucide-react";
import {
  getCompanyInfoService,
  updateCompanyInfoService,
} from "@/services/API/company";
import { companyValidateForm } from "@/utils/validationSchemas/company";
import { toast } from "sonner";

export default function MyCompany() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [logoPreview, setLogoPreview] = useState("");
  const [formData, setFormData] = useState();
  const [isEditMode, setIsEditMode] = useState(false);

  const industries = [
    "Technology",
    "Finance",
    "Healthcare",
    "Retail",
    "Manufacturing",
    "Real Estate",
    "Education",
    "Entertainment",
    "Hospitality",
    "Other",
  ];

  const employeeSizes = [
    "1-10",
    "11-50",
    "51-200",
    "201-500",
    "501-1000",
    "1000+",
  ];

  useEffect(() => {
    fetchCompanyData();
  }, []);

  const fetchCompanyData = async () => {
    try {
      setLoading(true);
      const response = await getCompanyInfoService({ data: {} });
      if (response && response.status === 200 && response.data.data) {
        const data = response.data.data;
        setFormData({
          name: data.name || "",
          jobTitle: data.jobTitle || "",
          website: data.website || "",
          logo: data.logo || "",
          description: data.description || "",
          industry: data.industry || "",
          employee: data.employee || "",
          companyId: data._id,
        });
        if (data.logo) setLogoPreview(data.logo);
      }
    } catch (err) {
      console.error("Error fetching company data:", err);
      toast.error("Failed to load company information");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) return toast.error("Please upload an image file");
      if (file.size > 5 * 1024 * 1024) return toast.error("File size must be less than 5MB");

      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
        setFormData((prev) => ({ ...prev, logo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    try {
      setErrors({});
      setLoading(true);

      const newErrors = await companyValidateForm("updateCompany", formData);
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }

      const response = await updateCompanyInfoService({ data: formData });
      if (response && response.status === 200 && response.data.data) {
        toast.success(response.data.message || "Company information updated successfully!");
        setIsEditMode(false);
      } else {
        toast.error("Failed to update company information");
      }
    } catch (err) {
      console.error("Error updating company:", err);
      toast.error("An error occurred while updating your profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="m-3 shadow-none border-0 bg-transparent">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-2xl">My Company</CardTitle>
          <CardDescription>View and manage your company profile</CardDescription>
        </div>

        {!isEditMode ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditMode(true)}
            disabled={loading}
          >
            <Pencil className="w-4 h-4 mr-2" />
            Edit
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditMode(false)}
              disabled={loading}
            >
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleSubmit}
              disabled={loading}
            >
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        )}
      </CardHeader>

      <CardContent>
        <div className="space-y-6">
          {/* Logo Section */}
          <Card className="border rounded-md shadow-none bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">Company Logo</CardTitle>
              <CardDescription>Upload your company logo (PNG, JPG, GIF — Max 5MB)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-700">
                  {logoPreview ? (
                    <img
                      src={logoPreview}
                      alt="Company Logo"
                      className="w-full h-full object-contain p-2"
                    />
                  ) : (
                    <Upload className="w-8 h-8 text-slate-400" />
                  )}
                </div>
                {isEditMode && (
                  <label className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                      disabled={loading}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full cursor-pointer"
                      onClick={(e) =>
                        e.currentTarget.parentElement.querySelector("input").click()
                      }
                      disabled={loading}
                    >
                      Choose Logo
                    </Button>
                  </label>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Company Info Section */}
          <Card className="border rounded-md shadow-none bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle>Company Information</CardTitle>
              <CardDescription>Manage your company details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Company Name & Job Title */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Company Name *</label>
                  <Input
                    name="name"
                    value={formData?.name || ""}
                    onChange={handleInputChange}
                    placeholder="Enter company name"
                    disabled={!isEditMode || loading}
                  />
                  {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Job Title *</label>
                  <Input
                    name="jobTitle"
                    value={formData?.jobTitle || ""}
                    onChange={handleInputChange}
                    placeholder="e.g., CEO, Manager"
                    disabled={!isEditMode || loading}
                  />
                  {errors.jobTitle && (
                    <p className="text-xs text-destructive">{errors.jobTitle}</p>
                  )}
                </div>
              </div>

              {/* Website & Industry */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Website</label>
                  <Input
                    type="url"
                    name="website"
                    value={formData?.website || ""}
                    onChange={handleInputChange}
                    placeholder="https://example.com"
                    disabled={!isEditMode || loading}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Industry</label>
                  <Select
                    value={formData?.industry || ""}
                    onValueChange={(value) =>
                      setFormData((prev) => ({ ...prev, industry: value }))
                    }
                    disabled={!isEditMode || loading}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select industry" />
                    </SelectTrigger>
                    <SelectContent>
                      {industries.map((ind) => (
                        <SelectItem key={ind} value={ind}>
                          {ind}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Employee Size */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Employee Size</label>
                <Select
                  value={formData?.employee || ""}
                  onValueChange={(value) =>
                    setFormData((prev) => ({ ...prev, employee: value }))
                  }
                  disabled={!isEditMode || loading}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select employee range" />
                  </SelectTrigger>
                  <SelectContent>
                    {employeeSizes.map((size) => (
                      <SelectItem key={size} value={size}>
                        {size} employees
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Company Description</label>
                <Textarea
                  name="description"
                  value={formData?.description || ""}
                  onChange={handleInputChange}
                  placeholder="Tell us about your company..."
                  rows={4}
                  disabled={!isEditMode || loading}
                />
              </div>
            </CardContent>
          </Card>

          {/* Info Section */}
          <Card className="border rounded-md shadow-none bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-base">Account Status</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Trial Status</p>
                <p className="font-semibold">Active</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Payment Status</p>
                <p className="font-semibold">None</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Member Since</p>
                <p className="font-semibold">Today</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Plan</p>
                <p className="font-semibold">Trial</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
}
