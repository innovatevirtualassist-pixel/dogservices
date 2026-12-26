import snowStyles from "./merry-christmas/christmas.module.css"
import ChristmasSeason from "./christmas-season"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { LocalSeo } from "@/components/seo/localseo"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/seo/faq"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        
        <ChristmasSeason>

<section id="christmas-homepage" className="relative isolate overflow-hidden bg-emerald-950 text-white px-6 py-12 md:py-16">
  <div className="absolute inset-0 pointer-events-none z-20 motion-reduce:hidden" aria-hidden="true">
    {Array.from({ length: 30 }, (_, i) => (
      <span
        key={i}
        className={snowStyles.snow}
        style={{
          left: `${(i * 37 + 5) % 100}%`,
          width: `${3 + (i % 5)}px`,
          height: `${3 + (i % 5)}px`,
          animationDuration: `${8 + (i % 7)}s`,
          animationDelay: `-${(i * 2.7) % 12}s`,
        }}
      />
    ))}
  </div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
            <div className="text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Merry Christmas! 🎄🐾
              </h2>
              <p className="text-2xl font-semibold mb-6">
                From Penkridge Dog Services
              </p>
              <p className="text-lg leading-relaxed mb-4">
                Wishing all our lovely doggies and their families a wonderful
                Christmas and a happy, peaceful New Year.
              </p>
              <p className="text-lg leading-relaxed mb-8">
                Thank you for all your support this year.
                Here's to more adventures, cuddles and wagging tails in 2027!
              </p>
              <a
                href="/merry-christmas"
                className="inline-block rounded-xl bg-yellow-400 px-7 py-4 font-semibold text-emerald-950 hover:bg-yellow-300 transition"
              >
                Read our Christmas message
              </a>
            </div>
            <div className="overflow-hidden rounded-2xl shadow-xl">
              <img
                src="/images/merry-christmas-dog.jpg"
                alt="Christmas greetings from Penkridge Dog Services"
                className="w-full h-auto"
              />
            </div>
          </div>
        </section>
</ChristmasSeason>

        <Hero />
        <LocalSeo />
        <Services />
        <About />
        <Testimonials />
        <FAQ />
        <Contact />
        <section className="max-w-5xl mx-auto px-6 py-16">

  <h2 className="text-3xl font-bold mb-6">
    Latest Dog Walks & Care Tips 🐾
  </h2>

  <p className="mb-8 text-lg">
    Follow our latest dog walks, local Penkridge adventures and helpful dog
    care advice.
  </p>


  <div className="grid md:grid-cols-2 gap-6">

<a
  href="/dog-walking-weather"
  className="rounded-xl border p-6 hover:shadow-lg transition bg-sky-50"
>
  <h3 className="text-xl font-semibold mb-3">
    🌤 Today's Dog Walking Weather
  </h3>

  <p>
    Check today's live weather in Penkridge, see our dog walk rating and get
    expert advice before heading out with your dog.
  </p>
</a>
    <a
      href="/recent-walks"
      className="rounded-xl border p-6 hover:shadow-lg transition"
    >
      <h3 className="text-xl font-semibold mb-3">
        Recent Walks & Dog Care Tips 🌞
      </h3>

      <p>
        See our latest updates, seasonal advice and ways we keep dogs happy
        and safe.
      </p>
    </a>


    <a
      href="/local-dog-walks"
      className="rounded-xl border p-6 hover:shadow-lg transition"
    >
      <h3 className="text-xl font-semibold mb-3">
        Favourite Local Dog Walks 🌿
      </h3>

      <p>
        Explore some of our favourite walking areas around Penkridge and
        Staffordshire.
      </p>
    </a>

<a
      href="/summer-dog-safety"
      className="rounded-xl border p-6 hover:shadow-lg transition"
    >
      <h3 className="text-xl font-semibold mb-3">
       ☀️ Summer Dog Safety Tips
      </h3>

      <p>
        Learn about hot pavements, heatstroke signs and keeping dogs cool during
    summer walks in Penkridge.
      </p>
    </a>

    <a
  href="/how-to-introduce-dogs"
  className="rounded-xl border p-6 hover:shadow-lg transition"
>
  <h3 className="text-xl font-semibold mb-3">
    How to Introduce Dogs Safely 🐶🐾
  </h3>

  <p>
    Helpful tips on introducing dogs to each other, reading body language and
    creating positive experiences for new friendships.
  </p>
