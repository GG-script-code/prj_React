/**
 * Messaggio da mostrare quando una richiesta fallisce.
 * Il NYT risponde 429 se si superano le richieste consentite: in quel caso
 * l'utente deve sapere che basta aspettare. I dettagli tecnici non si mostrano.
 */
export function getErrorMessage(err, defaultMessage) {
  if (err.response?.status === 429) {
    return 'Troppe richieste in poco tempo. Attendi un minuto e riprova.';
  }
  return defaultMessage;
}
