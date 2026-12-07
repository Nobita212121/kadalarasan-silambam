/// <reference types="google.maps" />
import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, RefreshCw } from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';

interface ResolvedPlace {
  displayName: string;
  formattedAddress: string | null;
  googleMapsURI: string;
  position: google.maps.LatLngLiteral;
}

const DEFAULT_REGIONAL_VIEW = { lat: 11.1271, lng: 78.6569 };

function isQuotaError(err: unknown): boolean {
  const msg =
    err instanceof Error ? err.message : typeof err === 'string' ? err : '';
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QuotaExceeded') ||
    msg.includes('429')
  );
}

function AcademyPlaceOverlay({
  onStatusChange,
  onPlaceResolved,
}: {
  onStatusChange: (status: 'loading' | 'resolved' | 'fallback') => void;
  onPlaceResolved: (place: ResolvedPlace | null) => void;
}) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const apiStatus = useApiLoadingStatus();

  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(
    null
  );
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef(false);

  useEffect(() => {
    if (
      apiStatus === APILoadingStatus.FAILED ||
      apiStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      onStatusChange('fallback');
      return;
    }

    if (!placesLib || !map) return;

    const queryKey = 'Kadalarasan Silambam';
    if (lastFetchedKeyRef.current === queryKey || inFlightRef.current) return;

    let cancelled = false;
    inFlightRef.current = true;
    onStatusChange('loading');

    placesLib.Place.searchByText({
      textQuery: queryKey,
      fields: ['displayName', 'location', 'formattedAddress', 'googleMapsURI'],
      maxResultCount: 1,
    })
      .then(({ places }: { places: google.maps.places.Place[] }) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = queryKey;

        const firstPlace = places?.[0];
        if (firstPlace?.location) {
          const lat = firstPlace.location.lat();
          const lng = firstPlace.location.lng();
          const nextPlace: ResolvedPlace = {
            displayName: firstPlace.displayName || ACADEMY_INFO.shortName,
            formattedAddress: firstPlace.formattedAddress ?? null,
            googleMapsURI:
              firstPlace.googleMapsURI || ACADEMY_INFO.googleMapsUrl,
            position: { lat, lng },
          };

          setResolvedPlace(nextPlace);
          onPlaceResolved(nextPlace);
          onStatusChange('resolved');
          map.panTo(nextPlace.position);
          map.setZoom(15);
        } else {
          onPlaceResolved(null);
          onStatusChange('fallback');
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = queryKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onPlaceResolved(null);
        onStatusChange('fallback');
      })
      .finally(() => {
        inFlightRef.current = false;
      });

    return () => {
      cancelled = true;
    };
  }, [apiStatus, placesLib, map, onPlaceResolved, onStatusChange]);

  if (!resolvedPlace) return null;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={resolvedPlace.position}
        title={resolvedPlace.displayName}
        onClick={() => setInfoOpen(true)}
      >
        <Pin
          background="#0B1B3B"
          borderColor="#C69214"
          glyphColor="#E7C36A"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-slate-900">
            <p className="font-semibold text-sm text-[#0B1B3B]">
              {resolvedPlace.displayName}
            </p>
            {resolvedPlace.formattedAddress && (
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                {resolvedPlace.formattedAddress}
              </p>
            )}
            <a
              href={resolvedPlace.googleMapsURI}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0B1B3B] underline hover:text-[#C69214]"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function GoogleMapLocation() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [mapState, setMapState] = useState<'loading' | 'resolved' | 'fallback'>(
    apiKey ? 'loading' : 'fallback'
  );
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(
    null
  );

  const mapsDestinationUrl =
    resolvedPlace?.googleMapsURI || ACADEMY_INFO.googleMapsUrl;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col">
      <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <MapPin className="w-5 h-5 text-[#C69214] shrink-0" aria-hidden="true" />
          <div>
            <h3 className="font-display text-xl font-bold text-[#0B1B3B] leading-tight">
              Academy Location
            </h3>
            <p className="text-xs text-slate-500">
              {resolvedPlace?.formattedAddress || ACADEMY_INFO.locationLabel}
            </p>
          </div>
        </div>

        <a
          href={mapsDestinationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B1B3B] text-white text-xs font-semibold hover:bg-[#13294B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69214]"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#E7C36A]" aria-hidden="true" />
        </a>
      </div>

      <div className="relative h-[340px] sm:h-[400px] w-full bg-slate-100">
        {apiKey && mapState !== 'fallback' ? (
          <APIProvider
            apiKey={apiKey}
            libraries={['places', 'marker']}
            language="en"
            region="IN"
          >
            <GoogleMap
              defaultCenter={DEFAULT_REGIONAL_VIEW}
              defaultZoom={7}
              mapId="DEMO_MAP_ID"
              gestureHandling="cooperative"
              mapTypeControl={false}
              streetViewControl={false}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
            >
              <AcademyPlaceOverlay
                onStatusChange={setMapState}
                onPlaceResolved={setResolvedPlace}
              />
            </GoogleMap>
          </APIProvider>
        ) : (
          <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-50 to-slate-100">
            <div className="w-12 h-12 rounded-xl bg-[#0B1B3B] text-[#E7C36A] flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="font-display text-2xl font-bold text-[#0B1B3B]">
              {ACADEMY_INFO.shortName}
            </p>
            <p className="mt-1.5 text-sm text-slate-600 max-w-sm">
              Find exact directions and academy map pin directly on Google Maps.
            </p>
            <a
              href={ACADEMY_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0B1B3B] text-white text-sm font-semibold hover:bg-[#13294B] transition-colors"
            >
              <span>Locate on Google Maps</span>
              <ExternalLink className="w-4 h-4 text-[#E7C36A]" aria-hidden="true" />
            </a>
          </div>
        )}

        {apiKey && mapState === 'loading' && (
          <div className="absolute inset-x-4 bottom-4 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-lg px-3.5 py-2 flex items-center gap-2 text-xs text-slate-700 shadow-sm pointer-events-none">
            <RefreshCw
              className="w-3.5 h-3.5 text-[#C69214] animate-spin"
              aria-hidden="true"
            />
            <span>Locating Kadalarasan Silambam on Google Maps...</span>
          </div>
        )}
      </div>
    </div>
  );
}
