'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowDownRight, ArrowRight, ChevronDown, Search, X } from 'lucide-react';
import CoralDivider from './CoralDivider';
import EditorialHero from './EditorialHero';
import styles from './FaqClient.module.css';

function normalizeSearch(value) {
  return value.toLocaleLowerCase('nl-BE').normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

export default function FaqClient({ topics }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const search = query.trim();
  const terms = normalizeSearch(search).split(/\s+/).filter(Boolean);
  const visibleTopics = topics.map((topic) => ({
    ...topic,
    questions: topic.questions.filter((item) => {
      const text = normalizeSearch(`${topic.title} ${item.question} ${item.answer} ${item.keywords}`);
      return terms.every((term) => text.includes(term));
    }),
  })).filter((topic) => topic.questions.length > 0);
  const resultCount = visibleTopics.reduce((total, topic) => total + topic.questions.length, 0);

  function clearSearch() {
    setQuery('');
    inputRef.current.focus();
  }

  return (
    <div className={`faq-page ${styles.page}`}>
      <EditorialHero
        image="/images/events/demo-programma-folk.webp"
        imageSizes="(max-width: 720px) max(100vw, 112svh), max(72vw, 134svh)"
        title={<>Veelgestelde <em>vragen</em></>}
        className={styles.header}
        action={
          <div className={styles.search} role="search" aria-label="Veelgestelde vragen">
            <label htmlFor="faq-search">Zoek in de vragen</label>
            <div className={styles.searchField}>
              <Search size={18} aria-hidden="true" />
              <input
                ref={inputRef}
                id="faq-search"
                type="search"
                placeholder="Bijv. afhalen of annuleren"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Escape' && query) clearSearch();
                }}
              />
              {query && (
                <button type="button" onClick={clearSearch} aria-label="Wis zoekopdracht">
                  <X size={18} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        }
      >
        Over tickets reserveren, afhalen en zelf plaatsen aanbieden.
      </EditorialHero>

      <CoralDivider />

      <nav className={styles.topics} aria-label="Onderwerpen">
        <ul className={`container ${styles.topicList}`} role="list">
          {visibleTopics.map((topic) => (
            <li key={topic.id}>
              <a href={`#${topic.id}`}>{topic.title} <ArrowDownRight size={16} aria-hidden="true" /></a>
            </li>
          ))}
          <li><a href="#faq-contact">Contact <ArrowDownRight size={16} aria-hidden="true" /></a></li>
        </ul>
      </nav>

      <div className={styles.content}>
        <div className={`container ${styles.layout}`}>
          <div className={styles.results} role="status" aria-atomic="true">
            {search && (resultCount === 1 ? '1 vraag gevonden' : `${resultCount} vragen gevonden`)}
          </div>
          {visibleTopics.map((topic) => (
            <section key={topic.id} aria-labelledby={topic.id} className={styles.group}>
              <h2 id={topic.id} tabIndex={-1}>{topic.title}</h2>
              <div className={styles.questions}>
                {topic.questions.map(({ id, question, answer, link }) => (
                  <details key={id} name="faq-questions" className={styles.question}>
                    <summary>
                      {question}
                      <ChevronDown size={18} aria-hidden="true" />
                    </summary>
                    <div className={styles.answer}>
                      <p>{answer}</p>
                      {link && (
                        <Link className={styles.textLink} href={link.href}>
                          {link.label} <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}

          {resultCount === 0 && (
            <div className={styles.empty}>
              <h2>Geen passende vragen</h2>
              <p>Probeer een kortere zoekterm of bekijk alle vragen.</p>
              <button type="button" className={styles.textLink} onClick={clearSearch}>Toon alle vragen</button>
            </div>
          )}

          <section aria-labelledby="faq-contact" className={styles.contact}>
            <h2 id="faq-contact" tabIndex={-1}>Nog een vraag?</h2>
            <a className={styles.textLink} href="mailto:info@freeticket.be">
              info@freeticket.be <ArrowRight size={15} aria-hidden="true" />
            </a>
          </section>
        </div>
      </div>
    </div>
  );
}
