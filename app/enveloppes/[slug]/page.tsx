import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TbMail } from "react-icons/tb";
import { Basket } from "@/components/basket/Basket";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { Legend } from "@/components/Legend";
import { TopNav } from "@/components/TopNav";
import { WishList } from "@/components/wishlist/WishList";
import { ENVELOPES, getEnvelope } from "@/data/envelopes";

// Site statique : une page par enveloppe, générée au build. Pas d'autre slug.
export const dynamicParams = false;

export function generateStaticParams() {
  return ENVELOPES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: PageProps<"/enveloppes/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const envelope = getEnvelope(slug);
  return envelope ? { title: envelope.title, description: envelope.description } : {};
}

export default async function EnvelopePage(props: PageProps<"/enveloppes/[slug]">) {
  const { slug } = await props.params;
  const envelope = getEnvelope(slug);
  if (!envelope) notFound();

  return (
    <>
      <TopNav envelopes={ENVELOPES} />
      <Header
        kicker={
          <>
            <TbMail />
            <Icon name={envelope.icon} />
          </>
        }
        title={envelope.title}
      >
        <p className="mx-auto mt-4 max-w-xl text-lg text-pretty">
          {envelope.description} Choisis ce que tu offres, les liens t&apos;emmènent en boutique.
          Certains vœux en débloquent d&apos;autres, et parfois c&apos;est l&apos;un <em>ou</em>{" "}
          l&apos;autre&nbsp;!
        </p>
        <Legend />
      </Header>

      <div className="mx-auto flex max-w-3xl flex-col gap-12 px-3 pb-16 sm:px-4">
        <WishList envelope={envelope} />
        <Basket envelopes={ENVELOPES} />
      </div>
    </>
  );
}
