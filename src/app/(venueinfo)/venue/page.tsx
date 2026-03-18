import VenueCatalog from "@/components/VenueCatalog";
import getVenues from "@/libs/getVenues";

export default async function VenuePage() {
  const venuesJson = getVenues();

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
        Select your venue
      </h1>
      <p className="text-center text-gray-500 mb-8">
        Explore 3 fabulous venues in our venue catalog
      </p>
      <VenueCatalog venuesJson={venuesJson} />
    </main>
  );
}
