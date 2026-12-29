import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Eyebrow } from "@/components/ui";

export const metadata: Metadata = { title: "Créditos das fotos" };

// Fotos de bancos livres usadas no site. CC BY e CC BY-SA exigem crédito ao autor.
const FOTOS = [
  {
    onde: "Abertura",
    titulo: "Surfboard rental, Waikiki",
    autor: "Holly Cheng",
    licenca: "CC BY-SA 3.0",
    licencaUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    fonte: "https://commons.wikimedia.org/wiki/File:Surfboard_rental,_Waikiki.jpg",
  },
  {
    onde: "Stand up paddle",
    titulo: "Kealii Stand Up Paddle Boarding",
    autor: "TurtleBayResort",
    licenca: "CC BY 2.0",
    licencaUrl: "https://creativecommons.org/licenses/by/2.0/",
    fonte: "https://www.flickr.com/photos/36464441@N04/6831905445",
  },
  {
    onde: "Surf",
    titulo: "Currently Available Selection",
    autor: "tylerkaraszewski",
    licenca: "CC BY 2.0",
    licencaUrl: "https://creativecommons.org/licenses/by/2.0/",
    fonte: "https://www.flickr.com/photos/86485297@N00/4886348096",
  },
  {
    onde: "Quem anuncia",
    titulo: "6'4'' shortboard surfboard",
    autor: "djrsterenborg",
    licenca: "CC BY 2.0",
    licencaUrl: "https://creativecommons.org/licenses/by/2.0/",
    fonte: "https://www.flickr.com/photos/8695217@N07/3825120145",
  },
  {
    onde: "Bike",
    titulo: "Cannondale Synapse Carbon 6 105 2014",
    autor: "Ocdp",
    licenca: "CC0",
    licencaUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    fonte: "https://commons.wikimedia.org/wiki/File:Cannnondale_Synapse_Carbon_6_105_2014_002.jpg",
  },
  {
    onde: "Skate",
    titulo: "Skateboard on side",
    autor: "Ncapamaggio",
    licenca: "Domínio público",
    licencaUrl: "https://commons.wikimedia.org/wiki/File:Skateboard_on_side.JPG",
    fonte: "https://commons.wikimedia.org/wiki/File:Skateboard_on_side.JPG",
  },
  {
    onde: "Ski e snowboard",
    titulo: "Masikryong Ski Resort",
    autor: "Uri Tours",
    licenca: "CC BY-SA 2.0",
    licencaUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    fonte: "https://commons.wikimedia.org/wiki/File:Masikryong_North_Korea_Ski_Resort_(12299580415).jpg",
  },
  {
    onde: "Camping",
    titulo: "img_8172",
    autor: "Mulad",
    licenca: "CC BY 2.0",
    licencaUrl: "https://creativecommons.org/licenses/by/2.0/",
    fonte: "https://www.flickr.com/photos/28496375@N00/3646639921",
  },
];

export default function Creditos() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Eyebrow>Créditos</Eyebrow>
        <h1 className="mt-3.5 text-4xl font-bold tracking-[-0.025em]">Créditos das fotos</h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          As fotos deste site são de bancos de imagens livres e ilustram os tipos de equipamento. Obrigado aos autores.
        </p>
        <div className="mt-10 overflow-x-auto border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted font-mono text-xs tracking-wider text-muted-foreground uppercase">
              <tr>
                <th className="px-4 py-3 font-medium">Onde</th>
                <th className="px-4 py-3 font-medium">Foto</th>
                <th className="px-4 py-3 font-medium">Autor</th>
                <th className="px-4 py-3 font-medium">Licença</th>
              </tr>
            </thead>
            <tbody>
              {FOTOS.map((f) => (
                <tr key={f.onde} className="border-t">
                  <td className="px-4 py-3 font-semibold">{f.onde}</td>
                  <td className="px-4 py-3">
                    <a href={f.fonte} className="underline underline-offset-4 hover:text-brand" rel="noreferrer" target="_blank">
                      {f.titulo}
                    </a>
                  </td>
                  <td className="px-4 py-3">{f.autor}</td>
                  <td className="px-4 py-3">
                    <a href={f.licencaUrl} className="underline underline-offset-4 hover:text-brand" rel="noreferrer" target="_blank">
                      {f.licenca}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
      <Footer />
    </>
  );
}
