import { useState, useCallback } from "react";
import "./App.css";

// Components
import ReasonInput from "./components/ReasonInput";
import TagInput from "./components/TagInput";
import AssumptionsTable from "./components/AssumptionsTable/AssumptionsTable";
import SaveButton from "./components/SaveButton";
import ZoneCard from "./components/ZoneCards/ZoneCard";
import DirectOutcomes from "./components/ZoneCards/DirectOutcomes";
import IndirectOutcomes from "./components/ZoneCards/IndirectOutcomes";
import UltimateImpact from "./components/ZoneCards/UltimateImpact";
import ZoneIcon from "./components/ZoneCards/ZoneIcon";

// Types
import type { TheoryOfChangeData } from "./types";

// Icons
import { ClipboardList, FileText, Target, Users } from "lucide-react";

function App() {
  // State management
  const [reason, setReason] = useState("");
  const [people, setPeople] = useState<string[]>([]);
  const [assumptions, setAssumptions] = useState<TheoryOfChangeData["assumptions"]>([]);
  const [directOutcomes, setDirectOutcomes] = useState<TheoryOfChangeData["direct"]>([]);
  const [indirectOutcomes, setIndirectOutcomes] = useState<TheoryOfChangeData["indirect"]>([]);
  const [ultimateImpact, setUltimateImpact] = useState<TheoryOfChangeData["ultimate"]>([]);

  // Check if there are any changes
  const hasChanges = useCallback(() => {
    return (
      reason.length > 0 ||
      people.length > 0 ||
      assumptions.length > 0 ||
      directOutcomes.length > 0 ||
      indirectOutcomes.length > 0 ||
      ultimateImpact.length > 0
    );
  }, [reason, people, assumptions, directOutcomes, indirectOutcomes, ultimateImpact]);

  // Consolidated data for saving
  const consolidatedData: TheoryOfChangeData = {
    reason,
    people,
    assumptions,
    direct: directOutcomes,
    indirect: indirectOutcomes,
    ultimate: ultimateImpact,
  };

  // Reset all form data
  const resetForm = useCallback(() => {
    setReason("");
    setPeople([]);
    setAssumptions([]);
    setDirectOutcomes([]);
    setIndirectOutcomes([]);
    setUltimateImpact([]);
  }, []);

  const handleSave = useCallback(
    (data: TheoryOfChangeData) => {
      console.log("Application data saved:", data);
      resetForm();
    },
    [resetForm]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-1">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Theory of change</h1>

        {/* Top section with reason and people */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <ReasonInput value={reason} onChange={setReason} />
          <TagInput value={people} onChange={setPeople} />
        </div>

        {/* Assumptions table */}
        <div className="mb-6">
          <AssumptionsTable value={assumptions} onChange={setAssumptions} />
        </div>

        {/* Theory of Change Cards section */}
        <div className="relative mb-6">
          <div className="flex items-center w-full justify-around">
            <ZoneIcon icon={<Users size={24} className="text-purple" />} />
            <ZoneIcon icon={<ClipboardList size={24} className="text-purple" />} />
            <ZoneIcon icon={<FileText size={24} className="text-purple" />} />
            <ZoneIcon icon={<Target size={24} className="text-purple" />} />
          </div>

          {/* Purple connecting line */}
          <div className="h-2 bg-purple rounded-xl z-10"></div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
            <ZoneCard
              title="Programmes"
              subtitle="Sets of activities we deliver"
              footer="Zone of control"
            >
              <div className=" text-gray-600">
                <p className="mb-2">
                  Programmes displayed here are synced with your main Programmes list. To add or
                  make changes, please visit the <a href="#">Programmes</a> section.
                </p>
              </div>
            </ZoneCard>

            <ZoneCard
              title="Direct Outcomes"
              subtitle="Changes we influence directly"
              footer="Zone of direct influence"
            >
              <DirectOutcomes value={directOutcomes} onChange={setDirectOutcomes} />
            </ZoneCard>

            <ZoneCard
              title="Indirect Outcomes"
              subtitle="What we contribute over time"
              footer="Zone of indirect influence"
              isEditable
            >
              <IndirectOutcomes value={indirectOutcomes} onChange={setIndirectOutcomes} />
            </ZoneCard>

            <ZoneCard
              title="Ultimate Impact"
              subtitle="The lasting change we seek"
              footer="Zone of contribution"
              isEditable
            >
              <UltimateImpact value={ultimateImpact} onChange={setUltimateImpact} />
            </ZoneCard>
          </div>
        </div>
      </div>

      <SaveButton onSave={handleSave} hasChanges={hasChanges()} data={consolidatedData} />
    </div>
  );
}

export default App;
