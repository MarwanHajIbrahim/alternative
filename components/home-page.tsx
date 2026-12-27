import HouseOverview from "./house-overview";
import SceneGallery from "./scene-gallery";
import HomeSections, { Solutions } from "./home-sections";
import StudioPage from "./studio-page";

export default function HomePage() {
  return (
    <StudioPage>
        <h1 className="home-headline">Dom, w którym odpoczywasz <em>po swojemu.</em></h1>
        <HouseOverview/>
        <Solutions/>
        <SceneGallery/>
        <HomeSections/>
    </StudioPage>
  );
}
