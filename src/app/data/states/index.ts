import type { DistrictInfo } from '@/app/data/districtData';
import type { DistrictProject } from '@/app/data/districtProjectsData';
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
  projectCounts: Record<string, number>;
}

export interface DistrictDetailData {
  meta: StateMapMeta;
  district: DistrictInfo;
  projects: DistrictProject[];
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
      const [{ maharashtraDistrictsData }, { maharashtraMapPaths }, { getProjectsForDistrict }] =
        await Promise.all([
          import('@/app/data/districtData'),
          import('@/app/data/maharashtraMapData'),
          import('@/app/data/districtProjectsData'),
        ]);
      const projectCounts: Record<string, number> = {};
      maharashtraDistrictsData.forEach((d) => {
        projectCounts[d.id] = getProjectsForDistrict(d.id).length;
      });
      return { meta, districts: maharashtraDistrictsData, paths: maharashtraMapPaths, projectCounts };
    }
    case 'gujarat': {
      const [{ districtsData }, { mapPaths }, { districtProjectCounts }] = await Promise.all([
        import('@/app/data/states/gujarat/districts'),
        import('@/app/data/states/gujarat/mapPaths'),
        import('@/app/data/states/gujarat/projectCounts'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths, projectCounts: districtProjectCounts };
    }
    case 'madhya-pradesh': {
      const [{ districtsData }, { mapPaths }, { districtProjectCounts }] = await Promise.all([
        import('@/app/data/states/madhya-pradesh/districts'),
        import('@/app/data/states/madhya-pradesh/mapPaths'),
        import('@/app/data/states/madhya-pradesh/projectCounts'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths, projectCounts: districtProjectCounts };
    }
    case 'chhattisgarh': {
      const [{ districtsData }, { mapPaths }, { districtProjectCounts }] = await Promise.all([
        import('@/app/data/states/chhattisgarh/districts'),
        import('@/app/data/states/chhattisgarh/mapPaths'),
        import('@/app/data/states/chhattisgarh/projectCounts'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths, projectCounts: districtProjectCounts };
    }
    case 'telangana': {
      const [{ districtsData }, { mapPaths }, { districtProjectCounts }] = await Promise.all([
        import('@/app/data/states/telangana/districts'),
        import('@/app/data/states/telangana/mapPaths'),
        import('@/app/data/states/telangana/projectCounts'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths, projectCounts: districtProjectCounts };
    }
    case 'karnataka': {
      const [{ districtsData }, { mapPaths }, { districtProjectCounts }] = await Promise.all([
        import('@/app/data/states/karnataka/districts'),
        import('@/app/data/states/karnataka/mapPaths'),
        import('@/app/data/states/karnataka/projectCounts'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths, projectCounts: districtProjectCounts };
    }
    case 'goa': {
      const [{ districtsData }, { mapPaths }, { districtProjectCounts }] = await Promise.all([
        import('@/app/data/states/goa/districts'),
        import('@/app/data/states/goa/mapPaths'),
        import('@/app/data/states/goa/projectCounts'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths, projectCounts: districtProjectCounts };
    }
    case 'rajasthan': {
      const [{ districtsData }, { mapPaths }, { districtProjectCounts }] = await Promise.all([
        import('@/app/data/states/rajasthan/districts'),
        import('@/app/data/states/rajasthan/mapPaths'),
        import('@/app/data/states/rajasthan/projectCounts'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths, projectCounts: districtProjectCounts };
    }
    case 'andhra-pradesh': {
      const [{ districtsData }, { mapPaths }, { districtProjectCounts }] = await Promise.all([
        import('@/app/data/states/andhra-pradesh/districts'),
        import('@/app/data/states/andhra-pradesh/mapPaths'),
        import('@/app/data/states/andhra-pradesh/projectCounts'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths, projectCounts: districtProjectCounts };
    }
    case 'odisha': {
      const [{ districtsData }, { mapPaths }, { districtProjectCounts }] = await Promise.all([
        import('@/app/data/states/odisha/districts'),
        import('@/app/data/states/odisha/mapPaths'),
        import('@/app/data/states/odisha/projectCounts'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths, projectCounts: districtProjectCounts };
    }
    case 'tamil-nadu': {
      const [{ districtsData }, { mapPaths }, { districtProjectCounts }] = await Promise.all([
        import('@/app/data/states/tamil-nadu/districts'),
        import('@/app/data/states/tamil-nadu/mapPaths'),
        import('@/app/data/states/tamil-nadu/projectCounts'),
      ]);
      return { meta, districts: districtsData, paths: mapPaths, projectCounts: districtProjectCounts };
    }
    default:
      return null;
  }
}

export async function loadDistrictDetailData(
  stateNameOrSlug: string,
  districtId: string
): Promise<DistrictDetailData | null> {
  const meta = findStateMapMeta(stateNameOrSlug);
  if (!meta) return null;
  const cleanId = districtId.toLowerCase();

  let districts: DistrictInfo[] = [];
  let projects: DistrictProject[] = [];

  switch (meta.slug) {
    case 'maharashtra': {
      const [{ maharashtraDistrictsData }, { getProjectsForDistrict }] = await Promise.all([
        import('@/app/data/districtData'),
        import('@/app/data/districtProjectsData'),
      ]);
      districts = maharashtraDistrictsData;
      projects = getProjectsForDistrict(cleanId);
      break;
    }
    case 'gujarat': {
      const [{ districtsData }, { districtProjectsMap }] = await Promise.all([
        import('@/app/data/states/gujarat/districts'),
        import('@/app/data/states/gujarat/projects'),
      ]);
      districts = districtsData;
      projects = districtProjectsMap[cleanId] || [];
      break;
    }
    case 'madhya-pradesh': {
      const [{ districtsData }, { districtProjectsMap }] = await Promise.all([
        import('@/app/data/states/madhya-pradesh/districts'),
        import('@/app/data/states/madhya-pradesh/projects'),
      ]);
      districts = districtsData;
      projects = districtProjectsMap[cleanId] || [];
      break;
    }
    case 'chhattisgarh': {
      const [{ districtsData }, { districtProjectsMap }] = await Promise.all([
        import('@/app/data/states/chhattisgarh/districts'),
        import('@/app/data/states/chhattisgarh/projects'),
      ]);
      districts = districtsData;
      projects = districtProjectsMap[cleanId] || [];
      break;
    }
    case 'telangana': {
      const [{ districtsData }, { districtProjectsMap }] = await Promise.all([
        import('@/app/data/states/telangana/districts'),
        import('@/app/data/states/telangana/projects'),
      ]);
      districts = districtsData;
      projects = districtProjectsMap[cleanId] || [];
      break;
    }
    case 'karnataka': {
      const [{ districtsData }, { districtProjectsMap }] = await Promise.all([
        import('@/app/data/states/karnataka/districts'),
        import('@/app/data/states/karnataka/projects'),
      ]);
      districts = districtsData;
      projects = districtProjectsMap[cleanId] || [];
      break;
    }
    case 'goa': {
      const [{ districtsData }, { districtProjectsMap }] = await Promise.all([
        import('@/app/data/states/goa/districts'),
        import('@/app/data/states/goa/projects'),
      ]);
      districts = districtsData;
      projects = districtProjectsMap[cleanId] || [];
      break;
    }
    case 'rajasthan': {
      const [{ districtsData }, { districtProjectsMap }] = await Promise.all([
        import('@/app/data/states/rajasthan/districts'),
        import('@/app/data/states/rajasthan/projects'),
      ]);
      districts = districtsData;
      projects = districtProjectsMap[cleanId] || [];
      break;
    }
    case 'andhra-pradesh': {
      const [{ districtsData }, { districtProjectsMap }] = await Promise.all([
        import('@/app/data/states/andhra-pradesh/districts'),
        import('@/app/data/states/andhra-pradesh/projects'),
      ]);
      districts = districtsData;
      projects = districtProjectsMap[cleanId] || [];
      break;
    }
    case 'odisha': {
      const [{ districtsData }, { districtProjectsMap }] = await Promise.all([
        import('@/app/data/states/odisha/districts'),
        import('@/app/data/states/odisha/projects'),
      ]);
      districts = districtsData;
      projects = districtProjectsMap[cleanId] || [];
      break;
    }
    case 'tamil-nadu': {
      const [{ districtsData }, { districtProjectsMap }] = await Promise.all([
        import('@/app/data/states/tamil-nadu/districts'),
        import('@/app/data/states/tamil-nadu/projects'),
      ]);
      districts = districtsData;
      projects = districtProjectsMap[cleanId] || [];
      break;
    }
    default:
      return null;
  }

  const district = districts.find((d) => d.id.toLowerCase() === cleanId);
  if (!district) return null;

  return { meta, district, projects };
}
