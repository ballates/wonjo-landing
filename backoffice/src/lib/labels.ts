import { sansAccents } from './accents';
export const LABELS_STATUT_KYC: Record<string, string> = {
  pending: 'En attente',
  approved: 'Approuvé',
  rejected: 'Rejeté',
  none: 'Non commencé',
};

export const LABELS_PAIEMENT: Record<string, string> = {
  libere: 'Libéré', escrow: 'En séquestre', en_attente: 'En attente', rembourse: 'Remboursé',
  autorise: 'Autorisé', autorisation_annulee: 'Autorisation annulée',
  sans_paiement: 'Sans paiement',
};

// Colis annule avant qu'un voyageur ne l'accepte : aucun paiement n'a
// jamais ete engage, statut_paiement reste a sa valeur de depart
// "en_attente" - ce qui donne a tort l'impression d'un paiement en cours de
// traitement. Cle d'affichage distincte pour ce seul cas, sans toucher a la
// valeur reelle en base (qui reste correcte : rien n'a jamais demarre).
export function clePaiementAffichee(statutPaiement: string, statutColis: string): string {
  return statutColis === 'annule' && statutPaiement === 'en_attente' ? 'sans_paiement' : statutPaiement;
}

export const LABELS_STATUT_COLIS: Record<string, string> = {
  en_attente: 'En attente', accepte: 'Accepté', en_transit: 'En transit',
  arrive: 'Arrivé à destination', remis_voyageur: 'Repris par le voyageur', livre: 'Livré',
  annule: 'Annulé', litige: 'En litige', restitution_en_cours: 'Restitution en cours',
};

export const LABELS_STATUT_SIGNALEMENT: Record<string, string> = {
  nouveau: 'Nouveau',
  en_cours: 'En cours',
  clos_sans_suite: 'Clos sans suite',
  clos_action_prise: 'Clos - action prise',
};

