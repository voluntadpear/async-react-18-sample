import { CircleCheckBig } from "lucide-react";
import { startTransition } from "react";
import PendingButton from "./PendingButton.jsx";
import { cn } from "@/lib/utils";

export default function CompleteButton({ complete, action }) {
  function clickAction() {
    startTransition(() => {
      action();
    });
  }

  return (
    <PendingButton action={clickAction}>
      {complete ? (
        <CircleCheckBig
          className={cn({ "text-chart-2": complete })}
          size={48}
        />
      ) : (
        <div></div>
      )}
    </PendingButton>
  );
}
