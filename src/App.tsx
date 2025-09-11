import React, { useState } from "react";
import { ThemeProvider } from "./styles/theme/ThemeProvider";
import { GlobalStyles } from "./styles/globals";
import { MainLayout } from "./components/templates/MainLayout";
import { WizardModal } from "./components/organisms/WizardModal";
import { WizardProvider } from "./features/psicobank/context/WizardContext";
import { Toast } from "./components/molecules/Toast";

const App: React.FC = () => {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const handleOpenWizard = () => {
    setIsWizardOpen(true);
  };

  const handleCloseWizard = () => {
    setIsWizardOpen(false);
  };

  const handleWizardSuccess = () => {
    setIsWizardOpen(false);
    setShowSuccessToast(true);

    setTimeout(() => {
      setShowSuccessToast(false);
    }, 3000);
  };

  return (
    <ThemeProvider>
      <GlobalStyles />
      <WizardProvider>
        <MainLayout onPsicoBankClick={handleOpenWizard}></MainLayout>

        <WizardModal
          isOpen={isWizardOpen}
          onClose={handleCloseWizard}
          onSuccess={handleWizardSuccess}
        />

        {showSuccessToast && (
          <Toast
            type="success"
            title="Sucesso!"
            message="Psicobank ativado!"
            isVisible={showSuccessToast}
            onClose={() => setShowSuccessToast(false)}
          />
        )}
      </WizardProvider>
    </ThemeProvider>
  );
};

export default App;