// Libelles lisibles des actions de admin_audit_log.
export const LABELS_ACTIONS: Record<string, string> = {
  bloquer_compte: 'a bloqué le compte',
  debloquer_compte: 'a débloqué le compte',
  supprimer_compte: 'a supprimé (anonymisé) le compte',
  valider_kyc: 'a approuvé la vérification d\'identité',
  rejeter_kyc: 'a rejeté la vérification d\'identité',
  traiter_signalement: 'a traité un signalement',
  traiter_signal_securite: 'a traité un signal de sécurité',
  changer_role_admin: 'a changé le rôle d\'un administrateur',
  desactiver_admin: 'a désactivé un administrateur',
  reactiver_admin: 'a réactivé un administrateur',
  inviter_admin: 'a invité un administrateur',
  creer_point_relais: 'a créé un point relais',
  modifier_point_relais: 'a modifié un point relais',
  definir_agent_point_relais: 'a défini un agent de point relais',
  retirer_agent_point_relais: 'a retiré un agent de point relais',
  envoyer_email: 'a envoyé un email',
  commission_defaut: 'a modifié le taux de commission par défaut',
  commission_activee: 'a activé les commissions personnalisées',
  commission_desactivee: 'a désactivé les commissions personnalisées',
  commission_regle_creee: 'a proposé une règle de commission',
  commission_defaut_demande: 'a demandé une baisse du taux de commission par défaut',
  commission_activation_demandee: 'a demandé l\'activation des commissions personnalisées',
  commission_approuvee: 'a approuvé un changement de commission',
  commission_rejetee: 'a rejeté un changement de commission',
  commission_regle_desactivee: 'a désactivé une règle de commission',
  litige_rembourser: 'a tranché un litige : remboursement de l\'expéditeur',
  litige_verser_voyageur: 'a tranché un litige : paiement du voyageur',
  bornes_poids: 'a modifié les bornes de poids des colis',
  tarif_zone: 'a modifié la commission fixe d\'une zone',
  minimums_actifs: 'a allumé ou éteint la commission fixe',
  frais_stripe: 'a réglé les frais Stripe utilisés pour la marge nette',
  rapprochement_paiement_accepte: 'a accepté un paiement Stripe sans dossier dans le rapprochement',
  remboursement_hors_application_traite: 'a clôturé l\'alerte d\'un remboursement fait dans Stripe, hors application',
  rapprochement_ecart_accepte: 'a accepté l\'écart d\'une ligne du détail Stripe',
  protection_valeur: 'a modifié les frais liés à la valeur déclarée',
  protection_renforcee: 'a réglé la protection renforcée des colis fragiles',
  annulation_frais: 'a réglé les frais retenus à l\'annulation par l\'expéditeur',
  definir_enveloppe_format: 'a modifié un format d\'enveloppe',
  reglage_demande: 'a demandé un changement de tarif (en attente d\'un second super admin)',
  reglage_rejete: 'a refusé un changement de tarif',
  // [300] moderation
  consulter_conversation: 'a consulté une conversation',
  consulter_coordonnees: 'a consulté les coordonnées',
  masquer_contenu: 'a masqué un contenu',
  demasquer_contenu: 'a réaffiché un contenu',
  // [430-436] points relais, paiements de la finance, alertes (audit du back-office)
  interrupteur_points_relais: 'a changé un interrupteur des points relais',
  payer_voyageur_siege: 'a enregistré le paiement d\'un voyageur',
  litige_ouvrir: 'a ouvert un litige',
  litige_verser_demande: 'a demandé de verser un litige au voyageur (attend un second administrateur)',
  litige_verser_refuse: 'a refusé de verser un litige au voyageur',
  consulter_photos: 'a consulté les photos d\'une transaction',
  kyc_validation_demande: 'a demandé de valider une identité à la main (attend un second administrateur)',
  kyc_validation_refusee: 'a refusé une validation d\'identité à la main',
  alerte_volume_consultations: 'a consulté beaucoup de données personnelles en peu de temps',
  // [291] zones enveloppe
  definir_actif_enveloppe: 'a ouvert ou fermé une zone enveloppe',
  reinitialiser_tentatives_kyc: 'a réinitialisé les tentatives de vérification d\'identité',
};

export function libelleAction(action: string): string {
  return LABELS_ACTIONS[action] ?? action.replace(/_/g, ' ');
}

const LABELS_ROLES_TXT: Record<string, string> = {
  super_admin: 'Admin',
  moderation: 'Sécurité',
  finance: 'Finance',
  commercial: 'Commercial',
  lecture: 'Lecture',
  reseau: 'Réseau',
  point_relais: 'Agent relais',
  // Anciens codes (avant la 438), encore presents dans le journal.
  lecture_seule: 'Lecture seule',
  data: 'Data',
  stagiaire: 'Stagiaire',
};

// Le motif brut depend de l'action (statut de signalement, role...) : on le
// rend lisible sans toucher au journal lui-meme.
export function libelleMotif(action: string, motif: string | null): string | null {
  if (!motif) return null;
  if (action === 'traiter_signalement') {
    const [statut, ...note] = motif.split(' - ');
    const lib = LABELS_STATUT_SIGNALEMENT[statut] ?? statut;
    return note.length ? `${lib} : ${note.join(' - ')}` : lib;
  }
  if (action === 'consulter_coordonnees') {
    return motif === 'telephone' ? 'Téléphone' : motif === 'adresse' ? 'Adresse' : motif;
  }
  if (action === 'changer_role_admin' || action === 'inviter_admin') {
    return `Rôle : ${LABELS_ROLES_TXT[motif] ?? motif}`;
  }
  return motif;
}

