import Image from "next/image";
import getVenue from "@/libs/getVenue";

export default async function VenueDetailPage({
  params,
}: {
  params: { vid: string };
}) {
  const { vid } = params;
  const venueResponse = await getVenue(vid);
  const venue = venueResponse?.data;

  if (!venue) {
    return (
      <main className="min-h-screen p-8">
        <p>Venue not found</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
        {venue.name}
      </h1>
      <div className="flex justify-center gap-8 flex-wrap">
        <div className="relative w-[400px] h-[280px] flex-shrink-0">
          <Image
            src={venue.picture}
            alt={venue.name}
            fill
            className="object-cover rounded-xl"
          />
        </div>
        <div className="flex flex-col justify-center gap-2 text-gray-700">
          <p><span className="font-semibold">Name:</span> {venue.name}</p>
          <p><span className="font-semibold">Address:</span> {venue.address}</p>
          <p><span className="font-semibold">District:</span> {venue.district}</p>
          <p><span className="font-semibold">Postal Code:</span> {venue.postalcode}</p>
          <p><span className="font-semibold">Tel:</span> {venue.tel}</p>
          <p><span className="font-semibold">Daily Rate:</span> {venue.dailyrate}</p>
        </div>
      </div>
    </main>
  );
}
