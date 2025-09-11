import { useContext } from "react";
import { WizardContext } from "../context/WizardContext";
import type { WizardContextType } from "../context/WizardContext.types";

export const usePsicoBankWizard = (): WizardContextType => {
  const context = useContext(WizardContext);

  if (!context) {
    throw new Error("usePsicoBankWizard must be used within a WizardProvider");
  }

  return context;
};
