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
          Merry Christmas from Our Home to Yours 🎄🐾
        </h1>

        <p className="text-lg text-center leading-relaxed mb-8">
          As another year draws to a close, I would like to take a moment
          to thank all the wonderful families who have trusted me with
          the care of their beloved dogs.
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

          <div className="relative space-y-6 text-lg leading-relaxed">
            <p>
              Every wagging tail, muddy paw, playful moment and quiet
              cuddle has made this year a little more special.
              Getting to know each dog’s unique personality and
              welcoming them into our home has been a genuine privilege.
            </p>

            <p>
              Christmas is a time to appreciate the little things in life —
              the comfort of home, the company of those we love and,
              of course, our four-legged companions who bring us so much
              unconditional love and happiness.
            </p>

            <p>
              Christmas can also be a difficult time for those spending
              it on their own, missing loved ones who are no longer
              with us, or remembering their precious doggies in heaven.
            </p>

            <p>
              If Christmas feels a little quieter or different this year,
              please know that you are in our thoughts too.
              May the beautiful memories you shared bring you warmth
              and comfort, and may you find moments of peace and
              kindness during this festive season. ❤️
            </p>

            <p>
              From our home to yours, we wish you a peaceful Christmas
              filled with warmth, love and happy memories.
            </p>

            <p>
              Here’s to more adventures, muddy paws and wagging tails
              in 2027!
            </p>

            <p className="pt-4">
              With love and warmest wishes,
            </p>

            <p className="text-2xl font-semibold text-emerald-900">
              Michael, Maria &amp; Evie 🐾
            </p>

            <p className="text-sm font-medium">
              Penkridge Dog Services
            </p>
          </div>
        </div>

      </article>
    </main>
  )
}
