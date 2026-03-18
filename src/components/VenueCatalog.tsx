import Card from "./Card";

export default async function VenueCatalog({
  venuesJson,
}: {
  venuesJson: Promise<VenueJson>;
}) {
  const venueList = await venuesJson;

  return (
    <div className="flex flex-wrap gap-6 justify-center">
      {venueList.data.map((venue: VenueItem) => (
        <Card
          key={venue.id}
          venueName={venue.name}
          imgSrc={venue.picture}
          vid={venue.id}
        />
      ))}
    </div>
  );
}
