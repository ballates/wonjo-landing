// Remet les accents sur les textes écrits par la BASE, au moment de les afficher : messages d'erreur des fonctions
// (« Acces reserve au role finance »), messages automatiques d'une conversation, détail du journal. Les fonctions SQL sont
// écrites sans accents (plus de 500 messages dans 200 fonctions, et les tests de sécurité reconnaissent un refus à un
// morceau de son texte) : on corrige ici, à l'affichage, sans toucher au serveur.
//
// Ne s'applique JAMAIS à ce qu'un membre a écrit (message de conversation, avis, description) : c'est une preuve, elle
// s'affiche telle quelle.
//
// Seuls des mots sans ambiguïté sont corrigés. Un mot qui peut être un verbe (« le point rembourse », « il accepte ») ne
// l'est qu'après « déjà », « est », « sont »… (participe), et « a » ne devient « à » que dans des tournures sûres.

const MOTS: Record<string, string> = {
  acces: 'accès', apres: 'après', arrivee: 'arrivée', arrivees: 'arrivées', authentifie: 'authentifié',
  authentifies: 'authentifiés', autorisee: 'autorisée', bareme: 'barème', bloquee: 'bloquée', capacite: 'capacité',
  caracteres: 'caractères', cle: 'clé', cles: 'clés', cloturez: 'clôturez', cote: 'côté', creation: 'création',
  decidee: 'décidée', decision: 'décision', decisions: 'décisions', declaree: 'déclarée', defaut: 'défaut',
  definis: 'définis', deja: 'déjà', delai: 'délai', depart: 'départ', depassee: 'dépassée', depasser: 'dépasser',
  depot: 'dépôt', desactiver: 'désactiver', desactives: 'désactivés', detient: 'détient', different: 'différent',
  duree: 'durée', ecart: 'écart', echeance: 'échéance', ecoule: 'écoulé', ecrite: 'écrite', editez: 'éditez',
  egal: 'égal', eleve: 'élevé', enregistree: 'enregistrée', envoyees: 'envoyées', envoyes: 'envoyés',
  especes: 'espèces', etape: 'étape', etapes: 'étapes', etat: 'état', ete: 'été', eteinte: 'éteinte', etre: 'être',
  exigee: 'exigée', expediteur: 'expéditeur', expediteurs: 'expéditeurs', figee: 'figée', figes: 'figés',
  generations: 'générations', genere: 'généré', generer: 'générer', gele: 'gelé', gravite: 'gravité',
  identite: 'identité', ignoree: 'ignorée', inalterable: 'inaltérable', inchange: 'inchangé', inferieur: 'inférieur',
  initialise: 'initialisé', instantane: 'instantané', journee: 'journée', liberes: 'libérés', lies: 'liés',
  limitee: 'limitée', meme: 'même', modele: 'modèle', moderation: 'modération', modifiee: 'modifiée',
  numero: 'numéro', operateur: 'opérateur', operation: 'opération', operations: 'opérations',
  parametres: 'paramètres', passee: 'passée', personnalisees: 'personnalisées', piece: 'pièce', possedez: 'possédez',
  prenom: 'prénom', presomption: 'présomption', prevue: 'prévue', protegees: 'protégées',
  recent: 'récent', recentes: 'récentes', reception: 'réception', recu: 'reçu', recus: 'reçus', reessayer: 'réessayer',
  reessayez: 'réessayez', reference: 'référence', reglage: 'réglage', reglages: 'réglages', regle: 'règle',
  regles: 'règles', regularisez: 'régularisez', reponse: 'réponse', reputation: 'réputation',
  reseau: 'réseau', resolution: 'résolution', resoudre: 'résoudre', role: 'rôle', roles: 'rôles', securite: 'sécurité',
  selectionne: 'sélectionné', separation: 'séparation', simultanement: 'simultanément', superieur: 'supérieur',
  televersee: 'téléversée', telephone: 'téléphone', traitee: 'traitée', tranchee: 'tranchée', validee: 'validée',
  verification: 'vérification', verifie: 'vérifié', verifiee: 'vérifiée', verifiez: 'vérifiez', verrouille: 'verrouillé',
  acceptee: 'acceptée', annulee: 'annulée', refusee: 'refusée', remboursee: 'remboursée', payee: 'payée',
  desormais: 'désormais', complete: 'complète', contestee: 'contestée', contestees: 'contestées', taches: 'tâches', tres: 'très', modifiees: 'modifiées', debitee: 'débitée', creditee: 'créditée', echec: 'échec',
  echoue: 'échoué', echouee: 'échouée', periode: 'période', categorie: 'catégorie', telechargement: 'téléchargement', prevu: 'prévu', interesse: 'intéressé', premiere: 'première', derniere: 'dernière',
};

