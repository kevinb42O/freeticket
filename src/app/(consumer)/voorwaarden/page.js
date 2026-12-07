import Link from 'next/link';
import { Scale, ShieldAlert, CheckCircle2, FileText, Ban, AlertCircle, MapPin, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Algemene Voorwaarden — FreeTicket Oostende',
  description: 'Marktconforme algemene gebruiksvoorwaarden van FreeTicket Oostende. Afspraken over eerlijk gebruik, de solidariteitsverklaring en het verbod op doorverkoop.',
};

export default function TermsPage() {
  return (
    <div className="consumer-page legal-page">
      <header className="legal-hero">
        <div className="container">
          <div className="legal-hero-top">
            <span className="legal-badge">
              <Scale size={16} /> Marktconform & Juridisch Verankerd (Belgisch Recht)
            </span>
            <span className="legal-updated">Laatst bijgewerkt: 22 juli 2026</span>
          </div>
          <h1>Algemene <em>Gebruiksvoorwaarden</em></h1>
          <p className="legal-hero-intro">
            Deze voorwaarden regelen de toegang tot en het gebruik van het FreeTicket Oostende platform. 
            FreeTicket is een gratis solidariteitsplatform dat geschonken evenementtickets en vouchers eerlijk verdeelt onder inwoners van Oostende. 
            <strong> Het doorverkopen of commercieel verhandelen van verkregen tickets is streng verboden.</strong>
          </p>
        </div>
      </header>

      <main className="container legal-container">
        {/* Table of contents sidebar */}
        <aside className="legal-sidebar">
          <nav className="legal-toc" aria-label="Inhoudsopgave algemene voorwaarden">
            <h3>Inhoudsopgave</h3>
            <ul>
              <li><a href="#definities">1. Definities & Toepassingsgebied</a></li>
              <li><a href="#karakter">2. Aard van het initiatief (100% Gratis)</a></li>
              <li><a href="#account">3. Account & SMS-verificatie</a></li>
              <li><a href="#fairuse">4. Fair Use & Maandelijkse Ticketlimiet</a></li>
              <li><a href="#eedverklaring">5. De Solidariteitsverklaring</a></li>
              <li><a href="#verbod">6. Strikte verbodsbepalingen & Doorverkoop</a></li>
              <li><a href="#vouchers">7. Vouchers & Partner-afhandeling</a></li>
              <li><a href="#aansprakelijkheid">8. Aansprakelijkheidsbeperking & Overmacht</a></li>
              <li><a href="#misbruik">9. Moderatie & Accountschorsing</a></li>
              <li><a href="#toepasselijkrecht">10. Toepasselijk recht & Bevoegde rechtbank</a></li>
            </ul>
          </nav>
        </aside>

        {/* Content body */}
        <article className="legal-content">
          <section id="definities" className="legal-section">
            <h2>1. Definities & Toepassingsgebied</h2>
            <p>
              In deze Algemene Gebruiksvoorwaarden (hierna: &quot;Voorwaarden&quot;) worden de volgende begrippen gehanteerd:
            </p>
            <ul>
              <li><strong>FreeTicket Oostende (&quot;Platform&quot;):</strong> Het solidariteits- en participatieplatform toegankelijk via freeticket-oostende.be.</li>
              <li><strong>Gebruiker (&quot;Consument / Bezoeker&quot;):</strong> Iedere natuurlijke persoon die het platform bezoekt, een account aanmaakt of tickets aanvraagt.</li>
              <li><strong>Partner (&quot;Provider / Handelaar / Organisator&quot;):</strong> De zelfstandige onderneming, vereniging of evenementenorganisator uit Oostende die kosteloos tickets beschikbaar stelt.</li>
              <li><strong>Ticket / Voucher:</strong> Het digitale toegangsbewijs of de afhaalvoucher waarmee een gebruiker recht krijgt op toegang tot een specifiek evenement of activiteit.</li>
              <li><strong>Solidariteitsverklaring:</strong> De digitale eed op eer waarin de gebruiker bevestigt het ticket zelf te benutten en de waarden van eerlijke verdeling te respecteren.</li>
            </ul>
          </section>

          <section id="karakter" className="legal-section">
            <h2>2. Aard van het initiatief (100% Kosteloos)</h2>
            <p>
              FreeTicket Oostende is een maatschappelijk gedragen initiatief dat tot doel heeft leegstaande stoelen bij cultuur-, sport- en recreatie-evenementen om te zetten in sociale waarde.
            </p>
            <div className="legal-info-box">
              <strong>Geen Commerciële Transacties:</strong><br />
              Alle aangeboden tickets op FreeTicket zijn <strong>100% kosteloos</strong> voor de gebruiker. Er worden geen lidmaatschapskosten, reserveringskosten of verwerkingskosten in rekening gebracht. Tickets hebben geen geldelijke wisselwaarde en kunnen onder geen beding worden ingewisseld voor contant geld of kadobonnen.
            </div>
          </section>

          <section id="account" className="legal-section">
            <h2>3. Accountregistratie & SMS-verificatie</h2>
            <p>
              Om gebruik te maken van de ticket-aanvraagvoorziening moet de gebruiker zich registreren via een geldig mobiel telefoonnummer.
            </p>
            <ul>
              <li>Elk telefoonnummer kan aan maximaal één uniek gebruikersaccount gekoppeld worden.</li>
              <li>De gebruiker garandeert dat de verstrekte gegevens juist, actueel en volledig zijn.</li>
              <li>Het aanmaken van meerdere accounts via geautomatiseerde scripts, virtuele nummers of valse gegevens is uitdrukkelijk verboden.</li>
            </ul>
          </section>

          <section id="fairuse" className="legal-section">
            <h2>4. Fair Use Beleid & Maandelijkse Ticketlimiet</h2>
            <p>
              Om ervoor te zorgen dat zo veel mogelijk inwoners van Oostende de kans krijgen om evenementen bij te wonen, hanteren wij een strikt <strong>Fair Use Beleid</strong>.
            </p>
            <div className="legal-check-grid">
              <div className="legal-check-card">
                <CheckCircle2 size={20} />
                <div>
                  <h4>Maximaal 2 Tickets per Kalendermaand</h4>
                  <p>Een gebruiker kan per kalendermaand maximaal 2 tickets of vouchers claimen via het platform.</p>
                </div>
              </div>
              <div className="legal-check-card">
                <AlertCircle size={20} />
                <div>
                  <h4>Zorgvuldige Annulatie</h4>
                  <p>Kun je onverwachts niet gaan? Je bent verplicht het ticket tijdig via je account te annuleren zodat het opnieuw vrijkomt.</p>
                </div>
              </div>
            </div>
          </section>

          <section id="eedverklaring" className="legal-section">
            <h2>5. De Solidariteitsverklaring (Eed op Eer)</h2>
            <p>
              Bij het aanvragen van elk ticket ondertekent de gebruiker digitaal een <strong>Solidariteitsverklaring op eer</strong>. 
              Hiermee verklaart de gebruiker uitdrukkelijk:
            </p>
            <ul>
              <li>Dat het aangevraagde ticket uitsluitend bestemd is voor persoonlijk gebruik door de gebruiker of diens directe medebezoeker.</li>
              <li>Dat de gebruiker geen stoel bezet houdt die voor iemand anders met schaarste bedoeld is.</li>
              <li>Dat de gebruiker op de hoogte is van de sancties bij misbruik of illegale doorverkoop.</li>
            </ul>
          </section>

          <section id="verbod" className="legal-section">
            <h2>6. Strikte Verbodsbepalingen & Verbod op Doorverkoop</h2>
            <p>
              Het succes en het voortbestaan van FreeTicket steunt op vertrouwen en integriteit. Elk misbruik wordt streng aangepakt.
            </p>
            <div className="legal-danger-box">
              <div className="legal-danger-header">
                <Ban size={22} />
                <h3>STRIKT VERBODEN: Commerciële Doorverkoop & Handel</h3>
              </div>
              <p>Het is categoriek en onder alle omstandigheden verboden om via FreeTicket verkregen tickets of vouchers:</p>
              <ul>
                <li>Te koop aan te bieden op tweedehands platformen (zoals 2dehands.be, Marktplaats, Vinted, Facebook Marketplace of TicketSwap).</li>
                <li>Te ruilen voor geld, goederen of diensten.</li>
                <li>Commercieel te exploiteren of aan te bieden als prijs in winacties zonder schriftelijke toestemming.</li>
              </ul>
              <p><strong>Sanctie:</strong> Bij constatering van doorverkoop of handel wordt het account onmiddellijk en permanent geblokkeerd, worden alle actieve vouchers geannuleerd en behoudt FreeTicket zich het recht voor juridische stappen te ondernemen.</p>
            </div>
          </section>

          <section id="vouchers" className="legal-section">
            <h2>7. Vouchers & Partner-afhandeling</h2>
            <p>
              FreeTicket biedt zowel digitale tickets (PDF/barcode) als fysieke afhaalvouchers aan:
            </p>
            <ul>
              <li><strong>Fysieke Afhaalvouchers:</strong> Indien de voucher bij een lokale partner in Oostende moet worden opgehaald, dient de gebruiker rekening te houden met de vermelde openingstijden en afhaalinstructies van de partner.</li>
              <li><strong>Geldigheid:</strong> Elke voucher heeft een expliciete vervaldatum. Na het verstrijken van de vervaldatum vervalt het recht op afhaling of toegang onherroepelijk.</li>
              <li><strong>Geen Contante Waarde:</strong> Vouchers geven uitsluitend recht op toegang tot het specifieke evenement en zijn nooit inwisselbaar voor geld of tegoeden.</li>
            </ul>
          </section>

          <section id="aansprakelijkheid" className="legal-section">
            <h2>8. Aansprakelijkheidsbeperking & Overmacht</h2>
            <p>
              FreeTicket Oostende treedt op als bemiddelend platform tussen geschonken tickets van partners en de inwoners van Oostende.
            </p>
            <ul>
              <li><strong>Programmawijzigingen & Annulaties:</strong> FreeTicket is niet aansprakelijk voor het afgelasten, uitstellen of inhoudelijk wijzigen van evenementen door de organisator of partner.</li>
              <li><strong>Overmacht:</strong> In geval van overmacht (zoals extreme weersomstandigheden, overheidsmaatregelen, stroomuitval of technische storingen) kan FreeTicket niet aansprakelijk worden gesteld voor het niet kunnen leveren van vouchers.</li>
              <li><strong>Indirecte Schade:</strong> FreeTicket is in geen geval aansprakelijk voor indirecte schade, zoals reiskosten of gemaakte consumptiekosten bij het evenement.</li>
            </ul>
          </section>

          <section id="misbruik" className="legal-section">
            <h2>9. Moderatie, Schorsing & Misbruikmeldingen</h2>
            <p>
              Om de kwaliteit en eerlijkheid van het platform te waarborgen, monitort ons moderatieteam de naleving van deze voorwaarden.
            </p>
            <ul>
              <li>Bij vermoeden van misbruik, het niet-komen opdagen bij herhaling (&quot;no-show&quot;) of poging tot omzeiling van de limieten heeft FreeTicket het recht om een account tijdelijk (bijv. 30 dagen) of permanent te schorsen.</li>
              <li>Gebruikers en partners kunnen verdachte situaties discreet melden via ons <Link href="/meld-misbruik">Meldpunt Misbruik</Link>.</li>
            </ul>
          </section>

          <section id="toepasselijkrecht" className="legal-section">
            <h2>10. Toepasselijk Recht & Bevoegde Rechtbank</h2>
            <p>
              Op deze Gebruiksvoorwaarden en alle geschillen die hieruit voortvloeien is uitsluitend het <strong>Belgisch recht</strong> van toepassing.
            </p>
            <p>
              In geval van een geschil verbinden de partijen zich ertoe eerst te streven naar een minnelijke oplossing. 
              Indien geen minnelijke schikking wordt bereikt, zijn uitsluitend de rechtbanken van het gerechtelijk arrondissement 
              <strong> West-Vlaanderen (afdeling Oostende / Brugge)</strong> bevoegd.
            </p>

            <div className="legal-contact-card">
              <h3>Vragen over de Algemene Voorwaarden?</h3>
              <p>Neem gerust contact met ons op via <a href="mailto:info@freeticket.be">info@freeticket.be</a> of stel je vraag op onze FAQ pagina.</p>
              <div className="legal-contact-actions">
                <Link href="/faq" className="legal-btn-primary">
                  Naar Veelgestelde Vragen <ArrowRight size={16} />
                </Link>
                <Link href="/privacy" className="legal-btn-secondary">
                  Bekijk Privacy Policy
                </Link>
              </div>
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}
