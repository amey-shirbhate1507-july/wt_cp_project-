import type { DistrictInfo } from '@/app/data/districtData';
import type { DistrictPath } from '@/app/data/maharashtraMapData';

export interface StateMapMeta {
  id: string;
  slug: string;
  name: string;
  localTitle: string;
  viewBox: string;
  districtCount: number;
}

export interface StateMapData {
  meta: StateMapMeta;
  districts: DistrictInfo[];
  paths: DistrictPath[];
}

export const FALLBACK_DISTRICT_IMAGE = '/assets/districts/fallback-district.png';

export const STATE_MAP_REGISTRY: StateMapMeta[] = [
  {
    id: 'mh',
    slug: 'maharashtra',
    name: 'Maharashtra',
    localTitle: 'महाराष्ट्रातील जिल्हे',
    viewBox: '-55 35 835 595',
    districtCount: 36,
  },
  {
    id: 'gj',
    slug: 'gujarat',
    name: 'Gujarat',
    localTitle: 'ગુજરાતના જિલ્લાઓ',
    viewBox: '46 15 728 570',
    districtCount: 34,
  },
  {
    id: 'mp',
    slug: 'madhya-pradesh',
    name: 'Madhya Pradesh',
    localTitle: 'मध्य प्रदेश के जिले',
    viewBox: '20 15 779 570',
    districtCount: 52,
  },
  {
    id: 'ct',
    slug: 'chhattisgarh',
    name: 'Chhattisgarh',
    localTitle: 'छत्तीसगढ़ के जिले',
    viewBox: '221 15 379 570',
    districtCount: 27,
  },
  {
    id: 'tg',
    slug: 'telangana',
    name: 'Telangana',
    localTitle: 'తెలంగాణ జిల్లాలు',
    viewBox: '49 15 639 570',
    districtCount: 33,
  },
  {
    id: 'ka',
    slug: 'karnataka',
    name: 'Karnataka',
    localTitle: 'ಕರ್ನಾಟಕದ ಜಿಲ್ಲೆಗಳು',
    viewBox: '215 15 472 570',
    districtCount: 30,
  },
  {
    id: 'ga',
    slug: 'goa',
    name: 'Goa',
    localTitle: 'गोव्याचे जिल्हे',
    viewBox: '196 15 428 570',
    districtCount: 2,
  },
  {
    id: 'rj',
    slug: 'rajasthan',
    name: 'Rajasthan',
    localTitle: 'राजस्थान के जिले',
    viewBox: '94 15 632 570',
    districtCount: 33,
  },
  {
    id: 'ap',
    slug: 'andhra-pradesh',
    name: 'Andhra Pradesh',
    localTitle: 'ఆంధ్రప్రదేశ్ జిల్లాలు',
    viewBox: '74 15 755 570',
    districtCount: 26,
  },
  {
    id: 'or',
    slug: 'odisha',
    name: 'Odisha',
    localTitle: 'ଓଡ଼ିଶାର ଜିଲ୍ଲାଗୁଡ଼ିକ',
    viewBox: '67 15 686 570',
    districtCount: 30,
  },
  {
    id: 'tn',
    slug: 'tamil-nadu',
    name: 'Tamil Nadu',
    localTitle: 'தமிழ்நாட்டின் மாவட்டங்கள்',
    viewBox: '189 15 526 570',
    districtCount: 37,
  },
];

function normalizeKey(value: string): string {
  return value.trim().toLowerCase().replace(/[\s_]+/g, '-');
}

export function findStateMapMeta(stateNameOrSlug?: string | null): StateMapMeta | undefined {
  if (!stateNameOrSlug) return undefined;
  const key = normalizeKey(stateNameOrSlug);
  return STATE_MAP_REGISTRY.find(
    (item) =>
      item.slug === key ||
      item.id === key ||
      normalizeKey(item.name) === key
  );
}

export function hasStateDistrictMap(stateNameOrSlug?: string | null): boolean {
  return Boolean(findStateMapMeta(stateNameOrSlug));
}

export async function loadStateMapData(slug: string): Promise<StateMapData | null> {
  const meta = findStateMapMeta(slug);
  if (!meta) return null;

  switch (meta.slug) {
    case 'maharashtra': {
      const [{ maharashtraDistrictsData }, { maharashtraMapPaths }] = await Promise.all([
        import('@/app/data/districtData'),
        import('@/app/data/maharashtraMapData'),
      ]);
      return { meta, districts: maharashtraDistrictsData, paths: maharashtraMapPaths };
    }
    case 'gujarat': {
      const [{ districtsData }, { mapPaths }] = await Promise.all([
        import('@/app/data/states/gujarat/districts'),
        import('@/app/data/states/gujarat/mapPaths'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths };
    }
    case 'madhya-pradesh': {
      const [{ districtsData }, { mapPaths }] = await Promise.all([
        import('@/app/data/states/madhya-pradesh/districts'),
        import('@/app/data/states/madhya-pradesh/mapPaths'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths };
    }
    case 'chhattisgarh': {
      const [{ districtsData }, { mapPaths }] = await Promise.all([
        import('@/app/data/states/chhattisgarh/districts'),
        import('@/app/data/states/chhattisgarh/mapPaths'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths };
    }
    case 'telangana': {
      const [{ districtsData }, { mapPaths }] = await Promise.all([
        import('@/app/data/states/telangana/districts'),
        import('@/app/data/states/telangana/mapPaths'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths };
    }
    case 'karnataka': {
      const [{ districtsData }, { mapPaths }] = await Promise.all([
        import('@/app/data/states/karnataka/districts'),
        import('@/app/data/states/karnataka/mapPaths'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths };
    }
    case 'goa': {
      const [{ districtsData }, { mapPaths }] = await Promise.all([
        import('@/app/data/states/goa/districts'),
        import('@/app/data/states/goa/mapPaths'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths };
    }
    case 'rajasthan': {
      const [{ districtsData }, { mapPaths }] = await Promise.all([
        import('@/app/data/states/rajasthan/districts'),
        import('@/app/data/states/rajasthan/mapPaths'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths };
    }
    case 'andhra-pradesh': {
      const [{ districtsData }, { mapPaths }] = await Promise.all([
        import('@/app/data/states/andhra-pradesh/districts'),
        import('@/app/data/states/andhra-pradesh/mapPaths'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths };
    }
    case 'odisha': {
      const [{ districtsData }, { mapPaths }] = await Promise.all([
        import('@/app/data/states/odisha/districts'),
        import('@/app/data/states/odisha/mapPaths'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths };
    }
    case 'tamil-nadu': {
      const [{ districtsData }, { mapPaths }] = await Promise.all([
        import('@/app/data/states/tamil-nadu/districts'),
        import('@/app/data/states/tamil-nadu/mapPaths'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths };
    }
    default:
      return null;
  }
}
