import Link from "next/link";
import pageClasses from "./page.module.css";
import ImageSlideShow from "@/components/Images/ImageSlideShow";

export default function Home() {
  return (
    <>
      <header className={pageClasses.header}>
        <div>
          <div className={pageClasses.hero}>
            <h1>Tambayan Food Per Voi</h1>
            <p>Assaggiate e condividete il cibo Dalle filippine</p>
          </div>
          <div className={pageClasses.cta}>
            <Link href="/meals">Piatti</Link>
            <Link href="/community">Unisciti alla Comunità</Link>
            <Link href="/meals/share">Condividi Piatti</Link>
          </div>
        </div>
        <div className={pageClasses.slideshow}>
          {" "}
          <ImageSlideShow />
        </div>
      </header>
      <main>
        <section className={pageClasses.section}>
          <h2>Perchè Tambayan Food?</h2>
          <p>
            Tambayan is a platform for foodies to share their favorite recipes
            with the world. It&apos;s a place to discover new dishes, and to
            connect with other food lovers.
          </p>
          <p>
            Tambayan Food is a place to discover new dishes, and to connect with
            other food lovers.
          </p>
        </section>
      </main>
    </>
  );
}
