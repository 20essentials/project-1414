"use client";

import Combobox, { type ComboboxOption } from "@/components/smoothui/combobox";
import { useState } from "react";
import { frameworkOptions } from "./default-data";

export interface ComboboxDemoProps {
  options?: ComboboxOption[];
  placeholder?: string;
  searchPlaceholder?: string;
}

export default function ComboboxDemo({
  options = frameworkOptions,
  placeholder = "Select a framework...",
  searchPlaceholder = "Search...",
}: ComboboxDemoProps) {
  const [value, setValue] = useState("");

  return (
    <div className="mx-auto flex w-full max-w-sm items-center justify-center px-4 py-8">
      <Combobox
        aria-label="Framework"
        onValueChange={setValue}
        options={options}
        placeholder={placeholder}
        searchPlaceholder={searchPlaceholder}
        value={value}
      />
    </div>
  );
}
