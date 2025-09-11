import React from "react";
import { Controller } from "react-hook-form";
import { Dropdown } from "../../../../../components/atoms/Dropdown";
import type { ProfessionalFieldProps } from "./ProfessionalField.types";

export const ProfessionalField: React.FC<ProfessionalFieldProps> = ({
  control,
  errors,
  required = true,
  width = "100%",
}) => (
  <Controller
    name="professional"
    control={control}
    render={({ field }) => (
      <Dropdown
        {...field}
        label="Profissional: "
        options={[{ value: "joao-silva", label: "João Silva" }]}
        value="joao-silva"
        disabled
        error={!!errors.professional}
        errorMessage={errors.professional?.message}
        required={required}
        width={width}
      />
    )}
  />
);
