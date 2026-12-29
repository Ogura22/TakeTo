import { dict, type Locale } from "@/lib/i18n";
import { Shell } from "./shell";
import { Eyebrow } from "./ui";

// Fotos de bancos livres usadas no site. CC BY e CC BY-SA exigem crédito ao autor.
const FOTOS = [
  {
    onde: { pt: "Abertura · snowboard", en: "Top · snowboard" },
    titulo: "Jump in Adamello",
    autor: "Failavaga",
    licenca: "CC BY-SA 4.0",
    licencaUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    fonte: "https://commons.wikimedia.org/wiki/File:Jump_in_Adamello.jpg",
  },
  {
    onde: { pt: "Abertura · mountain bike", en: "Top · mountain bike" },
    titulo: "Downhillers 01",
    autor: "Wald1siedel",
    licenca: "CC BY-SA 4.0",
    licencaUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    fonte: "https://commons.wikimedia.org/wiki/File:Downhillers_01.JPG",
  },
  {
    onde: { pt: "Abertura e stand up paddle", en: "Top and stand up paddle" },
    titulo: "Kealii Stand Up Paddle Boarding",
    autor: "TurtleBayResort",
    licenca: "CC BY 2.0",
    licencaUrl: "https://creativecommons.org/licenses/by/2.0/",
    fonte: "https://www.flickr.com/photos/36464441@N04/6831905445",
  },
  {
    onde: { pt: "Bike", en: "Bikes" },
    titulo: "Downhill kicker Specialized",
    autor: "DoomWarrior",
    licenca: "CC BY-SA 3.0",
    licencaUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    fonte: "https://commons.wikimedia.org/wiki/File:Downhill_kicker_Specialized.JPG",
  },
  {
    onde: { pt: "Ski e snowboard", en: "Ski & snowboard" },
    titulo: "(((slide and drop",
    autor: "Wendelin Jacober",
    licenca: "CC BY 2.0",
    licencaUrl: "https://creativecommons.org/licenses/by/2.0/",
    fonte: "https://commons.wikimedia.org/wiki/File:(((slide_and_drop.jpg",
  },
  {
    onde: { pt: "Quem aluga e skate", en: "Renters and skate" },
    titulo: "Belfort pool party 2015",
    autor: "Thomas Bresson",
    licenca: "CC BY 3.0",
    licencaUrl: "https://creativecommons.org/licenses/by/3.0/",
    fonte: "https://commons.wikimedia.org/wiki/File:2015-08-29_17-06-20_belfort-pool-party.jpg",
  },
  {
    onde: { pt: "Quem anuncia", en: "Owners" },
    titulo: "Cannondale Synapse Carbon 6 105 2014",
    autor: "Ocdp",
    licenca: "CC0",
    licencaUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    fonte: "https://commons.wikimedia.org/wiki/File:Cannnondale_Synapse_Carbon_6_105_2014_002.jpg",
  },
  {
    onde: { pt: "Surf", en: "Surf" },
    titulo: "Currently Available Selection",
    autor: "tylerkaraszewski",
    licenca: "CC BY 2.0",
    licencaUrl: "https://creativecommons.org/licenses/by/2.0/",
    fonte: "https://www.flickr.com/photos/86485297@N00/4886348096",
  },
  {
    onde: { pt: "Camping", en: "Camping" },
    titulo: "img_8172",
    autor: "Mulad",
    licenca: "CC BY 2.0",
    licencaUrl: "https://creativecommons.org/licenses/by/2.0/",
    fonte: "https://www.flickr.com/photos/28496375@N00/3646639921",
  },
];

const link = "underline underline-offset-4 hover:text-brand";

export function Creditos({ locale }: { locale: Locale }) {
  const t = dict[locale].creditosPagina;
  return (
    <Shell locale={locale} page="creditos">
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Eyebrow>{t.titulo}</Eyebrow>
        <h1 className="mt-3.5 text-4xl font-bold tracking-[-0.025em]">{t.titulo}</h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">{t.texto}</p>
        <div className="mt-10 overflow-x-auto border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted font-mono text-xs tracking-wider text-muted-foreground uppercase">
              <tr>
                {t.colunas.map((c) => (
                  <th key={c} className="px-4 py-3 font-medium">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FOTOS.map((f) => (
                <tr key={f.fonte} className="border-t">
                  <td className="px-4 py-3 font-semibold">{f.onde[locale]}</td>
                  <td className="px-4 py-3">
                    <a href={f.fonte} className={link} rel="noreferrer" target="_blank">
                      {f.titulo}
                    </a>
                  </td>
                  <td className="px-4 py-3">{f.autor}</td>
                  <td className="px-4 py-3">
                    <a href={f.licencaUrl} className={link} rel="noreferrer" target="_blank">
                      {f.licenca}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </Shell>
  );
}
