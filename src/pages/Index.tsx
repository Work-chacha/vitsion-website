import VoxHero from "@/components/VoxHero/VoxHero";
import VoxReel from "@/components/VoxHero/VoxReel";
import VoxAbout from "@/components/VoxHero/VoxAbout";
import VoxUpcoming from "@/components/VoxHero/VoxUpcoming";

// Homepage, all in the Vox cut-paper collage style.
const Index = () => (
  <div className="relative w-full overflow-x-clip bg-[#f6f3ec] min-h-screen">
    {/* ransom-note VITSION over the event-poster wall */}
    <VoxHero />

    {/* the film card that grows to full screen as you scroll */}
    <VoxReel />

    <VoxAbout />

    {/* upcoming film poster + event highlight */}
    <VoxUpcoming />
  </div>
);

export default Index;
