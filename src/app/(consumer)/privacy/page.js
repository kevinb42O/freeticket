import Link from 'next/link';
import { ShieldCheck, Lock, Eye, FileText, CheckCircle2, Server, HelpCircle, Mail, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy & Cookies — FreeTicket Oostende',
  description: 'Transparant en marktconform privacybeleid van FreeTicket Oostende. Informatie over gegevensverwerking (AVG/GDPR), essentiële opslag en jouw rechten.',
};

export default function PrivacyPage() {
  return (
    <div className="consumer-page legal-page">
      <header className="legal-hero">
        <div className="container">
          <div className="legal-hero-top">
            <span className="legal-badge">
              <ShieldCheck size={16} /> 100% Marktconform & Privacy-First (AVG / GDPR)
            </span>
            <span className="legal-updated">Laatst bijgewerkt: 22 juli 2026</span>
          </div>
          <h1>Privacy Policy & <em>Cookieverklaring</em></h1>
          <p className="legal-hero-intro">
            Bij FreeTicket Oostende staat jouw privacy en waardigheid centraal. Wij verwerken persoonsgegevens 
            uitsluitend om gratis tickets en vouchers discreet en eerlijk te verdelen. 
            <strong> Wij gebruiken géén tracking cookies, advertentie-trackers of commerciële analyse-tools.</strong>
          </p>
        </div>
      </header>

      <main className="container legal-container">
        {/* Table of contents sidebar */}
        <aside className="legal-sidebar">
          <nav className="legal-toc" aria-label="Inhoudsopgave privacybeleid">
            <h3>Inhoudsopgave</h3>
            <ul>
              <li><a href="#verantwoordelijke">1. Verantwoordelijke voor de verwerking</a></li>
              <li><a href="#cookies">2. Geen tracking cookies (Essentiële opslag)</a></li>
              <li><a href="#gegevens">3. Persoonsgegevens die wij verwerken</a></li>
              <li><a href="#doeleinden">4. Doeleinden en rechtsgronden (AVG Art. 6)</a></li>
              <li><a href="#bewaring">5. Bewaartermijnen van je gegevens</a></li>
              <li><a href="#delen">6. Delen van gegevens met derden</a></li>
              <li><a href="#beveiliging">7. Beveiliging van persoonsgegevens</a></li>
              <li><a href="#rechten">8. Jouw rechten conform de AVG/GDPR</a></li>
              <li><a href="#klachten">9. Klachten & Gegevensbeschermingsautoriteit</a></li>
            </ul>
          </nav>
        </aside>

        {/* Content body */}
        <article className="legal-content">
          <section id="verantwoordelijke" className="legal-section">
            <h2>1. Verantwoordelijke voor de verwerking</h2>
            <p>
              FreeTicket Oostende treedt op als verwerkingsverantwoordelijke in de zin van de Algemene Verordening 
              Gegevensbescherming (AVG / GDPR — Verordening EU 2016/679).
            </p>
            <div className="legal-info-box">
              <strong>FreeTicket Oostende</strong><br />
              Solidariteits- en Participatie-initiatief Oostende<br />
              Locatie: 8400 Oostende, West-Vlaanderen, België<br />
              E-mailadres voor privacyzaken: <a href="mailto:info@freeticket.be">info@freeticket.be</a><br />
              Website: <Link href="/">https://freeticket-oostende.be</Link>
            </div>
          </section>

          <section id="cookies" className="legal-section">
            <h2>2. Geen tracking cookies & essentiële functionele opslag</h2>
            <p>
              Vrijwel elke website plaatst tegenwoordig tientallen volgsystemen en advertentiecookies. 
              <strong> FreeTicket doet dit uit principe NIET.</strong>
            </p>
            <div className="legal-check-grid">
              <div className="legal-check-card is-positive">
                <CheckCircle2 size={20} />
                <div>
                  <h4>GEEN Advertentiecookies</h4>
                  <p>Wij plaatsen geen cookies voor remarketing, gepersonaliseerde advertenties of retargeting.</p>
                </div>
              </div>
              <div className="legal-check-card is-positive">
                <CheckCircle2 size={20} />
                <div>
                  <h4>GEEN Derde-partij Analytics</h4>
                  <p>Wij delen jouw surfgedrag niet met Google Analytics, Meta/Facebook Pixel of commerciële databrokers.</p>
                </div>
              </div>
            </div>

            <h3>Functionele & Essentiële Opslag (Local Storage)</h3>
            <p>
              Om het platform correct te laten functioneren (bijvoorbeeld het onthouden van je actieve sessie en 
              het tonen van je geclaimde vouchers), maken wij uitsluitend gebruik van <strong>noodzakelijke functionele opslag (browser Local Storage)</strong>.
            </p>
            <p>
              Conform Artikel 5(3) van de ePrivacy Richtlijn en de richtlijnen van de Belgische Gegevensbeschermingsautoriteit (GBA) 
              zijn deze strikt noodzakelijke functionele opslagelementen vrijgesteld van voorafgaande toestemming (cookiebanner), 
              aangezien ze uitsluitend dienen om de door jou uitdrukkelijk gevraagde dienst te kunnen leveren.
            </p>
          </section>

          <section id="gegevens" className="legal-section">
            <h2>3. Welke persoonsgegevens verwerken wij?</h2>
            <p>
              Wij verzamelen uitsluitend de minimale gegevens die noodzakelijk zijn voor het beheer van accounts, 
              het uitreiken van vouchers en het voorkomen van fraude.
            </p>

            <h3>A. Voor Bezoekers / Consumenten:</h3>
            <ul>
              <li><strong>Telefoonnummer:</strong> Wordt gebruikt als uniek account-identificatiemiddel en voor SMS-bevestigingscodes bij het inloggen of registreren.</li>
              <li><strong>Optionele Weergavenaam:</strong> De naam die je zelf kiest voor je profiel.</li>
              <li><strong>IP-adres & Tijdstempel:</strong> Worden discreet vastgelegd bij het digitaal ondertekenen van de solidariteitsverklaring (eed op eer) bij een ticket-aanvraag, ter voorkoming van geautomatiseerde bots, dubbele claims en fraude.</li>
              <li><strong>Claimhistorie:</strong> Registratie van aangevraagde tickets en vouchers om de fair-use maandlimiet (maximaal 2 tickets per kalendermaand per inwoner) technisch te handhaven.</li>
            </ul>

            <h3>B. Voor Deelnemende Partners & Handelaars:</h3>
            <ul>
              <li><strong>Bedrijfs- en Contactgegevens:</strong> Handelsnaam, adres, stad, postcode, telefoonnummer, e-mailadres en openingstijden.</li>
              <li><strong>Listing & Ticket-informatie:</strong> Informatie over aangeboden evenementen, aantal beschikbare plaatsen en geüploade ticketbestanden.</li>
            </ul>
          </section>

          <section id="doeleinden" className="legal-section">
            <h2>4. Doeleinden en rechtsgronden van de verwerking (AVG Art. 6)</h2>
            <p>
              Elke verwerking van persoonsgegevens door FreeTicket rust op een expliciete wettelijke grondslag conform Artikel 6 van de AVG:
            </p>
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Doeleinde</th>
                  <th>Verwerkte Gegevens</th>
                  <th>Rechtsgrond (AVG)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Accountbeheer en SMS-verificatie</td>
                  <td>Telefoonnummer, verificatiecode</td>
                  <td><strong>Uitvoering overeenkomst</strong> (Art. 6(1)(b) AVG)</td>
                </tr>
                <tr>
                  <td>Uitreiking van digitale tickets en afhaalvouchers</td>
                  <td>Vouchercode, gekoppeld account ID</td>
                  <td><strong>Uitvoering overeenkomst</strong> (Art. 6(1)(b) AVG)</td>
                </tr>
                <tr>
                  <td>Handhaving van fair-use limieten (max. 2 tickets/maand)</td>
                  <td>Claimhistorie, maandteller</td>
                  <td><strong>Gerechtvaardigd belang</strong> (Art. 6(1)(f) AVG)</td>
                </tr>
                <tr>
                  <td>Fraudepreventie, botbestrijding & misbruikonderzoek</td>
                  <td>IP-adres, tijdstempel solidariteitsverklaring</td>
                  <td><strong>Gerechtvaardigd belang</strong> (Art. 6(1)(f) AVG)</td>
                </tr>
                <tr>
                  <td>Beheer van verifieerbare partneraccounts</td>
                  <td>Bedrijfsnaam, e-mail, adres, contactpersoon</td>
                  <td><strong>Uitvoering overeenkomst</strong> (Art. 6(1)(b) AVG)</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section id="bewaring" className="legal-section">
            <h2>5. Bewaartermijnen van persoonsgegevens</h2>
            <p>
              Wij bewaren persoonsgegevens niet langer dan noodzakelijk voor de realisatie van de doeleinden waarvoor ze zijn verzameld:
            </p>
            <ul>
              <li><strong>Accountgegevens consument:</strong> Bewaard zolang het account actief is. Bij verzoek tot accountverwijdering worden alle identificeerbare gegevens binnen 30 dagen definitief gewist of geanonimiseerd.</li>
              <li><strong>Claim- en Voucherinformatie:</strong> 12 maanden na afloop van het evenement, waarna de gegevens geanonimiseerd worden voor geaggregeerde maatschappelijke statistieken (bijv. &quot;aantal geschonken tickets in Oostende&quot;).</li>
              <li><strong>IP-beveiligingslogs:</strong> Maximaal 90 dagen na de claimtransactie, behalve indien nodig in het kader van een lopend onderzoek naar fraude of misbruik.</li>
              <li><strong>Partnergegevens:</strong> Gedurende de looptijd van het partnerschap plus 5 jaar conform boekhoudkundige en fiscale bewaartermijnen.</li>
            </ul>
          </section>

          <section id="delen" className="legal-section">
            <h2>6. Delen van gegevens met derden</h2>
            <p>
              FreeTicket verkoopt, verhuurt of deelt jouw persoonsgegevens <strong>NOOIT</strong> met commerciële derden, data-makelaars of adverteerders.
            </p>
            <p>
              Gegevens worden uitsluitend gedeeld in de volgende strikt beperkte situaties:
            </p>
            <ul>
              <li><strong>Met Deelnemende Partners (bij fysiek ophalen):</strong> Wanneer je kiest voor een fysieke afhaalvoucher, ziet de partner uitsluitend de unieke vouchercode en de naam van het ticket om de voucher bij afhaling in de zaak af te vinken. De partner krijgt <em>geen</em> toegang tot jouw persoonlijke profiel of telefoonnummer.</li>
              <li><strong>Met Technische Dienstverleners (Verwerkers):</strong> Voor het verzenden van SMS-verificatiecodes (bijv. gecertificeerde telecom/SMS providers) of beveiligde hosting in Europese datacenters (conform ISO 27001 en AVG-verwerkersovereenkomsten).</li>
              <li><strong>Wettelijke Verplichting:</strong> Indien wij hiertoe wettelijk verplicht worden op grond van een gerechtelijk bevel of vordering van bevoegde Belgische autoriteiten.</li>
            </ul>
          </section>

          <section id="beveiliging" className="legal-section">
            <h2>7. Beveiliging van persoonsgegevens</h2>
            <p>
              FreeTicket neemt passende technische en organisatorische maatregelen om persoonsgegevens te beschermen tegen verlies, misbruik, ongeoorloofde toegang of openbaarmaking:
            </p>
            <ul>
              <li>Alle gegevensoverdracht verloopt via versleutelde verbindingen (HTTPS / TLS 1.3).</li>
              <li>Toegang tot het beheerdersdashboard is beveiligd met strikte authenticatie en rolgebaseerde toegangscontrole.</li>
              <li>Gevoelige gegevens zoals verificatiecodes en unieke tokens worden gehasht of voorzien van een korte verlooptijd.</li>
            </ul>
          </section>

          <section id="rechten" className="legal-section">
            <h2>8. Jouw rechten conform de AVG / GDPR</h2>
            <p>
              Als betrokkene beschik je over uitgebreide rechten met betrekking tot jouw persoonsgegevens:
            </p>
            <div className="legal-rights-grid">
              <div className="legal-right-card">
                <h4>Recht op Inzage (Art. 15 AVG)</h4>
                <p>Je hebt het recht om kosteloos uitsluitsel en een afschrift te vragen van de persoonsgegevens die wij over jou verwerken.</p>
              </div>
              <div className="legal-right-card">
                <h4>Recht op Rectificatie (Art. 16 AVG)</h4>
                <p>Je kunt onjuiste of onvolledige gegevens in je profiel laten aanpassen.</p>
              </div>
              <div className="legal-right-card">
                <h4>Recht op Gegevenswissing (Art. 17 AVG)</h4>
                <p>Je kunt verzoeken om jouw account en gerelateerde persoonsgegevens permanent te laten verwijderen (&quot;recht op vergeten te worden&quot;).</p>
              </div>
              <div className="legal-right-card">
                <h4>Recht op Beperking (Art. 18 AVG)</h4>
                <p>Je kunt in bepaalde gevallen verzoeken om de verwerking van jouw gegevens tijdelijk stil te leggen.</p>
              </div>
              <div className="legal-right-card">
                <h4>Recht op Overdraagbaarheid (Art. 20 AVG)</h4>
                <p>Je hebt het recht om je gegevens in een gestructureerd en machinaal leesbaar formaat te ontvangen.</p>
              </div>
              <div className="legal-right-card">
                <h4>Recht op Bezwaar (Art. 21 AVG)</h4>
                <p>Je kunt bezwaar maken tegen verwerkingen die gebaseerd zijn op ons gerechtvaardigd belang.</p>
              </div>
            </div>
            <p className="legal-contact-prompt">
              Om gebruik te maken van je rechten kun je eenvoudig een e-mail sturen naar <a href="mailto:info@freeticket.be">info@freeticket.be</a>. Wij reageren binnen uiterlijk 30 dagen.
            </p>
          </section>

          <section id="klachten" className="legal-section">
            <h2>9. Klachten & Gegevensbeschermingsautoriteit</h2>
            <p>
              Mocht je van mening zijn dat wij jouw persoonsgegevens niet op een correcte of rechtmatige manier verwerken, 
              vragen wij je vriendelijk om eerst contact met ons op te nemen via <a href="mailto:info@freeticket.be">info@freeticket.be</a>.
            </p>
            <p>
              Je hebt tevens altijd het recht om een klacht in te dienen bij de toezichthoudende autoriteit voor gegevensbescherming in België:
            </p>
            <div className="legal-info-box">
              <strong>Gegevensbeschermingsautoriteit (GBA / APD)</strong><br />
              Drukpersstraat 35, 1000 Brussel, België<br />
              Telefoon: +32 (0)2 274 48 00<br />
              E-mail: <a href="mailto:contact@apd-gba.be">contact@apd-gba.be</a><br />
              Website: <a href="https://www.gegevensbeschermingsautoriteit.be" target="_blank" rel="noopener noreferrer">https://www.gegevensbeschermingsautoriteit.be</a>
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}
