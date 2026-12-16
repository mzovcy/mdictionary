import Intro from "./_components/Intro";
import Features from "./_components/Features";
import HowItWorks from "./_components/HowItWorks";
import Footer from "./_components/Footer";

export default function Home() {
  return (
    <>
      <main className="flex-1">
        {/* 1 page — intro */}
        <Intro />
        {/* 2 pages — content */}
        <Features />
        <HowItWorks />
      </main>
      {/* 1 page — footer with notes + store links */}
      <Footer />
    </>
  );
}
