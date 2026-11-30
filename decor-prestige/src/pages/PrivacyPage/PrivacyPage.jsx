import ProductsNavbar from '../ProductsPage/ProductsNavbar';
import Footer from '../../components/layout/Footer/Footer';
import Container from '../../components/ui/Container/Container';
import { site } from '../../data/site';
import heroStyles from '../ProductsPage/ProductsPage.module.css';
import styles from './PrivacyPage.module.css';

/* Dane firmy do uzupełnienia przez klientkę */
const COMPANY_NIP = '[NIP do uzupełnienia]';

export default function PrivacyPage() {
  const { contact } = site;

  return (
    <>
      <ProductsNavbar />
      <main>
        <section className={heroStyles.hero}>
          <Container>
            <div className={heroStyles.heroInner}>
              <p className={heroStyles.heroEyebrow}>Informacje prawne</p>
              <h1 className={heroStyles.heroHeading}>
                Polityka <em className={heroStyles.heroAccent}>prywatności</em>
              </h1>
            </div>
          </Container>
        </section>

        <Container>
          <article className={styles.content}>
            <h2>1. Administrator danych</h2>
            <p>
              Administratorem Twoich danych osobowych jest Barbara Charchut, prowadząca działalność
              gospodarczą pod nazwą {site.name}, {contact.address.street}, {contact.address.city},
              NIP: {COMPANY_NIP}. Kontakt w sprawach danych osobowych:
              e-mail <a href={contact.emailHref}>{contact.email}</a>, tel. <a href={contact.phoneHref}>{contact.phone}</a>.
            </p>

            <h2>2. Jakie dane zbieramy i w jakim celu</h2>
            <p>Gdy wysyłasz formularz kontaktowy, przetwarzamy podane w nim dane: imię i nazwisko, adres e-mail, numer telefonu (jeśli go podasz) oraz treść wiadomości. Wykorzystujemy je, aby:</p>
            <ul>
              <li>odpowiedzieć na Twoje zapytanie i umówić wizytę pomiarowo-doradczą — podstawa: art. 6 ust. 1 lit. b RODO (działania przed zawarciem umowy na Twoje żądanie),</li>
              <li>prowadzić z Tobą korespondencję oraz ewentualnie dochodzić roszczeń lub się przed nimi bronić — podstawa: art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes administratora).</li>
            </ul>
            <p>Podanie danych jest dobrowolne, ale bez nich nie będziemy mogli odpowiedzieć na zapytanie.</p>

            <h2>3. Jak długo przechowujemy dane</h2>
            <p>
              Dane z formularza przechowujemy przez czas potrzebny do obsługi zapytania, a jeśli dojdzie
              do zawarcia umowy — przez okres jej realizacji oraz przedawnienia roszczeń i wymagany
              przepisami podatkowymi. Jeśli współpraca nie zostanie podjęta, usuwamy korespondencję
              nie później niż po 12 miesiącach.
            </p>

            <h2>4. Komu przekazujemy dane</h2>
            <p>Dane mogą być przekazywane wyłącznie podmiotom, które pomagają nam w prowadzeniu strony i obsłudze korespondencji:</p>
            <ul>
              <li>dostawcy hostingu poczty e-mail (SEOHOST),</li>
              <li>dostawcy hostingu strony internetowej (Vercel Inc.),</li>
              <li>firmie Google (mapa dojazdu, czcionki strony, opinie z wizytówki Google).</li>
            </ul>
            <p>
              Część z tych podmiotów może przetwarzać dane poza Europejskim Obszarem Gospodarczym (np. w USA).
              Odbywa się to na podstawie standardowych klauzul umownych zatwierdzonych przez Komisję Europejską
              lub programu EU-U.S. Data Privacy Framework.
            </p>

            <h2>5. Twoje prawa</h2>
            <p>Masz prawo do:</p>
            <ul>
              <li>dostępu do swoich danych i otrzymania ich kopii,</li>
              <li>sprostowania (poprawienia) danych,</li>
              <li>usunięcia danych,</li>
              <li>ograniczenia przetwarzania,</li>
              <li>przenoszenia danych,</li>
              <li>wniesienia sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie,</li>
              <li>wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).</li>
            </ul>
            <p>Aby skorzystać z tych praw, napisz na adres <a href={contact.emailHref}>{contact.email}</a>.</p>

            <h2>6. Pliki cookies i statystyki</h2>
            <p>
              Strona nie wykorzystuje plików cookies do celów marketingowych ani reklamowych. Do zliczania
              odwiedzin używamy narzędzia Vercel Web Analytics, które nie zapisuje cookies i nie pozwala
              na identyfikację odwiedzających — zbiera wyłącznie zanonimizowane, zbiorcze statystyki.
            </p>
            <p>
              Na stronie kontaktowej osadzona jest mapa Google Maps. Po jej wyświetleniu Google może
              zapisywać własne pliki cookies zgodnie ze swoją polityką prywatności
              (<a href="https://policies.google.com/privacy?hl=pl" target="_blank" rel="noopener noreferrer">policies.google.com/privacy</a>).
              Możesz zarządzać plikami cookies w ustawieniach swojej przeglądarki.
            </p>

            <h2>7. Zmiany polityki prywatności</h2>
            <p>Polityka prywatności może być aktualizowana. Aktualna wersja jest zawsze dostępna na tej stronie.</p>

            <p className={styles.updated}>Ostatnia aktualizacja: grudzień 2026 r.</p>
          </article>
        </Container>
      </main>
      <Footer />
    </>
  );
}
