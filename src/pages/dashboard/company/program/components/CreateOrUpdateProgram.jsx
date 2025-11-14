import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Plus, X, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { programValidateForm } from "@/utils/validationSchemas/program";

export function CreateOrUpdateProgram({
  isOpenModel,
  setIsOpenModel,
  isEditMood,
  setIsEditMood,
  handleSubmit,
  isLoading,
  formData,
  setFormData,
  selectedProgram,
}) {
  const [scopeInput, setScopeInput] = useState("");
  const [outOfScopeInput, setOutOfScopeInput] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpenModel) {
      resetForm();
    } else if (isEditMood && selectedProgram) {
      setFormData({
        name: selectedProgram.name || "",
        description: selectedProgram.description || "",
        type: selectedProgram.type || "",
        visibility: selectedProgram.visibility || "public",
        status: selectedProgram.status || "draft",
        safeHarborEnabled: selectedProgram.safeHarborEnabled || false,
        minReward: selectedProgram.minReward || "",
        maxReward: selectedProgram.maxReward || "",
        scope: selectedProgram.scope || [],
        outOfScope: selectedProgram.outOfScope || [],
        rules: selectedProgram.rules || "",
        programId: selectedProgram._id || "",
      });
    }
    !isOpenModel && setIsEditMood(isOpenModel);
  }, [isOpenModel, isEditMood, selectedProgram]);

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      type: "",
      visibility: "public",
      status: "draft",
      safeHarborEnabled: false,
      minReward: "",
      maxReward: "",
      scope: [],
      outOfScope: [],
      rules: "",
    });
    setScopeInput("");
    setOutOfScopeInput("");
    setErrors({});
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const addScope = () => {
    if (scopeInput.trim() && !formData?.scope?.includes(scopeInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        scope: [...(prev.scope || []), scopeInput.trim()],
      }));
      setScopeInput("");
      if (errors.scope) {
        setErrors((prev) => ({
          ...prev,
          scope: "",
        }));
      }
    }
  };

  const removeScope = (index) => {
    setFormData((prev) => ({
      ...prev,
      scope: prev.scope.filter((_, i) => i !== index),
    }));
  };

  const addOutOfScope = () => {
    if (
      outOfScopeInput.trim() &&
      !formData?.outOfScope?.includes(outOfScopeInput.trim())
    ) {
      setFormData((prev) => ({
        ...prev,
        outOfScope: [...(prev.outOfScope || []), outOfScopeInput.trim()],
      }));
      setOutOfScopeInput("");
    }
  };

  const removeOutOfScope = (index) => {
    setFormData((prev) => ({
      ...prev,
      outOfScope: prev.outOfScope.filter((_, i) => i !== index),
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    const newErrors = await programValidateForm(
      isEditMood ? "createProgram" : "updateProgram",
      formData
    );

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    handleSubmit(e);
  };

  const handleClose = () => {
    resetForm();
    setIsOpenModel(false);
    setIsEditMood(false);
  };

  return (
    <Dialog open={isOpenModel} onOpenChange={setIsOpenModel}>
      <DialogContent
        className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto custom_scroll"
        style={{
          zIndex: 9999,
        }}
      >
        <DialogHeader>
          <DialogTitle>
            {isEditMood ? "Edit Program" : "Create Program"}
          </DialogTitle>
          <DialogDescription>
            {isEditMood
              ? "Update details of your existing program."
              : "Fill in details to create a new program."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit}>
          <div className="grid gap-6">
            <div className="grid gap-1">
              <Label htmlFor="name">
                Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                onChange={handleInputChange}
                placeholder="e.g., Security Bounty Program"
                disabled={isLoading}
                value={formData?.name || ""}
              />
              {errors.name && (
                <p id="name-error" className="text-xs text-destructive">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="grid gap-1 relative z-50">
              <Label htmlFor="programType">
                Program Type <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData?.type || ""}
                onValueChange={(value) => handleSelectChange("type", value)}
                disabled={isLoading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent className="z-[9999]">
                  <SelectItem value="bbp">Bug Bounty Program</SelectItem>
                  <SelectItem value="vdp">
                    Vulnerability Disclosure Program
                  </SelectItem>
                </SelectContent>
              </Select>
              {errors.type && (
                <p id="type-error" className="text-xs text-destructive">
                  {errors.type}
                </p>
              )}
            </div>

            <div className="grid gap-3">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                onChange={handleInputChange}
                placeholder="Describe your program..."
                disabled={isLoading}
                value={formData?.description || ""}
                rows={3}
              />
            </div>

            <div className="border-t pt-2">
              <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-100">
                Settings
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 relative z-40">
                  <Label htmlFor="visibility" className="text-sm font-medium">
                    Visibility
                  </Label>
                  <Select
                    value={formData?.visibility || ""}
                    onValueChange={(v) => handleSelectChange("visibility", v)}
                    disabled={isLoading}
                  >
                    <SelectTrigger id="visibility" className="w-full">
                      <SelectValue placeholder="Select visibility" />
                    </SelectTrigger>
                    <SelectContent className="z-[9999]">
                      <SelectItem value="public">Public</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col space-y-2">
                  <Label className="text-sm font-medium">Safe Harbor</Label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="safeHarborEnabled"
                      checked={formData?.safeHarborEnabled || false}
                      onChange={handleInputChange}
                      disabled={isLoading}
                      className="w-4 h-4 rounded border-gray-300 accent-black"
                    />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Enable Safe Harbor
                    </span>
                  </label>
                </div>
              </div>
            </div>

            <div className="border-t pt-2">
              <h3 className="text-lg font-semibold mb-4">Rewards</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Min Reward ($)</Label>
                  <Input
                    type="number"
                    name="minReward"
                    value={formData?.minReward || ""}
                    onChange={handleInputChange}
                    placeholder="0"
                    min="0"
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Max Reward ($)</Label>
                  <Input
                    type="number"
                    name="maxReward"
                    value={formData?.maxReward || ""}
                    onChange={handleInputChange}
                    placeholder="10000"
                    min="0"
                    disabled={isLoading}
                  />
                </div>
              </div>
            </div>

            <div className="border-t pt-2">
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold mb-2">
                  Scope <span className="text-red-500">*</span>
                </h3>
                <div className="flex gap-2">
                  <Input
                    value={scopeInput}
                    onChange={(e) => setScopeInput(e.target.value)}
                    placeholder="e.g., api.example.com"
                    disabled={isLoading}
                    onKeyPress={(e) => e.key === "Enter" && addScope()}
                  />
                  <Button
                    onClick={addScope}
                    disabled={isLoading || !scopeInput.trim()}
                    variant="outline"
                    type="button"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                {errors.scope && (
                  <p id="scope-error" className="text-xs text-destructive">
                    {errors.scope}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {formData?.scope?.map((item, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="flex items-center gap-1"
                  >
                    {item}
                    <button
                      type="button"
                      onClick={() => removeScope(index)}
                      className="hover:opacity-70"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            <div className="border-t pt-2">
              <h3 className="text-lg font-semibold mb-2">Out of Scope</h3>
              <div className="flex gap-2">
                <Input
                  value={outOfScopeInput}
                  onChange={(e) => setOutOfScopeInput(e.target.value)}
                  placeholder="e.g., test.example.com"
                  disabled={isLoading}
                  onKeyPress={(e) => e.key === "Enter" && addOutOfScope()}
                />
                <Button
                  onClick={addOutOfScope}
                  disabled={isLoading || !outOfScopeInput.trim()}
                  variant="outline"
                  type="button"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {formData?.outOfScope?.map((item, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="flex items-center gap-1"
                  >
                    {item}
                    <button
                      type="button"
                      onClick={() => removeOutOfScope(index)}
                      className="hover:opacity-70"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            <div className="border-t pt-2">
              <h3 className="text-lg font-semibold mb-2">Rules & Guidelines</h3>
              <Textarea
                name="rules"
                value={formData?.rules || ""}
                onChange={handleInputChange}
                placeholder="Enter program rules and guidelines..."
                disabled={isLoading}
                rows={4}
              />
            </div>
          </div>

          <DialogFooter className="mt-6">
            <DialogClose asChild>
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  {isEditMood ? "Updating..." : "Creating..."}
                </>
              ) : isEditMood ? (
                "Update Program"
              ) : (
                "Create Program"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
