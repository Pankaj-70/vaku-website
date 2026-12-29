import { useEffect } from "react";
import Hero from "../components/Hero";
import SearchDemo from "../components/SearchDemo";
import WhyVaku from "../components/WhyVaku";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import DownloadSection from "../components/DownloadSection";
import Contact from "../components/Contact";

export default function Home() {
  useEffect(() => { document.title = "Vaku: find your photos by describing them"; }, []);
  return (<><Hero /><SearchDemo /><WhyVaku /><Features /><HowItWorks /><DownloadSection /><Contact /></>);
}
