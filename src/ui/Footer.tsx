import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="bg-dark-sapphire md:h-[10vh] flex justify-center items-center ">
      <div className="container mx-auto flex flex-col justify-center items-center py-4 md:py-0">
        <Link href="/" className="text-3xl font-bold text-white">
          COVID-19 Tracker
        </Link>

        <div className="text-sm text-gray-300">
          <p>
            © 2025 COVID Stats. Data from{" "}
            <a
              href="https://disease.sh/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-sky-blue"
            >
              disease.sh API
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
};
