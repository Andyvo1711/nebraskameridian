import {
  getArticlesByCategory,
  getArticlesByLocation,
  getLatestArticles,
} from "@/lib/articles";
import { getAllLocations } from "@/lib/locations";
import { sortArticlesByDate } from "@/lib/dates";
import type { Article } from "@/types/article";
import HorizonSplash from "@/components/HorizonSplash";
import HorizonStatement from "@/components/HorizonStatement";
import FirstLight from "@/components/FirstLight";
import AcrossTheLine from "@/components/AcrossTheLine";
import PlatteSection from "@/components/PlatteSection";
import CityCoordinates from "@/components/CityCoordinates";
import Groundwork from "@/components/Groundwork";
import ExchangeSection from "@/components/ExchangeSection";
import OpenCountry from "@/components/OpenCountry";
import WellMade from "@/components/WellMade";
import FieldAndCourt from "@/components/FieldAndCourt";
import AfterSundown from "@/components/AfterSundown";
import Longitude from "@/components/Longitude";
import FullMeridian from "@/components/FullMeridian";
import Newsletter from "@/components/Newsletter";

const CITY_SLUGS = ["omaha", "lincoln", "bellevue", "grand-island", "kearney", "north-platte", "scottsbluff", "norfolk", "fremont", "hastings"];

function getCityArticles(limit: number): Article[] {
  const seen = new Set<string>();
  const results: Article[] = [];
  const byCity = CITY_SLUGS.map((city) => getArticlesByLocation(city));
  const maxRounds = Math.max(0, ...byCity.map((articles) => articles.length));

  for (let round = 0; round < maxRounds; round += 1) {
    for (const articles of byCity) {
      const article = articles[round];
      if (article && !seen.has(article.slug)) {
        seen.add(article.slug);
        results.push(article);
      }
      if (results.length >= limit) return results;
    }
  }
  return results;
}

export default function HomePage() {
  const latest = getLatestArticles(8);
  const [firstLightLead, ...firstLightPool] = latest;
  const firstLightMedium = firstLightPool.slice(0, 2);
  const firstLightCompact = firstLightPool.slice(2, 5);

  const nebraskaArticles = getArticlesByCategory("nebraska");
  const politicsArticles = getArticlesByCategory("politics");
  const businessArticles = getArticlesByCategory("business");
  const agricultureArticles = getArticlesByCategory("agriculture");
  const technologyArticles = getArticlesByCategory("technology");
  const environmentArticles = getArticlesByCategory("environment");
  const travelArticles = getArticlesByCategory("travel");
  const beautyArticles = getArticlesByCategory("beauty-wellness");
  const sportsArticles = getArticlesByCategory("sports");
  const cultureArticles = getArticlesByCategory("culture");
  const opinionArticles = getArticlesByCategory("opinion");

  const regionalPool = sortArticlesByDate(getAllLocations()
    .flatMap((location) => getArticlesByLocation(location.slug))
    .filter((article, index, all) => all.findIndex((a) => a.slug === article.slug) === index));
  const [routeFeatured, ...routeRest] = regionalPool.length > 0 ? regionalPool : nebraskaArticles;
  const routeReports = routeRest.slice(0, 5);

  const cityFeatures = sortArticlesByDate(getCityArticles(6));
  const [cityFeatured, ...cityRest] = cityFeatures;

  const exchangeSupporting = [businessArticles[1], agricultureArticles[1], technologyArticles[1]].filter(
    (article): article is Article => Boolean(article)
  );

  const cultureCalendar = [
    { date: "Aug 14", event: "Sandhills Songwriters Night", place: "North Platte" },
    { date: "Aug 22", event: "Old Market Gallery Walk", place: "Omaha" },
    { date: "Sep 05", event: "Haymarket Farmers Market Finale", place: "Lincoln" },
    { date: "Sep 19", event: "Platte River Folk Festival", place: "Grand Island" },
  ];

  return (
    <>
      <HorizonSplash />
      <HorizonStatement />

      {firstLightLead && firstLightMedium.length > 0 && firstLightCompact.length > 0 ? (
        <FirstLight lead={firstLightLead} medium={firstLightMedium} compact={firstLightCompact} />
      ) : null}

      {routeFeatured && routeReports.length > 0 ? (
        <AcrossTheLine featured={routeFeatured} reports={routeReports} />
      ) : null}

      {environmentArticles[0] && environmentArticles.length > 1 ? (
        <PlatteSection lead={environmentArticles[0]} notes={environmentArticles.slice(1, 4)} />
      ) : null}

      {cityFeatured && cityRest.length > 0 ? (
        <CityCoordinates featured={cityFeatured} stories={cityRest.slice(0, 5)} />
      ) : null}

      {politicsArticles[0] && politicsArticles.length > 1 ? (
        <Groundwork
          lead={politicsArticles[0]}
          reports={politicsArticles.slice(1, 4)}
          whatItMeans="These decisions move through committee rooms in Lincoln before they ever reach a family budget, a school calendar, or a county road crew — but they get there eventually. Here's what to watch for in the weeks ahead."
        />
      ) : null}

      {businessArticles[0] && agricultureArticles[0] && technologyArticles[0] ? (
        <ExchangeSection
          bizFeature={businessArticles[0]}
          agFeature={agricultureArticles[0]}
          techFeature={technologyArticles[0]}
          supporting={exchangeSupporting}
        />
      ) : null}

      {travelArticles[0] && travelArticles.length > 1 ? (
        <OpenCountry
          featured={travelArticles[0]}
          routes={travelArticles.slice(1, 4)}
          fieldNotes={[...travelArticles.slice(4, 7), ...nebraskaArticles].slice(0, 4)}
        />
      ) : null}

      {beautyArticles[0] && beautyArticles.length > 1 ? (
        <WellMade featured={beautyArticles[0]} supporting={beautyArticles.slice(1, 5)} />
      ) : null}

      {sportsArticles[0] && sportsArticles.length > 1 ? (
        <FieldAndCourt featured={sportsArticles[0]} rest={sportsArticles.slice(1, 4)} />
      ) : null}

      {cultureArticles[0] && cultureArticles.length > 1 ? (
        <AfterSundown
          vertical={cultureArticles[0]}
          horizontal={cultureArticles.slice(1, 3)}
          calendar={cultureCalendar}
        />
      ) : null}

      {opinionArticles.length > 0 ? <Longitude articles={opinionArticles.slice(0, 4)} /> : null}

      <FullMeridian />
      <Newsletter />
    </>
  );
}
