// Review-only USA visitor depth, 2026-12-31. Municipal address points, not public doors.
// No generic routes: needs traveler-type and day-by-day validation under the itinerary quality standard.
export const usaAtlantaOrlandoPlaces = [
  {
    "id": "us-or-chabad",
    "country": "United States",
    "city": "Orlando",
    "name": "Chabad of South Orlando",
    "type": "jewish",
    "subtype": "chabad",
    "address": "7347 W Sand Lake Road, Orlando, FL 32819",
    "officialUrl": "https://www.jewishorlando.com/",
    "description": "Jewish visitor center near International Drive and Universal.",
    "checked": "2026-12-31",
    "tags": [
      "chabad"
    ],
    "practical": {
      "logistics": "Arrange Shabbos meals and services in advance. Ask about eruv status and Friday arrival."
    },
    "lat": 28.450435,
    "lng": -81.482546,
    "coordinateSource": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=7347+W+Sand+Lake+Road%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Orange County GIS PointAddress match; score 97.1; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.jewishorlando.com/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=7347+W+Sand+Lake+Road%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 7347 WEST SAND LAKE ROAD, Unincorporated, 32819; not an entrance pin."
      },
      {
        "url": "https://www.jewishorlando.com/templates/articlecco_cdo/aid/5375306/jewish/Tourists.htm",
        "kind": "official",
        "claim": "Public visitor information, location or admission details."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=28.450435%2C-81.482546",
    "travelerTips": []
  },
  {
    "id": "us-or-drury",
    "country": "United States",
    "city": "Orlando",
    "name": "Drury Inn & Suites near Universal Orlando Resort",
    "type": "hotel",
    "subtype": "hotel",
    "address": "7301 W Sand Lake Road, Orlando, FL 32819",
    "officialUrl": "https://www.druryhotels.com/locations/orlando-fl/drury-inn-and-suites-near-universal-orlando-resort",
    "description": "Practical closest-listed hotel for Shabbos visitors; rooms offer refrigerators and microwaves.",
    "checked": "2026-12-31",
    "tags": [
      "hotel"
    ],
    "practical": {
      "logistics": "Chabad lists a discount and a five-minute walk. Ask about early Friday room access, electronic door entry and current eruv; hotel food is not verified kosher. Chabad of South Orlando pedestrian network estimate: 9 min / 672 m, not entrance-verified. Compare route: https://www.google.com/maps/dir/?api=1&origin=7301%20W%20Sand%20Lake%20Road%2C%20Orlando%2C%20FL%2032819&destination=7347%20W%20Sand%20Lake%20Road%2C%20Orlando%2C%20FL%2032819&travelmode=walking . No live quoted rate; compare total price including fees and cancellation.",
      "booking": "https://www.druryhotels.com/locations/orlando-fl/drury-inn-and-suites-near-universal-orlando-resort",
      "price": "Live nightly price not verified; community offer may require direct booking.",
      "walkToChabadMinutes": 9,
      "walkToChabadMeters": 672
    },
    "lat": 28.451111,
    "lng": -81.476886,
    "coordinateSource": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=7301+W+Sand+Lake+Road%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Orange County GIS PointAddress match; score 97.1; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.druryhotels.com/locations/orlando-fl/drury-inn-and-suites-near-universal-orlando-resort",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=7301+W+Sand+Lake+Road%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 7301 WEST SAND LAKE ROAD, Unincorporated, 32819; not an entrance pin."
      },
      {
        "url": "https://www.jewishorlando.com/templates/articlecco_cdo/aid/637790/jewish/Hotels.htm",
        "kind": "official",
        "claim": "Chabad lists this property for visitors and publishes walk guidance or booking arrangements."
      },
      {
        "url": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-81.476885770206,28.451111073819;-81.482546320877,28.450435240966?overview=false&steps=false",
        "kind": "map",
        "claim": "OSM pedestrian network estimate 9 minutes / 672 m between municipal address points, no entrance verification."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=28.451111%2C-81.476886",
    "travelerTips": [],
    "walkingRoute": {
      "anchorId": "us-or-chabad",
      "minutes": 9,
      "meters": 672,
      "networkSource": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-81.476885770206,28.451111073819;-81.482546320877,28.450435240966?overview=false&steps=false",
      "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=7301%20W%20Sand%20Lake%20Road%2C%20Orlando%2C%20FL%2032819&destination=7347%20W%20Sand%20Lake%20Road%2C%20Orlando%2C%20FL%2032819&travelmode=walking",
      "verifiedEntrance": false,
      "communityPublishedMinutes": 5
    }
  },
  {
    "id": "us-or-rosen",
    "country": "United States",
    "city": "Orlando",
    "name": "Rosen Inn International",
    "type": "hotel",
    "subtype": "hotel",
    "address": "7600 International Drive, Orlando, FL 32819",
    "officialUrl": "https://www.roseninn7600.com/",
    "description": "Value-oriented hotel with mini-refrigerator and microwave rooms.",
    "checked": "2026-12-31",
    "tags": [
      "hotel"
    ],
    "practical": {
      "logistics": "Chabad lists a ten-minute walk via Sand Lake Road entrance. Confirm parking fees and ask about lock/access, Friday timing and current eruv. Chabad of South Orlando pedestrian network estimate: 18 min / 1355 m, not entrance-verified. Compare route: https://www.google.com/maps/dir/?api=1&origin=7600%20International%20Drive%2C%20Orlando%2C%20FL%2032819&destination=7347%20W%20Sand%20Lake%20Road%2C%20Orlando%2C%20FL%2032819&travelmode=walking . No live quoted rate; compare total price including fees and cancellation.",
      "booking": "https://www.roseninn7600.com/",
      "price": "Live nightly price not verified; community offer may require direct booking.",
      "walkToChabadMinutes": 18,
      "walkToChabadMeters": 1355
    },
    "lat": 28.452381,
    "lng": -81.4735,
    "coordinateSource": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=7600+International+Drive%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Orange County GIS PointAddress match; score 97.5; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.roseninn7600.com/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=7600+International+Drive%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 7600 INTERNATIONAL DRIVE, Unincorporated, 32819; not an entrance pin."
      },
      {
        "url": "https://www.jewishorlando.com/templates/articlecco_cdo/aid/637790/jewish/Hotels.htm",
        "kind": "official",
        "claim": "Chabad lists this property for visitors and publishes walk guidance or booking arrangements."
      },
      {
        "url": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-81.473499648961,28.452380764512;-81.482546320877,28.450435240966?overview=false&steps=false",
        "kind": "map",
        "claim": "OSM pedestrian network estimate 18 minutes / 1355 m between municipal address points, no entrance verification."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=28.452381%2C-81.473500",
    "travelerTips": [],
    "walkingRoute": {
      "anchorId": "us-or-chabad",
      "minutes": 18,
      "meters": 1355,
      "networkSource": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-81.473499648961,28.452380764512;-81.482546320877,28.450435240966?overview=false&steps=false",
      "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=7600%20International%20Drive%2C%20Orlando%2C%20FL%2032819&destination=7347%20W%20Sand%20Lake%20Road%2C%20Orlando%2C%20FL%2032819&travelmode=walking",
      "verifiedEntrance": false,
      "communityPublishedMinutes": 10
    }
  },
  {
    "id": "us-or-westgate",
    "country": "United States",
    "city": "Orlando",
    "name": "Westgate Palace Resort",
    "type": "hotel",
    "subtype": "hotel",
    "address": "6145 Carrier Drive, Orlando, FL 32819",
    "officialUrl": "https://www.westgateresorts.com/hotels/florida/orlando/westgate-palace-resort/accommodations/signature-two-bedroom-villa/",
    "description": "Two-bedroom villas with kitchen, useful for family or small group sharing.",
    "checked": "2026-12-31",
    "tags": [
      "hotel"
    ],
    "practical": {
      "logistics": "Chabad lists a 25-minute walk. A regular kitchen is not a kosher kitchen; plan sealed food or arrange kashering. Verify rates, fees and Friday access. Chabad of South Orlando pedestrian network estimate: 32 min / 2429 m, not entrance-verified. Compare route: https://www.google.com/maps/dir/?api=1&origin=6145%20Carrier%20Drive%2C%20Orlando%2C%20FL%2032819&destination=7347%20W%20Sand%20Lake%20Road%2C%20Orlando%2C%20FL%2032819&travelmode=walking . No live quoted rate; compare total price including fees and cancellation.",
      "booking": "https://www.westgateresorts.com/hotels/florida/orlando/westgate-palace-resort/accommodations/signature-two-bedroom-villa/",
      "price": "Live nightly price not verified; community offer may require direct booking.",
      "walkToChabadMinutes": 32,
      "walkToChabadMeters": 2429
    },
    "lat": 28.456506,
    "lng": -81.465523,
    "coordinateSource": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=6145+Carrier+Drive%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Orange County GIS PointAddress match; score 99.33; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.westgateresorts.com/hotels/florida/orlando/westgate-palace-resort/accommodations/signature-two-bedroom-villa/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=6145+Carrier+Drive%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 6145 CARRIER DRIVE, Orlando, 32819; not an entrance pin."
      },
      {
        "url": "https://www.jewishorlando.com/templates/articlecco_cdo/aid/637790/jewish/Hotels.htm",
        "kind": "official",
        "claim": "Chabad lists this property for visitors and publishes walk guidance or booking arrangements."
      },
      {
        "url": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-81.465523010804,28.456506295345;-81.482546320877,28.450435240966?overview=false&steps=false",
        "kind": "map",
        "claim": "OSM pedestrian network estimate 32 minutes / 2429 m between municipal address points, no entrance verification."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=28.456506%2C-81.465523",
    "travelerTips": [],
    "walkingRoute": {
      "anchorId": "us-or-chabad",
      "minutes": 32,
      "meters": 2429,
      "networkSource": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-81.465523010804,28.456506295345;-81.482546320877,28.450435240966?overview=false&steps=false",
      "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=6145%20Carrier%20Drive%2C%20Orlando%2C%20FL%2032819&destination=7347%20W%20Sand%20Lake%20Road%2C%20Orlando%2C%20FL%2032819&travelmode=walking",
      "verifiedEntrance": false,
      "communityPublishedMinutes": 25
    }
  },
  {
    "id": "us-or-cabana",
    "country": "United States",
    "city": "Orlando",
    "name": "Universal's Cabana Bay Beach Resort",
    "type": "hotel",
    "subtype": "hotel",
    "address": "6550 Adventure Way, Orlando, FL 32819",
    "officialUrl": "https://www.universalorlando.com/web/en/us/places-to-stay/universals-cabana-bay-beach-resort",
    "description": "Value-category resort with family suites and kitchenette options.",
    "checked": "2026-12-31",
    "tags": [
      "hotel"
    ],
    "practical": {
      "logistics": "Chabad lists about 25 minutes using the Turkey Lake Road service entrance/exit. Confirm pedestrian permission and route in advance, particularly Friday. Chabad of South Orlando pedestrian network estimate: 28 min / 2078 m, not entrance-verified. Compare route: https://www.google.com/maps/dir/?api=1&origin=6550%20Adventure%20Way%2C%20Orlando%2C%20FL%2032819&destination=7347%20W%20Sand%20Lake%20Road%2C%20Orlando%2C%20FL%2032819&travelmode=walking . No live quoted rate; compare total price including fees and cancellation.",
      "booking": "https://www.universalorlando.com/web/en/us/places-to-stay/universals-cabana-bay-beach-resort",
      "price": "Live nightly price not verified; community offer may require direct booking.",
      "walkToChabadMinutes": 28,
      "walkToChabadMeters": 2078
    },
    "lat": 28.463691,
    "lng": -81.473183,
    "coordinateSource": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=6550+Adventure+Way%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Orange County GIS PointAddress match; score 99.33; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.universalorlando.com/web/en/us/places-to-stay/universals-cabana-bay-beach-resort",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=6550+Adventure+Way%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 6550 ADVENTURE WAY, Orlando, 32819; not an entrance pin."
      },
      {
        "url": "https://www.jewishorlando.com/templates/articlecco_cdo/aid/637790/jewish/Hotels.htm",
        "kind": "official",
        "claim": "Chabad lists this property for visitors and publishes walk guidance or booking arrangements."
      },
      {
        "url": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-81.473182980659,28.463690927471;-81.482546320877,28.450435240966?overview=false&steps=false",
        "kind": "map",
        "claim": "OSM pedestrian network estimate 28 minutes / 2078 m between municipal address points, no entrance verification."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=28.463691%2C-81.473183",
    "travelerTips": [],
    "walkingRoute": {
      "anchorId": "us-or-chabad",
      "minutes": 28,
      "meters": 2078,
      "networkSource": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-81.473182980659,28.463690927471;-81.482546320877,28.450435240966?overview=false&steps=false",
      "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=6550%20Adventure%20Way%2C%20Orlando%2C%20FL%2032819&destination=7347%20W%20Sand%20Lake%20Road%2C%20Orlando%2C%20FL%2032819&travelmode=walking",
      "verifiedEntrance": false,
      "communityPublishedMinutes": 25
    }
  },
  {
    "id": "us-or-grill",
    "country": "United States",
    "city": "Orlando",
    "name": "Kosher Grill Orlando",
    "type": "food",
    "subtype": "kosher restaurant",
    "address": "5615 International Drive, Orlando, FL 32819",
    "officialUrl": "https://www.koshergrillorlando.com/menu",
    "description": "Kosher meat restaurant with Middle Eastern-style grill dishes.",
    "checked": "2026-12-31",
    "tags": [
      "kosher restaurant"
    ],
    "practical": {
      "logistics": "Use operator online ordering; confirm Friday hours and holiday closure.",
      "menuUrl": "https://www.koshergrillorlando.com/menu"
    },
    "lat": 28.462768,
    "lng": -81.456855,
    "coordinateSource": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=5615+International+Drive%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Orange County GIS PointAddress match; score 99.44; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.koshergrillorlando.com/menu",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=5615+International+Drive%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 5615 INTERNATIONAL DRIVE, Orlando, 32819; not an entrance pin."
      },
      {
        "url": "https://www.koshergrillorlando.com/online-ordering",
        "kind": "official",
        "claim": "Operator order/menu, kosher certification or local community visitor guidance."
      },
      {
        "url": "https://www.jewishorlando.com/templates/articlecco_cdo/aid/672505/jewish/Kosher.htm",
        "kind": "official",
        "claim": "Local community or certifier food guidance; verify current supervision."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=28.462768%2C-81.456855",
    "travelerTips": [],
    "kosher": {
      "type": "meat",
      "service": "restaurant",
      "supervision": "RCF; listed by Chabad South Orlando"
    }
  },
  {
    "id": "us-or-smokes",
    "country": "United States",
    "city": "Orlando",
    "name": "Holy Smokes",
    "type": "food",
    "subtype": "kosher restaurant",
    "address": "6807 Visitors Circle, Suite C, Orlando, FL 32819",
    "officialUrl": "https://www.internationaldriveorlando.com/things-to-do/orlando-dining/holy-smokes.html",
    "description": "Kosher meat grill and rotisserie chicken; useful for takeaway near Universal.",
    "checked": "2026-12-31",
    "tags": [
      "kosher restaurant"
    ],
    "practical": {
      "logistics": "Chabad lists this restaurant; check current Friday hours and certification before arriving."
    },
    "lat": 28.464178,
    "lng": -81.465133,
    "coordinateSource": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=6807+Visitors+Circle%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Orange County GIS PointAddress match; score 99.38; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.internationaldriveorlando.com/things-to-do/orlando-dining/holy-smokes.html",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=6807+Visitors+Circle%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 6807 VISITORS CIRCLE, Orlando, 32819; not an entrance pin."
      },
      {
        "url": "https://www.jewishorlando.com/templates/articlecco_cdo/aid/672505/jewish/Kosher.htm",
        "kind": "official",
        "claim": "Operator order/menu, kosher certification or local community visitor guidance."
      },
      {
        "url": "https://www.jewishucf.com/visit/",
        "kind": "official",
        "claim": "Local community or certifier food guidance; verify current supervision."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=28.464178%2C-81.465133",
    "travelerTips": [],
    "kosher": {
      "type": "meat",
      "service": "restaurant",
      "supervision": "RCF according to Chabad South Orlando"
    }
  },
  {
    "id": "us-or-market",
    "country": "United States",
    "city": "Orlando",
    "name": "Orlando Kosher Market",
    "type": "food",
    "subtype": "kosher grocery",
    "address": "6807 Visitors Circle, Orlando, FL 32819",
    "officialUrl": "https://www.kosherorlando.org/kosher-food-2/",
    "description": "Kosher grocery stop for self-catering and Shabbos supplies.",
    "checked": "2026-12-31",
    "tags": [
      "kosher grocery"
    ],
    "practical": {
      "logistics": "Same property address as Holy Smokes, separate business. Verify exact unit; check packaged products' individual hechsher, not an assertion all store items are certified."
    },
    "lat": 28.464178,
    "lng": -81.465133,
    "coordinateSource": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=6807+Visitors+Circle%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Orange County GIS PointAddress match; score 99.38; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.kosherorlando.org/kosher-food-2/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=6807+Visitors+Circle%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 6807 VISITORS CIRCLE, Orlando, 32819; not an entrance pin."
      },
      {
        "url": "https://www.jewishorlando.com/templates/articlecco_cdo/aid/672505/jewish/Kosher.htm",
        "kind": "official",
        "claim": "Operator order/menu, kosher certification or local community visitor guidance."
      },
      {
        "url": "https://www.jewishucf.com/visit/",
        "kind": "official",
        "claim": "Local community or certifier food guidance; verify current supervision."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=28.464178%2C-81.465133",
    "travelerTips": [],
    "kosher": {
      "type": "mixed",
      "service": "grocery",
      "supervision": "Kosher products listed by local Jewish visitor resources; verify individual labels"
    }
  },
  {
    "id": "us-or-chalavi",
    "country": "United States",
    "city": "Orlando",
    "name": "Chalavi by Kosher Eatery",
    "type": "food",
    "subtype": "kosher restaurant",
    "address": "13401 Blue Heron Beach Drive #100, Orlando, FL 32821",
    "officialUrl": "https://koshereateryorlando.com/chalavi",
    "description": "Dairy pizza, pasta, sushi and dessert near Lake Buena Vista.",
    "checked": "2026-12-31",
    "tags": [
      "kosher restaurant"
    ],
    "practical": {
      "logistics": "Operator offers pickup and delivery and publishes menu; confirm dining-room availability and Friday cut-off.",
      "menuUrl": "https://koshereateryorlando.com/chalavi"
    },
    "lat": 28.369023,
    "lng": -81.502149,
    "coordinateSource": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=13401+Blue+Heron+Beach+Drive%2C+Orlando+FL+32821&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Orange County GIS PointAddress match; score 97.63; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://koshereateryorlando.com/chalavi",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=13401+Blue+Heron+Beach+Drive%2C+Orlando+FL+32821&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 13401 BLUE HERON BEACH DRIVE, Unincorporated, 32821; not an entrance pin."
      },
      {
        "url": "https://img1.wsimg.com/blobby/go/d3293c00-ad6e-492b-92d8-e7491eb03801/2026%20new%20location%20Dairy.pdf#page=1",
        "kind": "official",
        "claim": "Operator order/menu, kosher certification or local community visitor guidance."
      },
      {
        "url": "https://www.jewishorlando.com/templates/articlecco_cdo/aid/672505/jewish/Kosher.htm",
        "kind": "official",
        "claim": "Local community or certifier food guidance; verify current supervision."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=28.369023%2C-81.502149",
    "travelerTips": [],
    "kosher": {
      "type": "dairy",
      "service": "restaurant",
      "supervision": "RCF; Cholov Yisroel and Pas Yisroel as stated by certificate; confirm renewal"
    }
  },
  {
    "id": "us-or-krembo",
    "country": "United States",
    "city": "Orlando",
    "name": "Krembo Cafe & Bakery",
    "type": "food",
    "subtype": "kosher restaurant",
    "address": "8015 Turkey Lake Road, Orlando, FL 32819",
    "officialUrl": "https://www.jewishorlando.com/templates/articlecco_cdo/aid/672505/jewish/Kosher.htm",
    "description": "Dairy cafe near the South Orlando visitor area.",
    "checked": "2026-12-31",
    "tags": [
      "kosher restaurant"
    ],
    "practical": {
      "logistics": "Chabad lists bakery/cafe; call to confirm current hours and certificate, especially before Shabbos."
    },
    "lat": 28.448541,
    "lng": -81.476493,
    "coordinateSource": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=8015+Turkey+Lake+Road%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Orange County GIS PointAddress match; score 97.19; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.jewishorlando.com/templates/articlecco_cdo/aid/672505/jewish/Kosher.htm",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=8015+Turkey+Lake+Road%2C+Orlando+FL+32819&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 8015 TURKEY LAKE ROAD, Unincorporated, 32819; not an entrance pin."
      },
      {
        "url": "https://www.jewishucf.com/visit/",
        "kind": "official",
        "claim": "Operator order/menu, kosher certification or local community visitor guidance."
      },
      {
        "url": "https://www.jewishorlando.com/templates/articlecco_cdo/aid/672505/jewish/Kosher.htm",
        "kind": "official",
        "claim": "Local community or certifier food guidance; verify current supervision."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=28.448541%2C-81.476493",
    "travelerTips": [],
    "kosher": {
      "type": "dairy",
      "service": "restaurant",
      "supervision": "RCF; CY/PY according to Chabad South Orlando"
    }
  },
  {
    "id": "us-or-erin",
    "country": "United States",
    "city": "Orlando",
    "name": "Erin McKenna's Bakery Disney Springs",
    "type": "food",
    "subtype": "kosher bakery",
    "address": "1642 E Buena Vista Drive B, Lake Buena Vista, FL 32830",
    "officialUrl": "https://www.erinmckennasbakery.com/pages/certificates",
    "description": "Vegan, gluten-free bakery with separately stated kosher certification in Disney Springs.",
    "checked": "2026-12-31",
    "tags": [
      "kosher bakery"
    ],
    "practical": {
      "logistics": "Check current certificate: local Chabad warns ice cream not certified and oats not Pas Yisroel. Open on Shabbos, so consult your own standard; not a Shabbos food pickup plan."
    },
    "lat": 28.371485,
    "lng": -81.517469,
    "coordinateSource": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=1642+Buena+Vista+Drive%2C+Orlando+FL+32830&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Orange County GIS PointAddress match; score 96.51; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.erinmckennasbakery.com/pages/certificates",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=1642+Buena+Vista+Drive%2C+Orlando+FL+32830&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 1642 EAST BUENA VISTA DRIVE, Lake Buena Vista, 32830; not an entrance pin."
      },
      {
        "url": "https://disneyworld.disney.go.com/en_CA/dining/disney-springs/erin-mckennas-bakery-nyc/",
        "kind": "official",
        "claim": "Operator order/menu, kosher certification or local community visitor guidance."
      },
      {
        "url": "https://www.jewishorlando.com/templates/articlecco_cdo/aid/672505/jewish/Kosher.htm",
        "kind": "official",
        "claim": "Local community or certifier food guidance; verify current supervision."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=28.371485%2C-81.517469",
    "travelerTips": [],
    "kosher": {
      "type": "pareve",
      "service": "bakery",
      "supervision": "Florida K according to local Chabad; exclusions apply"
    }
  },
  {
    "id": "us-or-leu",
    "country": "United States",
    "city": "Orlando",
    "name": "Harry P. Leu Gardens",
    "type": "activity",
    "subtype": "garden",
    "address": "1920 N Forest Avenue, Orlando, FL 32803",
    "officialUrl": "https://www.leugardens.org/Visit/Admission-Hours",
    "description": "Botanical garden for a quieter break from theme parks.",
    "checked": "2026-12-31",
    "tags": [
      "garden"
    ],
    "practical": {
      "logistics": "Allow 1.5–2 hours as a planning allowance; check closures, admissions and seasonal events. Historic house temporarily closed per operator."
    },
    "lat": 28.569586,
    "lng": -81.355517,
    "coordinateSource": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=1920+N+Forest+Avenue%2C+Orlando+FL+32803&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Orange County GIS PointAddress match; score 99.35; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.leugardens.org/Visit/Admission-Hours",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=1920+N+Forest+Avenue%2C+Orlando+FL+32803&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 1920 NORTH FOREST AVENUE, Orlando, 32803; not an entrance pin."
      },
      {
        "url": "https://www.leugardens.org/About/Contact-Us",
        "kind": "official",
        "claim": "Public visitor information, location or admission details."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=28.569586%2C-81.355517",
    "travelerTips": []
  },
  {
    "id": "us-or-science",
    "country": "United States",
    "city": "Orlando",
    "name": "Orlando Science Center",
    "type": "activity",
    "subtype": "museum",
    "address": "782 E Princeton Street, Orlando, FL 32803",
    "officialUrl": "https://www.osc.org/visit/",
    "description": "Hands-on indoor science museum for families.",
    "checked": "2026-12-31",
    "tags": [
      "museum"
    ],
    "practical": {
      "logistics": "Allow 2–3 hours as a planning allowance. Official parking and Love Bridge entry details; bring kosher food for outside rather than assume cafe is kosher."
    },
    "lat": 28.571124,
    "lng": -81.368639,
    "coordinateSource": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=782+E+Princeton+Street%2C+Orlando+FL+32803&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Orange County GIS PointAddress match; score 99.39; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.osc.org/visit/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=782+E+Princeton+Street%2C+Orlando+FL+32803&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 782 EAST PRINCETON STREET, Orlando, 32803; not an entrance pin."
      },
      {
        "url": "https://www.osc.org/visit/",
        "kind": "official",
        "claim": "Public visitor information, location or admission details."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=28.571124%2C-81.368639",
    "travelerTips": []
  },
  {
    "id": "us-or-ucf",
    "country": "United States",
    "city": "Orlando",
    "name": "Chabad at UCF",
    "type": "jewish",
    "subtype": "chabad",
    "address": "3144 N Alafaya Trail, Orlando, FL 32826",
    "officialUrl": "https://www.jewishucf.com/visit/",
    "description": "Campus-area Chabad with useful public kosher visitor guide.",
    "checked": "2026-12-31",
    "tags": [
      "chabad"
    ],
    "practical": {
      "logistics": "East Orlando is far from Universal; contact before assuming visitor meal space or minyan."
    },
    "lat": 28.584616,
    "lng": -81.208279,
    "coordinateSource": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=3144+N+Alafaya+Trail%2C+Orlando+FL+32826&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Orange County GIS PointAddress match; score 97.1; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.jewishucf.com/visit/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=3144+N+Alafaya+Trail%2C+Orlando+FL+32826&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 3144 NORTH ALAFAYA TRAIL, Unincorporated, 32826; not an entrance pin."
      },
      {
        "url": "https://www.chabad.org/jewish-centers/436834",
        "kind": "official",
        "claim": "Public visitor information, location or admission details."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=28.584616%2C-81.208279",
    "travelerTips": []
  },
  {
    "id": "us-or-winterpark",
    "country": "United States",
    "city": "Orlando",
    "name": "Chabad of Greater Orlando",
    "type": "jewish",
    "subtype": "chabad",
    "address": "2150 N Park Avenue, Winter Park, FL 32789",
    "officialUrl": "https://www.chabadorlando.org/templates/articlecco_cdo/aid/697696/jewish/The-Synagogue.htm",
    "description": "Temporary service location serving Greater Orlando.",
    "checked": "2026-12-31",
    "tags": [
      "chabad"
    ],
    "practical": {
      "logistics": "Official synagogue page identifies temporary Winter Park site; call to confirm location and current schedules, especially Shabbos."
    },
    "lat": 28.610736,
    "lng": -81.363854,
    "coordinateSource": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=2150+N+Park+Avenue%2C+Maitland+FL+32751&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Orange County GIS PointAddress match; score 95.05; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.chabadorlando.org/templates/articlecco_cdo/aid/697696/jewish/The-Synagogue.htm",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://ocgis4.ocfl.net/arcgis/rest/services/PUBLIC_SITUS_ADDRESS_LOC/GeocodeServer/findAddressCandidates?SingleLine=2150+N+Park+Avenue%2C+Maitland+FL+32751&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 2150 NORTH PARK AVENUE, Winter Park, 32789; not an entrance pin."
      },
      {
        "url": "https://www.chabadorlando.org/templates/articlecco_cdo/aid/699921/jewish/Kosher-Food-Mikvah-Visitor-Info.htm",
        "kind": "official",
        "claim": "Public visitor information, location or admission details."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=28.610736%2C-81.363854",
    "travelerTips": []
  },
  {
    "id": "us-atl-intown",
    "country": "United States",
    "city": "Atlanta",
    "name": "Chabad Intown",
    "type": "jewish",
    "subtype": "chabad",
    "address": "730 Ponce De Leon Place NE, Atlanta, GA 30306",
    "officialUrl": "https://www.chabadintown.org/",
    "description": "Jewish anchor near Old Fourth Ward and Ponce City Market area.",
    "checked": "2026-12-31",
    "tags": [
      "chabad"
    ],
    "practical": {
      "logistics": "Visitor page lists onsite hospitality rooms with suggested per-room donation and shared bathrooms; contact early about availability, meals, lamps and current eruv."
    },
    "lat": 33.774502,
    "lng": -84.364234,
    "coordinateSource": "https://gis.atlantaga.gov/dpcd/rest/services/SiteAddressPoint/GeocodeServer/findAddressCandidates?SingleLine=730+Ponce+De+Leon+Place+NE%2C+Atlanta+GA+30306&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Atlanta city GIS PointAddress match; score 98.57; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.chabadintown.org/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://gis.atlantaga.gov/dpcd/rest/services/SiteAddressPoint/GeocodeServer/findAddressCandidates?SingleLine=730+Ponce+De+Leon+Place+NE%2C+Atlanta+GA+30306&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 730 PONCE DE LEON PLACE NE, ATLANTA, GA; not an entrance pin."
      },
      {
        "url": "https://www.chabadintown.org/visitors",
        "kind": "official",
        "claim": "Public visitor information, location or admission details."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.774502%2C-84.364234",
    "travelerTips": []
  },
  {
    "id": "us-atl-clermont",
    "country": "United States",
    "city": "Atlanta",
    "name": "Hotel Clermont",
    "type": "hotel",
    "subtype": "hotel",
    "address": "789 Ponce de Leon Avenue NE, Atlanta, GA 30306",
    "officialUrl": "https://hotelclermont.com/",
    "description": "Boutique hotel listed for visitors to Chabad Intown; compare community rate rather than assuming luxury price.",
    "checked": "2026-12-31",
    "tags": [
      "hotel"
    ],
    "practical": {
      "logistics": "Chabad lists preferred booking code CHBD. Confirm all-in cost including parking, early Friday check-in and mechanical access; request current eruv advice. Chabad Intown pedestrian network estimate: 6 min / 433 m, not entrance-verified. Compare route: https://www.google.com/maps/dir/?api=1&origin=789%20Ponce%20de%20Leon%20Avenue%20NE%2C%20Atlanta%2C%20GA%2030306&destination=730%20Ponce%20De%20Leon%20Place%20NE%2C%20Atlanta%2C%20GA%2030306&travelmode=walking . No live quoted rate; compare total price including fees and cancellation.",
      "booking": "https://hotelclermont.com/",
      "price": "Live nightly price not verified; community offer may require direct booking.",
      "walkToChabadMinutes": 6,
      "walkToChabadMeters": 433
    },
    "lat": 33.773473,
    "lng": -84.36134,
    "coordinateSource": "https://gis.atlantaga.gov/dpcd/rest/services/SiteAddressPoint/GeocodeServer/findAddressCandidates?SingleLine=789+Ponce+de+Leon+Avenue+NE%2C+Atlanta+GA+30306&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Atlanta city GIS PointAddress match; score 98.61; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://hotelclermont.com/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://gis.atlantaga.gov/dpcd/rest/services/SiteAddressPoint/GeocodeServer/findAddressCandidates?SingleLine=789+Ponce+de+Leon+Avenue+NE%2C+Atlanta+GA+30306&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 789 PONCE DE LEON AVENUE NE, ATLANTA, GA; not an entrance pin."
      },
      {
        "url": "https://www.chabadintown.org/visitors",
        "kind": "official",
        "claim": "Chabad lists this property for visitors and publishes walk guidance or booking arrangements."
      },
      {
        "url": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-84.361339993499,33.773472943662;-84.364234013208,33.774501948005?overview=false&steps=false",
        "kind": "map",
        "claim": "OSM pedestrian network estimate 6 minutes / 433 m between municipal address points, no entrance verification."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.773473%2C-84.361340",
    "travelerTips": [],
    "walkingRoute": {
      "anchorId": "us-atl-intown",
      "minutes": 6,
      "meters": 433,
      "networkSource": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-84.361339993499,33.773472943662;-84.364234013208,33.774501948005?overview=false&steps=false",
      "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=789%20Ponce%20de%20Leon%20Avenue%20NE%2C%20Atlanta%2C%20GA%2030306&destination=730%20Ponce%20De%20Leon%20Place%20NE%2C%20Atlanta%2C%20GA%2030306&travelmode=walking",
      "verifiedEntrance": false,
      "communityPublishedMinutes": null
    }
  },
  {
    "id": "us-atl-wylie",
    "country": "United States",
    "city": "Atlanta",
    "name": "Wylie Hotel Atlanta",
    "type": "hotel",
    "subtype": "hotel",
    "address": "551 Ponce de Leon Avenue NE, Atlanta, GA 30308",
    "officialUrl": "https://www.hilton.com/en/hotels/atlylup-wylie-hotel-atlanta/",
    "description": "Boutique option for Intown visitors, with community discount link.",
    "checked": "2026-12-31",
    "tags": [
      "hotel"
    ],
    "practical": {
      "logistics": "Use the discount link from Chabad visitor page and compare all-in rates. Ask about door access, Friday arrival, parking, and verify current eruv. Chabad Intown pedestrian network estimate: 9 min / 678 m, not entrance-verified. Compare route: https://www.google.com/maps/dir/?api=1&origin=551%20Ponce%20de%20Leon%20Avenue%20NE%2C%20Atlanta%2C%20GA%2030308&destination=730%20Ponce%20De%20Leon%20Place%20NE%2C%20Atlanta%2C%20GA%2030306&travelmode=walking . No live quoted rate; compare total price including fees and cancellation.",
      "booking": "https://www.hilton.com/en/hotels/atlylup-wylie-hotel-atlanta/",
      "price": "Live nightly price not verified; community offer may require direct booking.",
      "walkToChabadMinutes": 9,
      "walkToChabadMeters": 678
    },
    "lat": 33.773265,
    "lng": -84.368898,
    "coordinateSource": "https://gis.atlantaga.gov/dpcd/rest/services/SiteAddressPoint/GeocodeServer/findAddressCandidates?SingleLine=551+Ponce+de+Leon+Avenue+NE%2C+Atlanta+GA+30308&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Atlanta city GIS PointAddress match; score 98.61; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.hilton.com/en/hotels/atlylup-wylie-hotel-atlanta/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://gis.atlantaga.gov/dpcd/rest/services/SiteAddressPoint/GeocodeServer/findAddressCandidates?SingleLine=551+Ponce+de+Leon+Avenue+NE%2C+Atlanta+GA+30308&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 551 PONCE DE LEON AVENUE NE, ATLANTA, GA; not an entrance pin."
      },
      {
        "url": "https://www.chabadintown.org/visitors",
        "kind": "official",
        "claim": "Chabad lists this property for visitors and publishes walk guidance or booking arrangements."
      },
      {
        "url": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-84.368898039409,33.773264946733;-84.364234013208,33.774501948005?overview=false&steps=false",
        "kind": "map",
        "claim": "OSM pedestrian network estimate 9 minutes / 678 m between municipal address points, no entrance verification."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.773265%2C-84.368898",
    "travelerTips": [],
    "walkingRoute": {
      "anchorId": "us-atl-intown",
      "minutes": 9,
      "meters": 678,
      "networkSource": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-84.368898039409,33.773264946733;-84.364234013208,33.774501948005?overview=false&steps=false",
      "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=551%20Ponce%20de%20Leon%20Avenue%20NE%2C%20Atlanta%2C%20GA%2030308&destination=730%20Ponce%20De%20Leon%20Place%20NE%2C%20Atlanta%2C%20GA%2030306&travelmode=walking",
      "verifiedEntrance": false,
      "communityPublishedMinutes": null
    }
  },
  {
    "id": "us-atl-israeli",
    "country": "United States",
    "city": "Atlanta",
    "name": "Chabad Israeli Center Atlanta",
    "type": "jewish",
    "subtype": "chabad",
    "address": "4276 Chamblee Dunwoody Road, Chamblee, GA 30341",
    "officialUrl": "https://www.cicatlanta.com/contact-us",
    "description": "Hebrew-speaking community center with visitor and lodging resources.",
    "checked": "2026-12-31",
    "tags": [
      "chabad"
    ],
    "practical": {
      "logistics": "Ask about services, Shabbos meals and hotel offers before confirming dates."
    },
    "lat": 33.914817,
    "lng": -84.315789,
    "coordinateSource": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=4276+Chamblee+Dunwoody+Road%2C+Atlanta+GA+30341&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "DeKalb County GIS PointAddress match; score 99.05; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.cicatlanta.com/contact-us",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=4276+Chamblee+Dunwoody+Road%2C+Atlanta+GA+30341&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 4276 Chamblee Dunwoody Road, Chamblee, GA, 30341; not an entrance pin."
      },
      {
        "url": "https://www.cicatlanta.com/services",
        "kind": "official",
        "claim": "Public visitor information, location or admission details."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.914817%2C-84.315789",
    "travelerTips": []
  },
  {
    "id": "us-atl-doubletree",
    "country": "United States",
    "city": "Atlanta",
    "name": "DoubleTree by Hilton Atlanta Perimeter Dunwoody",
    "type": "hotel",
    "subtype": "hotel",
    "address": "4386 Chamblee Dunwoody Road, Dunwoody, GA 30338",
    "officialUrl": "https://www.hilton.com/en/hotels/atlwodt-doubletree-atlanta-perimeter-dunwoody/",
    "description": "Community-listed suburban stay with free parking; compare rate and nearby alternative.",
    "checked": "2026-12-31",
    "tags": [
      "hotel"
    ],
    "practical": {
      "logistics": "Chabad lists corporate code 786818661 and Saturday late checkout option; confirm actual checkout covers local Havdalah, room entry and exact total. Chabad Israeli Center Atlanta pedestrian network estimate: 9 min / 645 m, not entrance-verified. Compare route: https://www.google.com/maps/dir/?api=1&origin=4386%20Chamblee%20Dunwoody%20Road%2C%20Dunwoody%2C%20GA%2030338&destination=4276%20Chamblee%20Dunwoody%20Road%2C%20Chamblee%2C%20GA%2030341&travelmode=walking . No live quoted rate; compare total price including fees and cancellation.",
      "booking": "https://www.hilton.com/en/hotels/atlwodt-doubletree-atlanta-perimeter-dunwoody/",
      "price": "Live nightly price not verified; community offer may require direct booking.",
      "walkToChabadMinutes": 9,
      "walkToChabadMeters": 645
    },
    "lat": 33.919101,
    "lng": -84.317063,
    "coordinateSource": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=4386+Chamblee+Dunwoody+Road%2C+Atlanta+GA+30341&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "DeKalb County GIS PointAddress match; score 97.07; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.hilton.com/en/hotels/atlwodt-doubletree-atlanta-perimeter-dunwoody/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=4386+Chamblee+Dunwoody+Road%2C+Atlanta+GA+30341&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 4386 Chamblee Dunwoody Road, Dunwoody, GA, 30338; not an entrance pin."
      },
      {
        "url": "https://www.cicatlanta.com/visitors",
        "kind": "official",
        "claim": "Chabad lists this property for visitors and publishes walk guidance or booking arrangements."
      },
      {
        "url": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-84.317062500002,33.919101000003;-84.315789000002,33.914817000003?overview=false&steps=false",
        "kind": "map",
        "claim": "OSM pedestrian network estimate 9 minutes / 645 m between municipal address points, no entrance verification."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.919101%2C-84.317063",
    "travelerTips": [],
    "walkingRoute": {
      "anchorId": "us-atl-israeli",
      "minutes": 9,
      "meters": 645,
      "networkSource": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-84.317062500002,33.919101000003;-84.315789000002,33.914817000003?overview=false&steps=false",
      "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=4386%20Chamblee%20Dunwoody%20Road%2C%20Dunwoody%2C%20GA%2030338&destination=4276%20Chamblee%20Dunwoody%20Road%2C%20Chamblee%2C%20GA%2030341&travelmode=walking",
      "verifiedEntrance": false,
      "communityPublishedMinutes": null
    }
  },
  {
    "id": "us-atl-courtyardd",
    "country": "United States",
    "city": "Atlanta",
    "name": "Courtyard Atlanta Dunwoody",
    "type": "hotel",
    "subtype": "hotel",
    "address": "4401 Chamblee Dunwoody Road, Chamblee, GA 30341",
    "officialUrl": "https://www.marriott.com/en-us/hotels/atlyn-courtyard-atlanta-dunwoody/overview/",
    "description": "Community-listed hotel; free covered parking and suites may be useful.",
    "checked": "2026-12-31",
    "tags": [
      "hotel"
    ],
    "practical": {
      "logistics": "Mention Chabad and ask about community discounted rate and late checkout. Published offer has Saturday 6pm checkout, which may be before Havdalah; no kosher breakfast implied. Chabad Israeli Center Atlanta pedestrian network estimate: 8 min / 614 m, not entrance-verified. Compare route: https://www.google.com/maps/dir/?api=1&origin=4401%20Chamblee%20Dunwoody%20Road%2C%20Chamblee%2C%20GA%2030341&destination=4276%20Chamblee%20Dunwoody%20Road%2C%20Chamblee%2C%20GA%2030341&travelmode=walking . No live quoted rate; compare total price including fees and cancellation.",
      "booking": "https://www.marriott.com/en-us/hotels/atlyn-courtyard-atlanta-dunwoody/overview/",
      "price": "Live nightly price not verified; community offer may require direct booking.",
      "walkToChabadMinutes": 8,
      "walkToChabadMeters": 614
    },
    "lat": 33.919218,
    "lng": -84.314831,
    "coordinateSource": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=4401+Chamblee+Dunwoody+Road%2C+Atlanta+GA+30341&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "DeKalb County GIS PointAddress match; score 99.05; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.marriott.com/en-us/hotels/atlyn-courtyard-atlanta-dunwoody/overview/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=4401+Chamblee+Dunwoody+Road%2C+Atlanta+GA+30341&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 4401 Chamblee Dunwoody Road, Chamblee, GA, 30341; not an entrance pin."
      },
      {
        "url": "https://www.cicatlanta.com/visitors",
        "kind": "official",
        "claim": "Chabad lists this property for visitors and publishes walk guidance or booking arrangements."
      },
      {
        "url": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-84.314830500002,33.919218000003;-84.315789000002,33.914817000003?overview=false&steps=false",
        "kind": "map",
        "claim": "OSM pedestrian network estimate 8 minutes / 614 m between municipal address points, no entrance verification."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.919218%2C-84.314831",
    "travelerTips": [],
    "walkingRoute": {
      "anchorId": "us-atl-israeli",
      "minutes": 8,
      "meters": 614,
      "networkSource": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-84.314830500002,33.919218000003;-84.315789000002,33.914817000003?overview=false&steps=false",
      "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=4401%20Chamblee%20Dunwoody%20Road%2C%20Chamblee%2C%20GA%2030341&destination=4276%20Chamblee%20Dunwoody%20Road%2C%20Chamblee%2C%20GA%2030341&travelmode=walking",
      "verifiedEntrance": false,
      "communityPublishedMinutes": null
    }
  },
  {
    "id": "us-atl-toco",
    "country": "United States",
    "city": "Atlanta",
    "name": "Chabad of Toco Hills",
    "type": "jewish",
    "subtype": "chabad",
    "address": "1229 Jody Lane NE, Atlanta, GA 30329",
    "officialUrl": "https://www.chabadtoco.com/contact-us",
    "description": "Public Orthodox Chabad serving Toco Hills.",
    "checked": "2026-12-31",
    "tags": [
      "chabad"
    ],
    "practical": {
      "logistics": "Use current official public synagogue address, not older HQ/visitor-listed Holly Lane address. Confirm services and hospitality."
    },
    "lat": 33.815403,
    "lng": -84.32051,
    "coordinateSource": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=1229+Jody+Lane+NE%2C+Atlanta+GA+30329&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "DeKalb County GIS PointAddress match; score 99.29; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.chabadtoco.com/contact-us",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=1229+Jody+Lane+NE%2C+Atlanta+GA+30329&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 1229 Jody Lane, Atlanta, GA, 30329; not an entrance pin."
      },
      {
        "url": "https://www.chabadtoco.com/about-us",
        "kind": "official",
        "claim": "Public visitor information, location or admission details."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.815403%2C-84.320510",
    "travelerTips": []
  },
  {
    "id": "us-atl-bethjacob",
    "country": "United States",
    "city": "Atlanta",
    "name": "Congregation Beth Jacob",
    "type": "jewish",
    "subtype": "synagogue",
    "address": "1855 Lavista Road NE, Atlanta, GA 30329",
    "officialUrl": "https://www.bethjacobatlanta.org/visitor-information",
    "description": "Orthodox synagogue with Toco Hills visitor guide and hotel guidance.",
    "checked": "2026-12-31",
    "tags": [
      "synagogue"
    ],
    "practical": {
      "logistics": "Consult visitor information and contact for current services, hospitality and eruv. Do not assume meal availability."
    },
    "lat": 33.816033,
    "lng": -84.325847,
    "coordinateSource": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=1855+Lavista+Road+NE%2C+Atlanta+GA+30329&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "DeKalb County GIS PointAddress match; score 99.35; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.bethjacobatlanta.org/visitor-information",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=1855+Lavista+Road+NE%2C+Atlanta+GA+30329&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 1855 Lavista Road, Atlanta, GA, 30329; not an entrance pin."
      },
      {
        "url": "https://www.bethjacobatlanta.org/visitor-information",
        "kind": "official",
        "claim": "Public visitor information, location or admission details."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.816033%2C-84.325847",
    "travelerTips": []
  },
  {
    "id": "us-atl-courtyardemory",
    "country": "United States",
    "city": "Atlanta",
    "name": "Courtyard Atlanta Executive Park/Emory",
    "type": "hotel",
    "subtype": "hotel",
    "address": "1236 Executive Park Drive, Atlanta, GA 30329",
    "officialUrl": "https://www.marriott.com/en-us/hotels/atlep-courtyard-atlanta-executive-park-emory/overview/",
    "description": "Toco Hills community-listed hotel, a possible alternative to Emory Conference Center.",
    "checked": "2026-12-31",
    "tags": [
      "hotel"
    ],
    "practical": {
      "logistics": "Beth Jacob lists 1.5 miles/about 30 minutes walking to its synagogue and identifies it within eruv; verify actual route, Friday entry and live status. Congregation Beth Jacob pedestrian network estimate: 36 min / 2731 m, not entrance-verified. Compare route: https://www.google.com/maps/dir/?api=1&origin=1236%20Executive%20Park%20Drive%2C%20Atlanta%2C%20GA%2030329&destination=1855%20Lavista%20Road%20NE%2C%20Atlanta%2C%20GA%2030329&travelmode=walking . No live quoted rate; compare total price including fees and cancellation.",
      "booking": "https://www.marriott.com/en-us/hotels/atlep-courtyard-atlanta-executive-park-emory/overview/",
      "price": "Live nightly price not verified; community offer may require direct booking."
    },
    "lat": 33.829461,
    "lng": -84.339351,
    "coordinateSource": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=1236+Executive+Park+Drive%2C+Atlanta+GA+30329&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "DeKalb County GIS PointAddress match; score 100; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.marriott.com/en-us/hotels/atlep-courtyard-atlanta-executive-park-emory/overview/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=1236+Executive+Park+Drive%2C+Atlanta+GA+30329&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 1236 Executive Park Drive, Atlanta, GA, 30329; not an entrance pin."
      },
      {
        "url": "https://www.bethjacobatlanta.org/visitor-information",
        "kind": "official",
        "claim": "Community lists this lodging for synagogue visitors and specific Shabbos arrangements."
      },
      {
        "url": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-84.339351000002,33.829461000003;-84.325846500002,33.816033000003?overview=false&steps=false",
        "kind": "map",
        "claim": "OSM pedestrian network estimate 36 minutes / 2731 m between municipal address points, no entrance verification."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.829461%2C-84.339351",
    "travelerTips": [],
    "walkingRoute": {
      "anchorId": "us-atl-bethjacob",
      "minutes": 36,
      "meters": 2731,
      "networkSource": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-84.339351000002,33.829461000003;-84.325846500002,33.816033000003?overview=false&steps=false",
      "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=1236%20Executive%20Park%20Drive%2C%20Atlanta%2C%20GA%2030329&destination=1855%20Lavista%20Road%20NE%2C%20Atlanta%2C%20GA%2030329&travelmode=walking",
      "verifiedEntrance": false,
      "communityPublishedMinutes": 30
    }
  },
  {
    "id": "us-atl-emory",
    "country": "United States",
    "city": "Atlanta",
    "name": "Emory Conference Center Hotel",
    "type": "hotel",
    "subtype": "hotel",
    "address": "1615 Clifton Road NE, Atlanta, GA 30329",
    "officialUrl": "https://www.emoryconferencecenter.com/",
    "description": "Community-listed stay with explicit Shabbos access assistance in synagogue visitor guidance.",
    "checked": "2026-12-31",
    "tags": [
      "hotel"
    ],
    "practical": {
      "logistics": "Beth Jacob visitor page lists a Friday/Saturday discounted rate and staff assistance for electronic doors on Shabbos. Confirm arrangement directly and current eruv. Congregation Beth Jacob pedestrian network estimate: 35 min / 2654 m, not entrance-verified. Compare route: https://www.google.com/maps/dir/?api=1&origin=1615%20Clifton%20Road%20NE%2C%20Atlanta%2C%20GA%2030329&destination=1855%20Lavista%20Road%20NE%2C%20Atlanta%2C%20GA%2030329&travelmode=walking . No live quoted rate; compare total price including fees and cancellation.",
      "booking": "https://www.emoryconferencecenter.com/",
      "price": "Live nightly price not verified; community offer may require direct booking."
    },
    "lat": 33.801462,
    "lng": -84.32429,
    "coordinateSource": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=1615+Clifton+Road+NE%2C+Atlanta+GA+30329&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "DeKalb County GIS PointAddress match; score 99.35; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.emoryconferencecenter.com/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=1615+Clifton+Road+NE%2C+Atlanta+GA+30329&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 1615 Clifton Road, Atlanta, GA, 30329; not an entrance pin."
      },
      {
        "url": "https://www.bethjacobatlanta.org/visitor-information",
        "kind": "official",
        "claim": "Community lists this lodging for synagogue visitors and specific Shabbos arrangements."
      },
      {
        "url": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-84.324289500002,33.801462000003;-84.325846500002,33.816033000003?overview=false&steps=false",
        "kind": "map",
        "claim": "OSM pedestrian network estimate 35 minutes / 2654 m between municipal address points, no entrance verification."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.801462%2C-84.324290",
    "travelerTips": [],
    "walkingRoute": {
      "anchorId": "us-atl-bethjacob",
      "minutes": 35,
      "meters": 2654,
      "networkSource": "https://routing.openstreetmap.de/routed-foot/route/v1/driving/-84.324289500002,33.801462000003;-84.325846500002,33.816033000003?overview=false&steps=false",
      "directionsUrl": "https://www.google.com/maps/dir/?api=1&origin=1615%20Clifton%20Road%20NE%2C%20Atlanta%2C%20GA%2030329&destination=1855%20Lavista%20Road%20NE%2C%20Atlanta%2C%20GA%2030329&travelmode=walking",
      "verifiedEntrance": false,
      "communityPublishedMinutes": null
    }
  },
  {
    "id": "us-atl-breman",
    "country": "United States",
    "city": "Atlanta",
    "name": "The Breman Museum",
    "type": "activity",
    "subtype": "museum",
    "address": "1440 Spring Street NW, Atlanta, GA 30309",
    "officialUrl": "https://thebreman.org/visit/",
    "description": "Museum of Jewish history and Holocaust education in Atlanta.",
    "checked": "2026-12-31",
    "tags": [
      "museum"
    ],
    "practical": {
      "logistics": "Check opening dates and admission; use gated public entrance on 18th Street."
    },
    "lat": 33.794018,
    "lng": -84.389703,
    "coordinateSource": "https://gis.atlantaga.gov/dpcd/rest/services/SiteAddressPoint/GeocodeServer/findAddressCandidates?SingleLine=1440+Spring+Street+NW%2C+Atlanta+GA+30309&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Atlanta city GIS PointAddress match; score 98.44; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://thebreman.org/visit/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://gis.atlantaga.gov/dpcd/rest/services/SiteAddressPoint/GeocodeServer/findAddressCandidates?SingleLine=1440+Spring+Street+NW%2C+Atlanta+GA+30309&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 1440 SPRING STREET NW, ATLANTA, GA; not an entrance pin."
      },
      {
        "url": "https://thebreman.org/visit/directions-parking/",
        "kind": "official",
        "claim": "Public visitor information, location or admission details."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.794018%2C-84.389703",
    "travelerTips": []
  },
  {
    "id": "us-atl-botanic",
    "country": "United States",
    "city": "Atlanta",
    "name": "Atlanta Botanical Garden",
    "type": "activity",
    "subtype": "garden",
    "address": "1345 Piedmont Avenue NE, Atlanta, GA 30309",
    "officialUrl": "https://atlantabg.org/plan-your-visit/",
    "description": "Botanical gardens suitable for a half-day outing.",
    "checked": "2026-12-31",
    "tags": [
      "garden"
    ],
    "practical": {
      "logistics": "Plan 1.5–2 hours; consult seasonal hours and ticket page. Outside food restricted; eat kosher meals beforehand."
    },
    "lat": 33.788914,
    "lng": -84.375368,
    "coordinateSource": "https://gis.atlantaga.gov/dpcd/rest/services/SiteAddressPoint/GeocodeServer/findAddressCandidates?SingleLine=1345+Piedmont+Avenue+NE%2C+Atlanta+GA+30309&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Atlanta city GIS PointAddress match; score 98.53; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://atlantabg.org/plan-your-visit/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://gis.atlantaga.gov/dpcd/rest/services/SiteAddressPoint/GeocodeServer/findAddressCandidates?SingleLine=1345+Piedmont+Avenue+NE%2C+Atlanta+GA+30309&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 1345 PIEDMONT AVENUE NE, ATLANTA, GA; not an entrance pin."
      },
      {
        "url": "https://atlantabg.org/tickets/",
        "kind": "official",
        "claim": "Public visitor information, location or admission details."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.788914%2C-84.375368",
    "travelerTips": []
  },
  {
    "id": "us-atl-aquarium",
    "country": "United States",
    "city": "Atlanta",
    "name": "Georgia Aquarium",
    "type": "activity",
    "subtype": "aquarium",
    "address": "225 Baker Street NW, Atlanta, GA 30313",
    "officialUrl": "https://www.georgiaaquarium.org/tickets/",
    "description": "Large aquarium good for a family, solo or partnered weekday outing.",
    "checked": "2026-12-31",
    "tags": [
      "aquarium"
    ],
    "practical": {
      "logistics": "Allow 2–4 hours; book timed admission/presentations if needed. Outside food limited; do not assume on-site dining is kosher."
    },
    "lat": 33.763464,
    "lng": -84.3951,
    "coordinateSource": "https://gis.atlantaga.gov/dpcd/rest/services/SiteAddressPoint/GeocodeServer/findAddressCandidates?SingleLine=225+Baker+Street+NW%2C+Atlanta+GA+30313&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "Atlanta city GIS PointAddress match; score 98.33; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.georgiaaquarium.org/tickets/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://gis.atlantaga.gov/dpcd/rest/services/SiteAddressPoint/GeocodeServer/findAddressCandidates?SingleLine=225+Baker+Street+NW%2C+Atlanta+GA+30313&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 225 BAKER STREET NW, ATLANTA, GA; not an entrance pin."
      },
      {
        "url": "https://www.georgiaaquarium.org/contact-us/",
        "kind": "official",
        "claim": "Public visitor information, location or admission details."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.763464%2C-84.395100",
    "travelerTips": []
  },
  {
    "id": "us-atl-formaggio",
    "country": "United States",
    "city": "Atlanta",
    "name": "Formaggio Mio",
    "type": "food",
    "subtype": "kosher restaurant",
    "address": "2157 Briarcliff Road NE, Atlanta, GA 30329",
    "officialUrl": "https://www.formaggiomiomenu.com/",
    "description": "Dairy restaurant with online pizza and pasta menu.",
    "checked": "2026-12-31",
    "tags": [
      "kosher restaurant"
    ],
    "practical": {
      "logistics": "Check Friday opening and current certification; convenient near kosher shopping strip.",
      "menuUrl": "https://www.formaggiomiomenu.com/"
    },
    "lat": 33.816609,
    "lng": -84.334392,
    "coordinateSource": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=2157+Briarcliff+Road+NE%2C+Atlanta+GA+30329&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "DeKalb County GIS PointAddress match; score 99.41; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.formaggiomiomenu.com/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=2157+Briarcliff+Road+NE%2C+Atlanta+GA+30329&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 2157 Briarcliff Road, Atlanta, GA, 30329; not an entrance pin."
      },
      {
        "url": "https://akckosher.org/akc-standards/",
        "kind": "official",
        "claim": "Operator order/menu, kosher certification or local community visitor guidance."
      },
      {
        "url": "https://www.cicatlanta.com/visitors",
        "kind": "official",
        "claim": "Local community or certifier food guidance; verify current supervision."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.816609%2C-84.334392",
    "travelerTips": [],
    "kosher": {
      "type": "dairy",
      "service": "restaurant",
      "supervision": "Atlanta Kashruth Commission; Cholov Yisroel listed in standards"
    }
  },
  {
    "id": "us-atl-kgourmet",
    "country": "United States",
    "city": "Atlanta",
    "name": "Kosher Gourmet",
    "type": "food",
    "subtype": "kosher grocery",
    "address": "2153 Briarcliff Road NE, Atlanta, GA 30329",
    "officialUrl": "https://kgatl.com/",
    "description": "Glatt meats, prepared takeaway, bakery, grocery and catering.",
    "checked": "2026-12-31",
    "tags": [
      "kosher grocery"
    ],
    "practical": {
      "logistics": "Useful for Friday pickup and stocking self-catering lodging. Operator specifies certification; confirm order deadline.",
      "menuUrl": "https://kgatl.com/"
    },
    "lat": 33.816924,
    "lng": -84.33387,
    "coordinateSource": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=2153+Briarcliff+Road+NE%2C+Atlanta+GA+30329&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "DeKalb County GIS PointAddress match; score 99.41; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://kgatl.com/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=2153+Briarcliff+Road+NE%2C+Atlanta+GA+30329&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 2153 Briarcliff Road, Atlanta, GA, 30329; not an entrance pin."
      },
      {
        "url": "https://akckosher.org/akc-standards/",
        "kind": "official",
        "claim": "Operator order/menu, kosher certification or local community visitor guidance."
      },
      {
        "url": "https://www.cicatlanta.com/visitors",
        "kind": "official",
        "claim": "Local community or certifier food guidance; verify current supervision."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.816924%2C-84.333870",
    "travelerTips": [],
    "kosher": {
      "type": "mixed",
      "service": "grocery",
      "supervision": "Atlanta Kashruth Commission per operator; check bread/wrap Pas Yisroel categories"
    }
  },
  {
    "id": "us-atl-spicy",
    "country": "United States",
    "city": "Atlanta",
    "name": "The Spicy Peach",
    "type": "food",
    "subtype": "kosher grocery",
    "address": "2887 N Druid Hills Road, Atlanta, GA 30329",
    "officialUrl": "https://www.thespicypeach.com/",
    "description": "Kosher specialty groceries, paninis and prepared food.",
    "checked": "2026-12-31",
    "tags": [
      "kosher grocery"
    ],
    "practical": {
      "logistics": "Operator lists Friday closure at 3pm and food counter closing earlier; use Shabbos order page, verify times.",
      "menuUrl": "https://www.thespicypeach.com/"
    },
    "lat": 33.816303,
    "lng": -84.312644,
    "coordinateSource": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=2887+N+Druid+Hills+Road%2C+Atlanta+GA+30329&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "DeKalb County GIS PointAddress match; score 100; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.thespicypeach.com/",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=2887+N+Druid+Hills+Road%2C+Atlanta+GA+30329&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 2887 North Druid Hills Road, Atlanta, GA, 30329; not an entrance pin."
      },
      {
        "url": "https://www.thespicypeach.com/copy-of-rosh-hashana-1",
        "kind": "official",
        "claim": "Operator order/menu, kosher certification or local community visitor guidance."
      },
      {
        "url": "https://akckosher.org/akc-standards/",
        "kind": "official",
        "claim": "Local community or certifier food guidance; verify current supervision."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.816303%2C-84.312644",
    "travelerTips": [],
    "kosher": {
      "type": "mixed",
      "service": "grocery",
      "supervision": "Atlanta Kashruth Commission; paninis Pas Yisroel per certifier"
    }
  },
  {
    "id": "us-atl-chaip",
    "country": "United States",
    "city": "Atlanta",
    "name": "Chai Peking",
    "type": "food",
    "subtype": "kosher restaurant",
    "address": "2205 Lavista Road NE, Atlanta, GA 30329",
    "officialUrl": "https://www.cicatlanta.com/visitors",
    "description": "Chinese-style meat takeaway inside Kroger.",
    "checked": "2026-12-31",
    "tags": [
      "kosher restaurant"
    ],
    "practical": {
      "logistics": "Separate kosher counter inside supermarket; not a claim the entire Kroger is kosher. Confirm current Friday hours."
    },
    "lat": 33.815628,
    "lng": -84.313782,
    "coordinateSource": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=2205+Lavista+Road+NE%2C+Atlanta+GA+30329&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
    "coordinateAccuracy": "DeKalb County GIS PointAddress match; score 99.35; address/property point, not public entrance.",
    "sources": [
      {
        "url": "https://www.cicatlanta.com/visitors",
        "kind": "official",
        "claim": "Current public operator, community or certifier visitor details and address."
      },
      {
        "url": "https://dcgis.dekalbcountyga.gov/hosted/rest/services/DeKalbComposite/GeocodeServer/findAddressCandidates?SingleLine=2205+Lavista+Road+NE%2C+Atlanta+GA+30329&maxLocations=1&outSR=4326&f=json&outFields=Addr_type%2CMatch_addr%2CAddNum%2CLoc_name",
        "kind": "map",
        "claim": "Municipal exact point address: 2205 Lavista Road, Atlanta, GA, 30329; not an entrance pin."
      },
      {
        "url": "https://akckosher.org/akc-standards/",
        "kind": "official",
        "claim": "Operator order/menu, kosher certification or local community visitor guidance."
      },
      {
        "url": "https://www.cicatlanta.com/visitors",
        "kind": "official",
        "claim": "Local community or certifier food guidance; verify current supervision."
      }
    ],
    "mapsUrl": "https://www.google.com/maps/search/?api=1&query=33.815628%2C-84.313782",
    "travelerTips": [],
    "kosher": {
      "type": "meat",
      "service": "restaurant",
      "supervision": "Atlanta Kashruth Commission per certifier standards and community listing"
    }
  }
];
export const usaAtlantaOrlandoOrientationCities = [
  {
    "city": "Orlando – selecting a practical Jewish/park base",
    "note": "Choose South Orlando/International Drive for Chabad and Universal, Lake Buena Vista for Disney days, or Winter Park/UCF only for those visits. Four nearby accommodations are listed by Chabad; community stated walk times differ from pedestrian-network estimates, so check the exact entrance path before Shabbos. The hotel list describes an eruv but holiday visitor guidance can differ by route; obtain the current eruv map and access details. Disney lists certified kosher meals at many locations and recommends 24-hour notice; Universal requires at least 4–5 days and a confirmed dining reservation. Neither turns all restaurants into kosher establishments. Keep meals sealed; reconfirm Friday pickups and service times. Family travelers may prefer a verified two-room suite; solo/partners can compare basic hotels and discount rates. Avoid splitting a Friday between parks without an arrival buffer.",
    "sources": [
      "https://www.jewishorlando.com/templates/articlecco_cdo/aid/637790/jewish/Hotels.htm",
      "https://www.jewishorlando.com/templates/articlecco_cdo/aid/672505/jewish/Kosher.htm",
      "https://disneyworld.disney.go.com/en_CA/dining/special-dietary-requests/",
      "https://www.universalorlando.com/web/en/us/things-to-do/dining/food-allergies",
      "https://www.jewishucf.com/visit/"
    ]
  },
  {
    "city": "Atlanta – choose an Intown, Toco Hills or Dunwoody base",
    "note": "Intown is convenient for city attractions and Chabad Intown's lodging list. Toco Hills has the largest concentration of kosher grocery and restaurant stops in this batch; Beth Jacob provides two lodging leads with Shabbos access notes. Chabad Israeli Center lists two lodging options in the Dunwoody/Chamblee area with special rate arrangements; these are not walkable to Toco Hills. For families compare suite, parking and separate sleeping costs; solo/partner trips may consider Intown hospitality if available. Contact anchor and hotel for meals, locks, eruv and checkout after Havdalah. Network walks reference property points, not confirmed entrances. Community offers and ordinary breakfast are not verified kosher or live booking quotes.",
    "sources": [
      "https://www.chabadintown.org/visitors",
      "https://www.cicatlanta.com/visitors",
      "https://www.bethjacobatlanta.org/visitor-information",
      "https://akckosher.org/akc-standards/"
    ]
  }
];
export const usaAtlantaOrlandoStagedCandidates = [
  {
    "name": "Toco Grill",
    "address": "1658 Lavista Road NE, Atlanta, GA 30329",
    "reason": "Kosher certification asserted by operator; local Chabad lists glatt, verify current certifier",
    "sources": [
      "https://tocogrill.com/",
      "https://www.cicatlanta.com/visitors",
      "https://tocogrill.com/about"
    ],
    "next": "Obtain current exact-location AKC certificate before promoting as verified kosher food."
  },
  {
    "name": "Tip Top Kosher Market",
    "address": "2211 Savoy Drive B, Chamblee, GA 30341",
    "reason": "AKC named in published directory; current certification letter renewal not confirmed",
    "sources": [
      "https://atlantashawarma.com/",
      "https://www.cicatlanta.com/groceries",
      "https://akckosher.org/local-kosher-donuts/"
    ],
    "next": "Obtain current exact-location AKC certificate before promoting as verified kosher food."
  }
];
