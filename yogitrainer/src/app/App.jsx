"use client";

import React, { Suspense, lazy } from "react";

import "../styles/index.css";

import { PopupProvider } from "../context/PopupContext";
import SEO from "../seo/SEO";

import Header from "../components/layout/header/Header";
import Footer from "../components/layout/footer/Footer";
import CookieBanner from "../components/ui/legal/CookieBanner";

/* HERO = DIRECT IMPORT */
import ReservationSection from "../components/sections/reservation/ReservationSection";

/* lazy seulement pour le bas */
const NewClassSection = lazy(() =>
  import("../components/sections/newClass/NewClassSection")
);
const CoachSection = lazy(() =>
  import("../components/sections/coach/CoachSection")
);

const OnlineSection = lazy(() =>
  import("../components/sections/online/OnlineSection")
);

const RetreatSection = lazy(() =>
  import("../components/sections/retreat/RetreatSection")
);

const StageSection = lazy(() =>
  import("../components/sections/stage/StageSection")
);

const YogaSection = lazy(() =>
  import("../components/sections/yoga/YogaSection")
);

const AboutMe = lazy(() =>
  import("../components/sections/aboutMe/AboutMe")
);

const AudioPlayer = lazy(() =>
  import("../components/ui/media/AudioPlayer")
);

const GlobalPopup = lazy(() =>
  import("../components/ui/GlobalPopup")
);

function App() {
  return (
    <PopupProvider>

      <SEO
        title="Scherazade Yoga | Cours, stages et retraites de yoga"
        description="Découvrez les cours de yoga, stages et retraites proposés par Scherazade. Explorez les pratiques, les ateliers et les prochains rendez-vous."
      />

      <div className="App">

        <Header />


        {/* CONTENU PRINCIPAL */}
        <main className="body">

          {/* HERO DIRECT */}
          <ReservationSection />
      
          <Suspense fallback={null}>
            <NewClassSection />
          </Suspense>

          <Suspense fallback={null}>
            <CoachSection />
          </Suspense>

          <Suspense fallback={null}>
            <RetreatSection />
          </Suspense>

          <Suspense fallback={null}>
            <StageSection />
          </Suspense>

          <Suspense fallback={null}>
            <OnlineSection />
          </Suspense>

          <Suspense fallback={null}>
            <YogaSection />
          </Suspense>

          <Suspense fallback={null}>
            <AboutMe />
          </Suspense>

        </main>

        <Footer />
        <CookieBanner />

      </div>

      <Suspense fallback={null}>
        <AudioPlayer />
      </Suspense>

      <Suspense fallback={null}>
        <GlobalPopup />
      </Suspense>

    </PopupProvider>
  );
}

export default App;