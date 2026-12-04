import Cartridges from "@/components/Cartridges";

export default function GameContent() {
  return (
    <>
      <p className="p !text-[15px]">Things I build in my own time to stay close to the craft.</p>
      <div className="grid grid-cols-2 gap-[18px] grid-1-sm">
        <Cartridges size="panel" />
      </div>
    </>
  );
}
