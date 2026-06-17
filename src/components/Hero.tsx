import CreaitorLoading from "./content/animations/CreaitorLoading";
import CountrySelector from "./content/CountrySelector";

export const Hero = () => {
  return (
    <section className="w-full min-h-screen md:min-h-[60vh] flex items-center justify-center ">
      <div className="w-5/6 mx-auto text-center ">
        <CreaitorLoading />
        <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-dark-sapphire">
          Welcome to the COVID-19 Statistics Page
        </h1>
        <p className="text-base sm:text-lg mb-6 font-bold">
          Access up-to-date data on the pandemic worldwide and by country.
        </p>
        <CountrySelector />
      </div>
    </section>
  );
};
