import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { SearchIcon } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import ButtonShimmer from "./ButtonShimmer.jsx";
import { startTransition, useState } from "react";
import { cn } from "@/lib/utils";

export default function SearchInput({ value, changeAction }) {
  const [currentValue, setCurrentValue] = useState(value);

  function handleChange(e) {
    const newValue = e.target.value

    setCurrentValue(newValue);

    startTransition(() => {
      changeAction(newValue);
    });
  }

  return (
    <div className="px-8">
      <InputGroup className="relative overflow-hidden">
        <InputGroupInput
          placeholder="Search..."
          value={currentValue}
          onChange={handleChange}
        />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupAddon
          align="inline-end"
          className={cn("pending")}
        >
          <Spinner />
        </InputGroupAddon>
        <ButtonShimmer long />
      </InputGroup>
    </div>
  );
}
