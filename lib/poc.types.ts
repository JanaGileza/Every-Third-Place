export type Place = Omit<google.maps.PlacesLibrary["Place"], "prototype" | "searchByText" | "searchNearby">
