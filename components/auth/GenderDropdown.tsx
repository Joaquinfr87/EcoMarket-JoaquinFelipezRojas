"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface GenderDropdownProps {
  value: string;
  onChange: (value: string) => void;
}

export function GenderDropdown({ value, onChange }: GenderDropdownProps) {
  return (
    <div>
      <label className="block mb-1 font-medium">Género</label>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-between bg-input text-foreground border-border"
          >
            {value}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="bg-card text-card-foreground border-border">
          <DropdownMenuItem onClick={() => onChange("Masculino")}>
            Masculino
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onChange("Femenino")}>
            Femenino
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onChange("Otro")}>
            Otro
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
