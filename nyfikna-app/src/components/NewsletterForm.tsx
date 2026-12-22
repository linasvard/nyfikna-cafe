import { useRef, useState, type FormEvent } from 'react';
import { primary } from '../styles';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const NewsletterForm = () => {
  const [email, setEmail] = useState('');
  const [hasError, setHasError] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!emailPattern.test(email.trim())) {
      setHasError(true);
      setIsSubscribed(false);
      inputRef.current?.focus();
      return;
    }

    // Simulerad anmälan: ingen adress skickas eller sparas.
    setHasError(false);
    setIsSubscribed(true);
    setEmail('');
  };

  return (
    <section
      aria-labelledby="newsletter-title"
      className="grid gap-x-12 gap-y-6 py-10 md:grid-cols-2">
      <div>
        <h2
          id="newsletter-title"
          className="font-display text-3xl font-semibold tracking-[-0.03em]">
          Nyfiken på mer?
        </h2>
        <p className="mt-2 text-base">
          Få nybakade nyheter från caféet i vårt nyhetsbrev.
        </p>
      </div>
      <form noValidate onSubmit={handleSubmit}>
        <label htmlFor="newsletter-email" className="text-sm font-bold">
          E-postadress
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <input
            ref={inputRef}
            id="newsletter-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setHasError(false);
              setIsSubscribed(false);
            }}
            aria-invalid={hasError}
            aria-describedby={
              hasError
                ? 'newsletter-error newsletter-note'
                : 'newsletter-note'
            }
            className="min-h-12 w-full min-w-0 rounded-full border border-espresso bg-paper px-5 text-base sm:flex-1"
          />
          <button
            type="submit"
            className={`${primary} cursor-pointer self-start sm:self-auto`}>
            Prenumerera
          </button>
        </div>
        {hasError && (
          <p
            id="newsletter-error"
            role="alert"
            className="mt-3 text-sm font-bold">
            Ange en giltig e-postadress.
          </p>
        )}
        <p role="status" className="text-sm font-bold">
          {isSubscribed && (
            <span className="mt-3 block">Tack! Du är nu anmäld.</span>
          )}
        </p>
        <p id="newsletter-note" className="mt-3 text-sm">
          Formuläret är en demo. Din e-postadress sparas inte.
        </p>
      </form>
    </section>
  );
};

export default NewsletterForm;
