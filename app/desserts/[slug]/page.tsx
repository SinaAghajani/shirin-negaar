import type { Metadata } from "next";
import { notFound } from "next/navigation";

import DessertHeader from "@/components/dessert/DessertHeader";
import Ingredients from "@/components/dessert/Ingredients";
import Instructions from "@/components/dessert/Instructions";
import RelatedDesserts from "@/components/dessert/RelatedDesserts";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { desserts, getDessertBySlug } from "@/data/desserts";

interface DessertPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return desserts.map((dessert) => ({
    slug: dessert.slug,
  }));
}

export async function generateMetadata({
  params,
}: DessertPageProps): Promise<Metadata> {
  const { slug } = await params;
  const dessert = getDessertBySlug(slug);

  if (!dessert) {
    return {
      title: "دسر پیدا نشد",
    };
  }

  return {
    title: dessert.title,
    description: dessert.description,
    openGraph: {
      title: `${dessert.title} | شیرین نگار`,
      description: dessert.description,
      images: [
        {
          url: dessert.image,
          alt: dessert.title,
        },
      ],
      type: "article",
    },
  };
}

export default async function DessertPage({ params }: DessertPageProps) {
  const { slug } = await params;
  const dessert = getDessertBySlug(slug);

  if (!dessert) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        <DessertHeader dessert={dessert} />

        <section className="px-3 py-6 sm:px-5 sm:py-10">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <Ingredients ingredients={dessert.ingredients} />
            <Instructions instructions={dessert.instructions} />
          </div>
        </section>

        <RelatedDesserts
          currentSlug={dessert.slug}
          category={dessert.category}
        />
      </main>

      <Footer />
    </>
  );
}
