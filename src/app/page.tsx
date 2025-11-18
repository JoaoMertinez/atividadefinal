import styles from "./page.module.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Page from "@/components/page";
import { main } from "@popperjs/core";

//npm install bootstrap @popperjs/core

export default function Home() {
  return (
    <main>
        <Navbar />
          <Page />
        <Footer />
    </main>
  );
}
