import { cookies } from "next/headers";
import BabyWomb from "@/components/BabyWomb";
import FloatingDecor from "@/components/FloatingDecor";
import GuessForm from "@/components/GuessForm";
import HomepageSparkleField from "@/components/HomepageSparkleField";

export default async function HomePage() {
  const alreadyVoted =
    (await cookies()).get("gender_reveal_voted")?.value === "true";

  return (
    <main className="adaptive-page home-page relative flex flex-col px-4 py-2 sm:px-6 sm:py-4 lg:px-8 xl:px-12">
      <FloatingDecor />
      <HomepageSparkleField />
      <section className="adaptive-stage home-stage compact-screen-gap relative z-10 mx-auto grid w-full max-w-[104rem] flex-1 content-center items-center gap-3 py-1 sm:gap-5 sm:py-3 lg:grid-cols-[minmax(0,1.08fr)_minmax(22rem,0.92fr)] lg:gap-x-8 lg:gap-y-6 xl:gap-x-12">
        <div className="mx-auto w-full max-w-3xl animate-softEnter text-center lg:mx-0 lg:text-left">
          <p className="miracle-eyebrow mb-3 sm:mb-4">
            A TINY MIRACLE IS ON THE WAY...
          </p>
          <h1 className="home-heading safe-wrap font-display font-black leading-[0.96] text-plum">
            <span className="block whitespace-nowrap">What do you think</span>
            <span className="baby-sunlight-title mx-auto block w-fit max-w-full whitespace-nowrap lg:mx-0">
              baby Sunlight
            </span>
            <span className="block">will be?</span>
          </h1>
          <p className="guess-intro home-copy mx-auto mt-3 max-w-xl lg:mx-0">
            <span className="block">Cast your guess before the big reveal!</span>
            <span className="block">
              - Choose{" "}
              <strong className="guess-intro-team guess-intro-team-boy">Team Boy</strong>{" "}
              or{" "}
              <strong className="guess-intro-team guess-intro-team-girl">Team Girl</strong>
            </span>
          </p>
        </div>

        <div className="home-art-shell relative mx-auto w-full lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="absolute -inset-8 rounded-full bg-white/35 blur-3xl" aria-hidden="true" />
          <BabyWomb interactive />
        </div>

        <div className="home-form-shell mx-auto w-full lg:col-start-1 lg:row-start-2 lg:mx-0">
          <GuessForm initialAlreadyVoted={alreadyVoted} />
        </div>
      </section>
      <footer className="special-moment-footer relative z-10 mx-auto w-full max-w-[104rem] pb-2 pt-1 text-center">
        Thank you for being part of our special moment.
      </footer>
    </main>
  );
}
