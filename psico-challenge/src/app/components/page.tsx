"use client";
import { useState } from "react";
import CustomButton from "@/components/custom-button";
import Checkbox from "@/components/checkbox";
import Typography from "@/components/typography";
import ProgressBar from "@/components/progress-bar";
import TextField from "@/components/text-field";
import Select from "@/components/select";

export default function ComponentsDemo() {
  const [selectedValue, setSelectedValue] = useState("");
  const [cpfValue, setCpfValue] = useState("");

  const stepsExample1 = [
    { label: "Cadastrar uma conta", status: "done" as const },
    {
      label: "Canais de envio e Mensagem de cobrança",
      status: "in-progress" as const,
    },
    { label: "Forma de pagamento da cobrança", status: "todo" as const },
  ];

  const stepsExample2 = [
    { label: "Dados da clínica", status: "done" as const },
    { label: "Dados da clínica", status: "done" as const },
    { label: "Dados da clínica", status: "in-progress" as const },
  ];

  return (
    <div style={{ padding: "40px", maxWidth: "1200px", margin: "0 auto" }}>
      <Typography
        text="Demonstração dos Componentes"
        fontSize={32}
        fontWeight={700}
      />

      <div style={{ marginTop: "40px" }}>
        <Typography text="Progress Bar" fontSize={24} fontWeight={500} />

        <div style={{ marginTop: "20px" }}>
          <Typography
            text="Exemplo 1: Cadastro"
            fontSize={18}
            fontWeight={400}
          />
          <div style={{ marginTop: "16px" }}>
            <ProgressBar steps={stepsExample1} />
          </div>
        </div>

        <div style={{ marginTop: "30px" }}>
          <Typography
            text="Exemplo 2: Dados da Clínica"
            fontSize={18}
            fontWeight={400}
          />
          <div style={{ marginTop: "16px" }}>
            <ProgressBar steps={stepsExample2} />
          </div>
        </div>
      </div>

      <div style={{ marginTop: "40px" }}>
        <Typography text="TextField - Estados" fontSize={24} fontWeight={500} />
        <div style={{ display: "flex", gap: "20px", marginTop: "20px", flexWrap: "wrap" }}>
          <TextField
            label="Nome Completo"
            value={cpfValue}
            placeholder="Digite seu nome"
            onChange={(value) => setCpfValue(value)}
            disabled={false}
            error={false}
          />
          <TextField
            label="E-mail"
            value=""
            placeholder="Digite seu e-mail"
            disabled={false}
            error={true}
          />
          <TextField
            label="Telefone (Disabled)"
            value=""
            placeholder="Digite seu telefone"
            disabled={true}
            error={false}
          />
        </div>
      </div>

      <div style={{ marginTop: "40px" }}>
        <Typography text="Select - Estados" fontSize={24} fontWeight={500} />
        <div style={{ display: "flex", gap: "20px", marginTop: "20px", flexWrap: "wrap" }}>
          <Select
            label="Estado Civil"
            options={[
              { value: "solteiro", label: "Solteiro" },
              { value: "casado", label: "Casado" },
              { value: "divorciado", label: "Divorciado" },
              { value: "viuvo", label: "Viúvo" },
            ]}
            value={selectedValue}
            placeholder="-- Selecione --"
            onChange={(value) => setSelectedValue(value)}
            disabled={false}
          />
          <Select
            label="Profissão"
            options={[
              { value: "medico", label: "Médico" },
              { value: "enfermeiro", label: "Enfermeiro" },
              { value: "psicologo", label: "Psicólogo" },
            ]}
            placeholder="-- Selecione --"
            disabled={false}
          />
          <Select
            label="Estado (Disabled)"
            options={[
              { value: "sp", label: "São Paulo" },
              { value: "rj", label: "Rio de Janeiro" },
              { value: "mg", label: "Minas Gerais" },
            ]}
            placeholder="-- Selecione --"
            disabled={true}
          />
        </div>
      </div>

      <div style={{ marginTop: "40px" }}>
        <Typography text="Botões - Tipos" fontSize={24} fontWeight={500} />
        <div style={{ display: "flex", gap: "20px", marginTop: "20px", alignItems: "center" }}>
          <CustomButton
            type="primary"
            text="Primary Button"
            onClick={() => console.log("Primary clicked")}
          />
          <CustomButton
            type="secondary"
            text="Secondary Button"
            onClick={() => console.log("Secondary clicked")}
          />
          <CustomButton
            type="tertiary"
            text="Tertiary Button"
            onClick={() => console.log("Tertiary clicked")}
          />
          <CustomButton
            type="primary"
            text="Disabled"
            disabled={true}
          />
        </div>
      </div>

      <div style={{ marginTop: "40px" }}>
        <Typography text="Checkbox - Estados" fontSize={24} fontWeight={500} />
        <div style={{ display: "flex", gap: "20px", marginTop: "20px", flexDirection: "column" }}>
          <Checkbox
            label="Li e aceito os termos de uso"
            checked={false}
            onChange={(checked) => console.log("Terms:", checked)}
          />
          <Checkbox
            label="Desejo receber notificações por e-mail"
            checked={true}
            onChange={(checked) => console.log("Email:", checked)}
          />
          <Checkbox
            label="Opção desabilitada"
            checked={false}
            onChange={(checked) => console.log("Disabled:", checked)}
            disabled={true}
          />
        </div>
      </div>
    </div>
  );
}