</a>
    <a
  href="/kitchen-floor-club"
  className="rounded-xl border p-6 hover:shadow-lg transition"
>
  <h3 className="text-xl font-semibold mb-3">
    Kitchen Floor Club ❄️🐶
  </h3>

  <p>
    Too hot outside? Discover why the coolest place in the house has become
    every dog's favourite summer hangout.
  </p>
</a>

    <a
  href="/beach-adventures"
  className="rounded-xl border p-6 hover:shadow-lg transition"
>
  <h3 className="text-xl font-semibold mb-3">
    Beach Adventures 🏖️🐶
  </h3>

  <p>
    Looking for your next dog-friendly day out? Discover why a beach adventure
    is the perfect way to let your dog explore, play and make unforgettable
    memories.
  </p>
</a>
<a
  href="/cyanobacteria-alert"
  className="rounded-xl border p-6 hover:shadow-lg transition"
>
  <h3 className="text-xl font-semibold mb-3">
    ⚠️ Cyanobacteria Alert
  </h3>

  <p>
    Important safety advice for dog owners about the current blue-green algae
    alert affecting Sherbrook Valley and surrounding streams.
  </p>
</a>
    <a
  href="/travelling-with-your-dog"
  className="rounded-xl border p-6 hover:shadow-lg transition"
>
  <h3 className="text-xl font-semibold mb-3">
    🚗 Travelling Safely With Your Dog
  </h3>

  <p>
    Planning a road trip or holiday? Discover practical travel tips to keep
    your dog safe, comfortable and happy wherever your adventures take you.
  </p>
</a>
    <a
  href="/dog-grooming-tips"
  className="rounded-xl border p-6 hover:shadow-lg transition"
>
  <h3 className="text-xl font-semibold mb-3">
    ✂️ Dog Grooming Tips
  </h3>

  <p>
    Discover simple grooming tips to keep your dog's coat, paws, ears and nails
    healthy all year round.
  </p>
</a>
    <a
  href="/pet-sitting-penkridge"
  className="rounded-xl border p-6 hover:shadow-lg transition"
>
  <h3 className="text-xl font-semibold mb-3">
    🏡 Pet Sitting While You're Away
  </h3>

  <p>
    Going on holiday or working late? Discover our caring home pet sitting
    visits across Penkridge for complete peace of mind.
  </p>
</a>
    <a
  href="/meeting-bigger-dogs"
  className="rounded-xl border p-6 hover:shadow-lg transition"
>
  <h3 className="text-xl font-semibold mb-3">
    🐶 Meeting Bigger & Older Dogs
  </h3>

  <p>
    Helpful advice on introducing puppies, smaller and nervous dogs to larger,
    older dogs safely and confidently.
  </p>
</a>
    <a
  href="/pawsitive-pack-walks"
  className="rounded-xl border p-6 hover:shadow-lg transition"
>
  <h3 className="text-xl font-semibold mb-3">
    🐾 Pawsitive Pack Walks
  </h3>

  <p>
    Meet our growing pack! Discover how we safely walk four or more dogs together,
    helping them socialise, play and enjoy every adventure.
  </p>
</a>
    <a
  href="/choosing-the-right-dog-toys"
  className="rounded-xl border p-6 hover:shadow-lg transition"
>
  <h3 className="text-xl font-semibold mb-3">
    🐶🐾 Choosing the Right Dog Toys
  </h3>

  <p>
    Discover the best toys for puppies and adult dogs, the benefits of
    enrichment and which toys to avoid for safer playtime.
  </p>
</a>
<a
  href="/when-you-leave-your-dog"
  className="rounded-xl border p-6 hover:shadow-lg transition"
>
  <h3 className="text-xl font-semibold mb-3">
    🐾 Helping Your Dog Feel Less Alone
  </h3>

  <p>
    Simple ways to help your dog feel safe, settled and comfortable when
    you're away, including walking them beforehand and leaving a safe chew
    or little treat as you head out the door.
  </p>
</a>
    <a
      href="/hu-norcenni-girasole"
        className="rounded-xl border p-6 hover:shadow-lg transition"
        >
          <h3 className="text-xl font-semibold mb-3">
              🇮🇹🐶 A Dog-Friendly Holiday in Tuscany
                </h3>

                  <p>
                      Come along on our dog-friendly adventure at hu Norcenni Girasole,
                          complete with a dog beach and walking areas made for four-legged guests.
                            </p>
                            </a>
  </div>

</section>
      </main>
      <Footer />
    </>
    
  )
}
