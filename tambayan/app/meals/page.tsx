import Link from "next/link";
import MealsGrid from "@/components/meals/MealsGrid";
import classes from "./page.module.css";
import { getMeals } from "@/lib/meals";
import { Suspense } from "react";

async function Meals() {
  const meals = await getMeals();

  return <MealsGrid meals={meals} />;
}

export default function MealsPage() {
  return (
    <>
      <header className={classes.header}>
        <h1>
          Piatti deliziosi creati{" "}
          <span className={classes.highlight}>da te</span>
        </h1>
        <p>
          Scegli la tua ricetta e inizia a cucinare il tuo pasto è facile e
          veloce
        </p>
        <p className={classes.cta}>
          <Link href="/meals/share">Condividi la tua ricetta preferita</Link>
        </p>
      </header>
      <main className={classes.main}>
        <Suspense
          fallback={<p className={classes.loading}>Fetching meals...</p>}
        >
          <Meals />
        </Suspense>
      </main>
    </>
  );
}
