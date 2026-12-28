import Info from "../../components/Info/Info";
import FAQ from "../../components/FAQ/FAQ";
import Carousel from "../../components/Carousel/carousel";
import AudioBookLink from "../../components/AudioBookLink/AudioBookLink";
import IllustratedMap from "../../components/Map/IllustratedMap";
import Credits from "../../components/Credits/Credits";

function HomePage() {
  return (
    <>
      <Carousel />
      <Info />

      <div className="max-w-3xl mx-auto">
        <IllustratedMap />
      </div>
      <AudioBookLink />
      <Credits />
      <FAQ />
    </>
  );
}

export default HomePage;