// Participes qui ressemblent à un verbe conjugué : corrigés seulement après ces mots.
const PARTICIPES: Record<string, string> = {
  accepte: 'accepté', annule: 'annulé', valide: 'validé', refuse: 'refusé', rembourse: 'remboursé', traite: 'traité',
  paye: 'payé', verse: 'versé', encaisse: 'encaissé', bloque: 'bloqué', confirme: 'confirmé', signale: 'signalé',
  ferme: 'fermé', libere: 'libéré', depose: 'déposé', regle: 'réglé', approuve: 'approuvé', rejete: 'rejeté',
  desactive: 'désactivé', cree: 'créé', modifie: 'modifié', supprime: 'supprimé', reserve: 'réservé',
  envoye: 'envoyé', debite: 'débité', utilise: 'utilisé', place: 'placé', declare: 'déclaré', regularise: 'régularisé', engage: 'engagé', choisi: 'choisi', credite: 'crédité', annonce: 'annoncé', enregistre: 'enregistré', termine: 'terminé', expire: 'expiré', clos: 'clos', passe: 'passé',
};
const AVANT_PARTICIPE = /^(déjà|deja|est|sont|été|ete|être|etre|non|bien|accès|acces|était|etait|reste|restent|retard|a|ont|avoir)$/i;

function casse(modele: string, mot: string): string {
  if (modele === modele.toUpperCase() && modele.length > 1) return mot.toUpperCase();
  return modele[0] === modele[0].toUpperCase() ? mot[0].toUpperCase() + mot.slice(1) : mot;
}

export function accentuer(texte: string | null | undefined): string {
  if (!texte) return texte ?? '';
  // Participes d'abord (« deja accepte », « est annulee », « Acces reserve »), le mot qui précède décide.
  const morceaux = texte.split(/(\s+)/);
  let precedent = '';
  for (let i = 0; i < morceaux.length; i += 1) {
    const m = morceaux[i];
    if (/^\s+$/.test(m) || m === '') continue;
    const nu = m.match(/^([A-Za-z]+)(.*)$/);
    if (nu && AVANT_PARTICIPE.test(precedent)) {
      const bas = nu[1].toLowerCase();
      const racine = Object.keys(PARTICIPES).find((p) => [p, `${p}e`, `${p}s`, `${p}es`].includes(bas));
      if (racine) morceaux[i] = casse(nu[1], PARTICIPES[racine] + bas.slice(racine.length)) + nu[2];
    }
    precedent = m.replace(/[^A-Za-zÀ-ÿ']/g, '');
  }
  let s = morceaux.join('');
  // Puis les mots sans ambiguïté.
  s = s.replace(/\b[A-Za-z]+\b/g, (m) => {
    const r = MOTS[m.toLowerCase()];
    return r ? casse(m, r) : m;
  });
  // « a » préposition dans des tournures sûres (jamais « il a un historique »).
  s = s.replace(/\b([Aa]) (la|l'|valider|traiter|payer|verser|venir|partir|jour|compléter|completer|régulariser|regulariser|clore|trancher|ce stade|chaque|tout moment|nouveau|prendre|faire|envoyer|rembourser|signaler)\b/g,
    (_m, a: string, suite: string) => `${a === 'A' ? 'À' : 'à'} ${suite}`);
  s = s.replace(/\b([Aa]) (\d{1,2}[:h]\d{2})/g, (_m, a: string, h: string) => `${a === 'A' ? 'À' : 'à'} ${h}`);
  s = s.replace(/\b(limité|limitée|limités|limitées|supérieur|supérieure|inférieur|inférieure|égal|égale|demandez|réservé|réservée|réservés|réservées) a\b/g, (_m, mot: string) => `${mot} à`);
  return s;
}

// Pour reconnaître un refus du serveur à un morceau de son texte (écrit sans accents dans le code), quel que soit l'état de ses
// accents : le texte arrive désormais accentué (lib/supabase.ts).
export function sansAccents(texte: string): string {
  return texte.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
