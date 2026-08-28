export type SourceLevel = 'A' | 'B' | 'C'
export type ResourceStatus = 'verified' | 'not-found' | 'unknown'
export type DigitalResourceKey = 'officialWebsite' | 'onlineMap' | 'virtualTour' | 'onlineExhibition' | 'digitalCollection' | 'onlineReservation' | 'digitalGuide' | 'mobileService'
export type CoordinatePrecision = 'building' | 'site-centroid' | 'locality-centroid' | 'historic-address-approx'
export interface CoordinateProvenance { sourceName: string; sourceType: 'official-source' | 'public-map' | 'project-record' | 'wikidata' | 'openstreetmap' | 'wikimedia' | 'converted'; sourceUrl: string; originalCoordinateSystem?: string; originalLat?: number; originalLng?: number; conversionMethod?: string; verifiedAt: string }
export interface Coordinates { lat: number; lng: number; coordinateSystem: 'WGS84'; precision: CoordinatePrecision; provenance: CoordinateProvenance }
export type DigitalResourceScope = 'site' | 'platform'
export interface OfficialSource { id: string; publisher: string; title: string; url: string; sourceLevel: SourceLevel; sourceType: 'government' | 'official-site' | 'museum' | 'public-institution' | 'reference'; accessedAt: string }
export interface DigitalResource { status: ResourceStatus; scope?: DigitalResourceScope; /** Evidence used to verify the service status. */ sourceUrl?: string; /** Direct entry to the service itself. */ resourceUrl?: string; verifiedAt?: string }
export type DigitalResources = Record<DigitalResourceKey, DigitalResource>
export type HistoricalEventType = 'red-history' | 'memorial-history'
export interface HistoricalEvent { year: number; date?: string; title: string; summary: string; siteId: string; sourceIds: string[]; tags: string[]; eventType: HistoricalEventType }
export type MaturityStatus = 'READY' | 'BETA' | 'RESEARCHING'
export interface ThematicRoute { tag: string; members: RedSite[]; sourceCount: number; historicalSpan: [number, number] | null }
export type DigitalScore = { information: number; interaction: number; digitalExhibition: number; accessibility: number; youthAppeal: number }
export type SiteImage = { src: string; alt: string; date: string; caption: string; siteId: string }
export interface FieldInterview { id: string; sourceType: 'field'; summary: string; consent: boolean }
export interface FieldRecord { visited?: true; visitDate?: string; teamMembers?: number; photos: SiteImage[]; videos: string[]; interviews: FieldInterview[]; observations: string[]; fieldDigitalScore?: DigitalScore; notes: string[]; evidence: string[] }
export interface RedSite {
  id: string; siteCode: string; name: string; shortName: string; district: string; coordinates: Coordinates;
  resourceType: string; historicalPeriods: string[]; historicalSummary: string; historicalSummarySourceIds: string[]; historicalEvents: HistoricalEvent[];
  keywords: string[]; officialSources: OfficialSource[]; digitalResources: DigitalResources; thematicTags: string[];
  dataStatus: 'verified' | 'review'; lastVerified: string; fieldRecord?: FieldRecord
}
export type TimelineStage = 'RESEARCH' | 'VERIFICATION' | 'DATA' | 'DEVELOPMENT' | 'ANALYSIS' | 'FIELD' | 'OUTPUT'
export interface TimelineItem { id: string; date: string | null; place: string; stage: TimelineStage; activity: string; outcome: string | null }
export interface Finding { id: string; title: string; summary: string; status: 'pending' | 'complete'; evidence?: string }
