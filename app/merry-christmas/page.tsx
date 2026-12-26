import styles from "./christmas.module.css"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Merry Christmas | Penkridge Dog Services",
  description:
    "A festive Merry Christmas message from Penkridge Dog Services.",
  alternates: {
    canonical: "https://www.penkridgedogservices.co.uk/merry-christmas",
  },
}

export default function MerryChristmasPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <a
        href="/"
        className="inline-block mb-8 text-sm font-semibold hover:underline"
      >
        ← Back to Penkridge Dog Services
      </a>

      <article className="rounded-2xl border border-border bg-card p-8 shadow-sm">
        <h1 className="text-4xl font-bold mb-6 text-center">
          Merry Christmas from Penkridge Dog Services 🎄🐶
        </h1>

        <p className="text-lg text-center mb-8">
          Wishing all of our lovely doggies and their families a very Merry
          Christmas and a happy, peaceful holiday season.
        </p>

        <div className="overflow-hidden rounded-2xl mb-8">
          <img
            src="/images/merry-christmas-dog.jpg"
            alt="Festive Christmas dog from Penkridge Dog Services"
            className="w-full object-cover"
          />
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-sky-100 to-white p-8 text-center">
          <div className="absolute inset-0 pointer-events-none">
            <div className={styles.snow + " " + styles["snow-1"]}></div>
            <div className={styles.snow + " " + styles["snow-2"]}></div>
            <div className={styles.snow + " " + styles["snow-3"]}></div>
            <div className={styles.snow + " " + styles["snow-4"]}></div>
            <div className={styles.snow + " " + styles["snow-5"]}></div>
            <div className={styles.snow + " " + styles["snow-6"]}></div>
          </div>

          <p className="relative text-lg">
            Thank you for all your support this year. It has been such a joy
            caring for your wonderful dogs, enjoying walks, playtime and cuddles
            along the way.
          </p>

          <p className="relative mt-4 text-lg">
            Here’s to a cosy Christmas, wagging tails and a fantastic New Year! ❤️
          </p>
        </div>

        <div className="mt-8 text-center">
          <a
            href="/contact"
            className="inline-block rounded-xl bg-emerald-800 px-6 py-3 font-semibold text-white transition hover:bg-emerald-900"
          >
            Contact Penkridge Dog Services
          </a>
        </div>
      </article>
    </main>
  )
}
