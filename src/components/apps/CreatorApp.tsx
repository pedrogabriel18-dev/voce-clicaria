import { DeveloperProfilePanel } from '../developer/DeveloperProfilePanel';

export function CreatorApp() {
  return (
    <div className="h-full overflow-y-auto p-5 bg-[#090B0F]">
      <DeveloperProfilePanel compact />
    </div>
  );
}
