import banner from "@/assets/banner-img.png";

const ContributerBanner = ({ fullName }: { fullName: any }) => {
  // const user = useAppSelector(selectCurrentUser);
  return (
    <div
      className="relative rounded-2xl overflow-hidden  md:h-96 bg-cover bg-center  "
      style={{
        backgroundImage: `url(${banner})`,
      }}
    >
      <div className="absolute inset-0 bg-black opacity-10 "></div>

      <div className="absolute inset-0 w-1/2 mx-auto flex flex-col justify-center items-center text-center p-4 text-white">
        <h2 className="text-3xl md:text-5xl  font-lora mb-2 text-[#071D25]">
          Contribute to {fullName || "User"}'s Memory Map
        </h2>
        <p className="max-w-xl text-base font-inter mt-4 md:text-lg text-[#071D25]">
          Add your reflections, questions, or photos to help enrich their story
        </p>
      </div>
    </div>
  );
};

export default ContributerBanner;
