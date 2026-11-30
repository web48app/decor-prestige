import { Link } from 'react-router-dom';
import ProductsNavbar from '../ProductsPage/ProductsNavbar';
import Footer from '../../components/layout/Footer/Footer';
import Container from '../../components/ui/Container/Container';
import styles from '../ProductsPage/ProductsPage.module.css';

export default function NotFoundPage() {
  return (
    <>
      <ProductsNavbar />
      <main>
        <section className={styles.hero}>
          <Container>
            <div className={styles.heroInner}>
              <p className={styles.heroEyebrow}>Błąd 404</p>
              <h1 className={styles.heroHeading}>
                Nie znaleziono<br />
                <em className={styles.heroAccent}>tej strony</em>
              </h1>
              <p className={styles.heroSub}>
                Strona, której szukasz, nie istnieje lub została przeniesiona.
              </p>
              <p style={{ marginTop: '2rem' }}>
                <Link to="/" className={styles.cta}>Wróć na stronę główną →</Link>
              </p>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
