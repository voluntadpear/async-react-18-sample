import { useTransition } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components//ui/tabs";
import ButtonShimmer from "./ButtonShimmer.jsx";

export default function TabList({ activeTab, changeAction, children }) {
  const [isPending, startTransition] = useTransition();
  
  function onTabClick(newValue) {
    startTransition(() => {
      changeAction(newValue);
    });
  }

  return (
    <Tabs
      activationMode="manual"
      value={activeTab}
      onValueChange={onTabClick}
      className="relative w-full h-full"
    >
      <div className="px-8">
        <TabsList className="w-full">
          <TabsTrigger value="all" className="relative overflow-hidden">
            All
            <ButtonShimmer isPending={isPending} />
          </TabsTrigger>
          <TabsTrigger value="wip" className="relative overflow-hidden">
            In Progress
            <ButtonShimmer isPending={isPending} />
          </TabsTrigger>
          <TabsTrigger value="done" className="relative overflow-hidden">
            Complete
            <ButtonShimmer isPending={isPending} />
          </TabsTrigger>
        </TabsList>
      </div>
      {children}
    </Tabs>
  );
}
