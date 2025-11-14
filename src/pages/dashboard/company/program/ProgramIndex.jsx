import {
  createProgramService,
  listService,
  updateProgramService,
} from "@/services/API/program";
import ProgramList from "./components/ProgramList";
import { useEffect, useState } from "react";
import { CreateOrUpdateProgram } from "./components/CreateOrUpdateProgram";
import { toast } from "sonner";

export default function ProgramIndex() {
  const [programs, setPrograms] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalPages: 1,
    totalEntries: 0,
  });

  const [isOpenModel, setIsOpenModel] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditMood, setIsEditMood] = useState(false);
  const [formData, setFormData] = useState({});
  const [selectedProgram, setSelectedProgram] = useState();
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchPrograms(pagination.page);
  }, [pagination.page]);

  const fetchPrograms = async (page = 1, limit = 10) => {
    try {
      setIsLoading(true);

      const payload = {
        options: { page, limit, pagination: true },
        query: {},
        search: { keys: ["name"], value: search },
      };

      const response = await listService({ data: payload });

      if (response?.status === 200 && response.data?.data) {
        const data = response.data.data.list || [];
        const pg = response.data.data.pagination || {};

        setPrograms(data);
        setPagination({
          page: pg.current_page || 1,
          limit: pg.per_page || 10,
          totalPages: pg.total_pages || 1,
          totalEntries: pg.total_entries || data.length,
        });
      }
    } catch (err) {
      console.error("Error fetching programs:", err);
      toast.error("Failed to load programs");
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      type: "",
      visibility: "public",
      status: "draft",
      safeHarborEnabled: true,
      minReward: "",
      maxReward: "",
      scope: [],
      outOfScope: [],
      rules: "",
    });
    setIsOpenModel(false);
    setIsEditMood(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      const response = await (isEditMood
        ? updateProgramService({ data: formData })
        : createProgramService({ data: formData }));

      if (response?.status === 200 && response.data.data) {
        toast.success(isEditMood ? "Program updated!" : "Program created!");
        resetForm();
        fetchPrograms(pagination.page);
      } else {
        toast.error("Failed to save program");
      }
    } catch (err) {
      console.error("Error saving program:", err);
      toast.error("An error occurred while saving");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePauseOrResume = async (isPause = false, programId) => {
    try {
      setIsLoading(true);
      const response = await updateProgramService({
        data: { status: isPause ? "resume" : "pause", programId },
      });

      if (response?.status === 200 && response.data.data) {
        toast.success(isPause ? "Program resumed!" : "Program paused!");
        fetchPrograms(pagination.page);
      } else {
        toast.error("Failed to update program status");
      }
    } catch (error) {
      console.error("Error updating program:", error);
      toast.error("An error occurred while updating program");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <ProgramList
        program={programs}
        isLoading={isLoading}
        setIsOpenModel={setIsOpenModel}
        setIsEditMood={setIsEditMood}
        setFormData={setFormData}
        setSelectedProgram={setSelectedProgram}
        pagination={pagination}
        onPageChange={(page) => fetchPrograms(page, pagination.limit)}
        search={search}
        setSearch={setSearch}
        pauseOrResumeAction={handlePauseOrResume}
      />

      <CreateOrUpdateProgram
        isOpenModel={isOpenModel}
        setIsOpenModel={setIsOpenModel}
        isEditMood={isEditMood}
        setIsEditMood={setIsEditMood}
        handleSubmit={handleSubmit}
        isLoading={isLoading}
        formData={formData}
        setFormData={setFormData}
        selectedProgram={selectedProgram}
      />
    </>
  );
}
