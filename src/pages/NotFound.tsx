import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import VoxPageHead from "@/components/vox/VoxPageHead";
import "@/components/VoxHero/VoxHero.css";
import "@/components/VoxHero/VoxSections.css";
import "./Events/vox/eventsVox.css";
import "@/components/vox/voxPages.css";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="evpage vpg vpg--404">
      <VoxPageHead title="404" band="This reel is missing">
        <p className="vpg-note">We couldn't find that page. It may have been cut in the edit.</p>
        <Link to="/" className="vpg-btn">
          Back to home
        </Link>
      </VoxPageHead>
    </div>
  );
};

export default NotFound;
