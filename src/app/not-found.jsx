import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./not-found.module.css";

export const metadata = {
  title: "Página não encontrada | Portal Integrador",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className={styles.pagina}>
        <p className={styles.codigo}>404</p>
        <h1 className={styles.titulo}>Página não encontrada</h1>
        <p className={styles.texto}>
          O endereço que você acessou não existe ou foi removido.
        </p>
        <Link href="/" className={styles.botao}>
          Voltar para o início
        </Link>
      </main>
      <Footer />
    </>
  );
}
