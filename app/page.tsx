import { TbChristmasTree, TbDeer, TbStar } from "react-icons/tb";
import { Basket } from "@/components/basket/Basket";
import { EnvelopeCard } from "@/components/envelopes/EnvelopeCard";
import { Header } from "@/components/Header";
import { ENVELOPES } from "@/data/envelopes";

const TILTS = [-2, 1.5, -1, 2.5];

export default function Home() {
  return (
    <>
      <Header
        kicker={
          <>
            <TbChristmasTree />
            <TbStar />
            <TbDeer />
            <TbStar />
            <TbChristmasTree />
          </>
        }
        title="Mes lettres au Père Noël"
      >
        <p className="mx-auto mt-4 max-w-xl text-lg text-pretty">
          Une enveloppe par thème. Ouvre celle qui t&apos;inspire, choisis ce que tu offres&nbsp;:
          tout atterrit dans la même hotte.
        </p>
      </Header>

      <div className="mx-auto flex max-w-5xl flex-col gap-14 px-4 pb-16">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {ENVELOPES.map((envelope, i) => (
            <li key={envelope.slug}>
              <EnvelopeCard envelope={envelope} tilt={TILTS[i % TILTS.length]} />
            </li>
          ))}
        </ul>

        <div className="mx-auto w-full max-w-3xl">
          <Basket envelopes={ENVELOPES} />
        </div>
      </div>
    </>
  );
}