// Messages d'erreur du serveur (exceptions SQL, sans accents ni mise en forme) traduits pour
// l'administrateur. Un message inconnu est rendu tel quel : mieux vaut un texte brut qu'un faux.
const MESSAGES_SERVEUR: [RegExp, string][] = [
  [/kyc_status\s*:\s*seule la valeur pending/i, 'Le serveur a refusé de modifier le statut de vérification d\'identité de ce compte.'],
  [/Colonnes de verification d'identite en lecture seule/i, 'Le serveur a refusé de modifier les données de vérification d\'identité de ce compte.'],
  [/date_naissance\s*:\s*figee/i, 'La date de naissance est figée une fois la pièce d\'identité vérifiée.'],
  [/Acces reserve au role super_admin/i, 'Action réservée aux super administrateurs.'],
  [/Acces reserve/i, 'Vous n\'avez pas les droits nécessaires pour cette action.'],
  [/Un motif est obligatoire/i, 'Le motif est obligatoire.'],
  [/administrateur\s*:\s*utilisez admin_desactiver_admin/i, 'Ce compte est un administrateur : désactivez-le depuis la page Administrateurs, pas comme un membre.'],
];

export function messageServeur(brut: string): string {
  const nu = sansAccents(brut);
  for (const [motif, texte] of MESSAGES_SERVEUR) if (motif.test(nu)) return texte;
  return brut;
}

export const LABELS_NIVEAU: Record<string, string> = {
  debutant: 'Débutant',
  ambassadeur: 'Ambassadeur',
  legende: 'Légende',
};

export const LABELS_BADGES: Record<string, string> = {
  verified_phone: 'Téléphone vérifié',
  verified_id: 'Identité vérifiée',
  first_delivery: 'Première livraison',
  ambassadeur_expediteur: 'Ambassadeur',
  ambassadeur_voyageur: 'Ambassadeur',
  legende: 'Légende',
};

// Meme regle que l'app (src/utils/reputation.ts) et fn_niveau_reputation.
export function niveauReputation(livraisons?: number | null, colis?: number | null): 'debutant' | 'ambassadeur' | 'legende' {
  const total = (livraisons ?? 0) + (colis ?? 0);
  if (total >= 11) return 'legende';
  if (total >= 5) return 'ambassadeur';
  return 'debutant';
}

export function depuis(iso: string | null): string {
  if (!iso) return 'jamais';
  const j = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (j <= 0) return "aujourd'hui";
  if (j === 1) return 'hier';
  if (j < 30) return `il y a ${j} jours`;
  if (j < 365) return `il y a ${Math.floor(j / 30)} mois`;
  return `il y a ${Math.floor(j / 365)} an(s)`;
}

export function nomComplet(prenom?: string | null, nom?: string | null): string {
  return [prenom, nom].filter(Boolean).join(' ').trim();
}

export function dateHeure(iso: string): string {
  const d = new Date(iso);
  const heure = d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  return `${dateSeule(iso)}, ${heure}`;
}

// Date seule "AAAA-MM-JJ" lue comme date locale (new Date() la lit en minuit
// UTC : la veille a l'ouest de Greenwich). Les instants gardent la lecture native.
export function versDate(v: string): Date {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : new Date(v);
}

// Date du jour a Paris, en AAAA-MM-JJ : la reference des regles de commission
// cote serveur (migration 313), quel que soit le fuseau du navigateur.
export function aujourdhuiParis(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date());
}

export function dateSeule(iso: string): string {
  const d = versDate(iso);
  const jour = String(d.getDate()).padStart(2, '0');
  const mois = String(d.getMonth() + 1).padStart(2, '0');
  return `${jour}/${mois}/${d.getFullYear()}`;
}

// Deux seules valeurs possibles en base (type_envoi IN ('colis','document')) :
// meme libelle partout ou le type d'envoi est affiche (Colis, Finance, Transactions).
/** Compte technique d'un point relais (« Wonjo Dakar ») : son adresse n'a pas de boîte, elle ne sert qu'à remplir la case obligatoire. */
export const estComptePoint = (email: string | null | undefined) => !!email && /^point-relais\+[0-9a-f]{32}@wonjo\.app$/i.test(email);

