import { getCountries, getCountryCallingCode, type CountryCode } from "libphonenumber-js";
import { useEffect, useId, useRef, useState } from "react";
import { parseContactPhone } from "@/lib/contact-phone";
import styles from "./contact-phone-field.module.css";

const regionNames = new Intl.DisplayNames("es-CO", { type: "region" });
const countryOptions = getCountries()
  .map((code) => ({
    code,
    name: regionNames.of(code) ?? code,
    prefix: `+${getCountryCallingCode(code)}`,
  }))
  .sort((a, b) => a.name.localeCompare(b.name, "es"));

function searchText(value: string) {
  return value.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function CountryFlag({ country }: { country: CountryCode }) {
  if (country === "CO") {
    return (
      <svg width="20" height="14" viewBox="0 0 30 20" aria-hidden="true">
        <path fill="#FCD116" d="M0 0h30v10H0z" />
        <path fill="#003893" d="M0 10h30v5H0z" />
        <path fill="#CE1126" d="M0 15h30v5H0z" />
      </svg>
    );
  }
  const flag = String.fromCodePoint(...Array.from(country, (letter) => 0x1f1e6 + letter.charCodeAt(0) - 65));
  return <span aria-hidden="true">{flag}</span>;
}

export function ContactPhoneField({ country, value, onChange, errorId }: {
  country: CountryCode;
  value: string;
  onChange: (country: CountryCode, value: string) => void;
  errorId?: string;
}) {
  const inputId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const term = searchText(query);
  const matchingCountries = countryOptions.filter(
    ({ name, prefix }) => searchText(name).includes(term) || prefix.includes(term),
  );

  useEffect(() => {
    if (open) search.current?.focus();
  }, [open]);

  function closeCountries() {
    setOpen(false);
    toggle.current?.focus();
  }

  function formatPastedInternationalNumber() {
    if (!/^\s*(?:\+|00)/.test(value)) return;
    const phone = parseContactPhone(value, country);
    if (phone?.country) onChange(phone.country, phone.formatNational());
  }

  return (
    <div className={styles.field} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        event.stopPropagation();
        closeCountries();
      }
    }}>
      <label htmlFor={inputId}>Celular</label>
      <div className={styles.controls}>
        <button
          ref={toggle}
          type="button"
          className={styles.country}
          aria-label={`País e indicativo: ${regionNames.of(country) ?? country}, +${getCountryCallingCode(country)}`}
          aria-expanded={open}
          aria-controls={`${inputId}-countries`}
          onClick={() => {
            setQuery("");
            setOpen((current) => !current);
          }}
        >
          <span className={styles.prefix} aria-hidden="true">
            <CountryFlag country={country} />
            +{getCountryCallingCode(country)}
            <span className={styles.chevron}>⌄</span>
          </span>
        </button>
        <input
          id={inputId}
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          aria-invalid={errorId ? true : undefined}
          aria-describedby={errorId}
          value={value}
          onChange={(event) => onChange(country, event.target.value)}
          onBlur={formatPastedInternationalNumber}
        />
      </div>
      <div id={`${inputId}-countries`} className={styles.countryPicker} hidden={!open}>
        {open && (
          <>
            <input
              ref={search}
              type="search"
              aria-label="Buscar país o indicativo"
              placeholder="Buscar país o indicativo"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {matchingCountries.length ? (
              <ul className={styles.options} aria-label="Países e indicativos">
                {matchingCountries.map((option) => (
                  <li key={option.code}>
                    <button
                      type="button"
                      aria-pressed={option.code === country}
                      onClick={() => {
                        onChange(option.code, value);
                        closeCountries();
                      }}
                    >
                      <span>{option.name}</span>
                      <span>{option.prefix}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : <p role="status">No encontramos países con esa búsqueda.</p>}
          </>
        )}
      </div>
    </div>
  );
}
