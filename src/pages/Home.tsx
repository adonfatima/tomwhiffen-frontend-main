import HowItWorks from "@/components/homeComponent/HowItWorks";
import Hero from "@/components/homeComponent/Hero";
import LifeStory from "@/components/homeComponent/LifeStoryWriting";
import StoriesFromOurCommunity from "@/components/homeComponent/StoriesFromOurCommunity";
import Footer from "@/components/homeComponent/Footer";
import DontLetYourStoryUntold from "@/components/homeComponent/DontLetYourStoryUntold";
import MakeSureYourStoryDoesnot from "@/components/homeComponent/MakeSureYourStoryDoesnot";
import YourStoryYourWords from "@/components/homeComponent/YourStoryYourWords";
import WatchYourUnfoldMemoryMap from "@/components/homeComponent/WatchYourUnfoldMemoryMap";

const Home = () => {
  return (
    <>
      {/* Hero Section - Full Screen */}
      <Hero />
      {/* Other Sections */}
      <HowItWorks />
      <LifeStory />
      <WatchYourUnfoldMemoryMap />
      <StoriesFromOurCommunity />
      <YourStoryYourWords />
      <MakeSureYourStoryDoesnot />
      <DontLetYourStoryUntold />
      <Footer />
    </>
  );
};

export default Home;