export const LABELS_TYPE_ENVOI: Record<string, string> = {
  colis: 'Colis', document: 'Enveloppe', inconnu: 'Non renseigné',
};

export const LABELS_TYPE_DOCUMENT: Record<string, string> = {
  passeport: 'Passeport', acte_naissance: 'Acte de naissance', diplome: 'Diplôme',
  ordonnance: 'Ordonnance', autre: 'Autre',
};

export const LABELS_CONSTAT: Record<string, string> = {
  remise_expediteur: 'Remise par l\'expéditeur',
  remise_voyageur: 'Réception par le voyageur',
  livraison_voyageur: 'Livraison par le voyageur',
  restitution_expediteur: 'Restitution par l\'expéditeur',
  restitution_voyageur: 'Restitution par le voyageur',
};

// Premier mot d'un prenom (compose ou non) : utilise dans les colonnes de
// liste (Transactions, Avis) ou l'espace est compte - un prenom complet
// ("Marthe Djininga") y serait tronque de toute facon, autant couper au
// premier prenom plutot qu'au milieu du second.
export function premierMot(texte: string | null | undefined): string | null {
  const mot = (texte ?? '').trim().split(/\s+/)[0];
  return mot || null;
}

// Casse d'affichage dans les colonnes des tables du back-office (Comptes,
// KYC, Transactions, Avis) : uniforme quelle que soit la casse saisie par la
// personne dans l'app. Ne change rien en base, purement cosmetique.
export function casserPrenom(prenom: string | null | undefined): string {
  const p = (prenom ?? '').trim();
  if (!p) return '-';
  return p.split(/\s+/).map((mot) => mot.charAt(0).toUpperCase() + mot.slice(1).toLowerCase()).join(' ');
}

export function casserNom(nom: string | null | undefined): string {
  const n = (nom ?? '').trim();
  return n ? n.toUpperCase() : '-';
}

// Version de LABELS_CONSTAT/des jalons d'etape avec le prenom reel des deux
// parties a la place de "l'expediteur"/"le voyageur".
export function libellesEvenement(prenomExpediteur: string, prenomVoyageur: string): Record<string, string> {
  return {
    creee: 'Demande créée',
    acceptee: `Acceptée par ${prenomVoyageur}`,
    code_genere: 'Code de livraison généré',
    arrivee: 'Arrivée déclarée',
    livree: 'Livrée',
    contestee: 'Contestée (litige ouvert)',
    declaration_expediteur: `Déclaration de ${prenomExpediteur}`,
    acceptation_voyageur: `Acceptation de ${prenomVoyageur}`,
    // Nom d'avant la migration 484, gardé par le journal de confiance (immuable).
    acceptation_porteur: `Acceptation de ${prenomVoyageur}`,
    presomption_acceptation: 'Acceptation présumée (délai écoulé)',
    contestation: 'Litige ouvert',
    proposition_resolution: 'Proposition de résolution',
    acceptation_resolution: 'Résolution acceptée',
    refus_resolution: 'Résolution refusée',
    remise_expediteur: `Remise par ${prenomExpediteur}`,
    remise_voyageur: `Réception par ${prenomVoyageur}`,
    livraison_voyageur: `Livraison par ${prenomVoyageur}`,
    restitution_expediteur: `Restitution par ${prenomExpediteur}`,
    restitution_voyageur: `Restitution par ${prenomVoyageur}`,
  };
}

// Categorie d'un avis a partir de sa note (1-5), meme decoupage que
// l'intuition "negatif / intermediaire / positif" du widget Communaute.
export function categorieAvis(note: number): 'negatif' | 'intermediaire' | 'positif' {
  if (note <= 2) return 'negatif';
  if (note === 3) return 'intermediaire';
  return 'positif';
}

export const LABELS_CATEGORIE_AVIS: Record<string, string> = {
  negatif: 'Négatif', intermediaire: 'Intermédiaire', positif: 'Positif',
};
