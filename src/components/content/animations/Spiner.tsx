import Lottie from "lottie-react";
import animationData from "@/lottieFiles/Spiner.json";

export default function SpinerLoading() {
  return (
    <div className="flex justify-center items-center  ">
      <div className="w-52 h-52 ">
        <Lottie animationData={animationData} loop autoplay />
      </div>
    </div>
  );
}
