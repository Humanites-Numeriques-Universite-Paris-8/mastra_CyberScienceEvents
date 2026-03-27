import { createStep, createWorkflow } from "@mastra/core/workflows";
import { z } from "zod";

// ─────────────────────────────────────────────────────────────────────────────
// PHASE 1 – CONCEPTION & CADRAGE
// ─────────────────────────────────────────────────────────────────────────────

/** A – Définition de la thématique */
const definirThematique = createStep({
  id: "definir-thematique",
  description:
    "Définir la thématique scientifique, les objectifs et le périmètre de la conférence.",
  inputSchema: z.object({
    titre: z.string().describe("Titre provisoire de la conférence"),
    domaines: z
      .array(z.string())
      .describe("Domaines scientifiques concernés"),
    objectifs: z.string().describe("Objectifs scientifiques de la conférence"),
  }),
  outputSchema: z.object({
    thematique: z.object({
      titre: z.string(),
      domaines: z.array(z.string()),
      objectifs: z.string(),
    }),
  }),
  execute: async ({ inputData }) => {
    return {
      thematique: {
        titre: inputData.titre,
        domaines: inputData.domaines,
        objectifs: inputData.objectifs,
      },
    };
  },
});

/** B – Constitution du Comité Scientifique et d'Organisation */
const constituerComite = createStep({
  id: "constituer-comite",
  description:
    "Constituer le Comité Scientifique et le Comité d'Organisation avec leurs rôles respectifs.",
  inputSchema: z.object({
    thematique: z.object({
      titre: z.string(),
      domaines: z.array(z.string()),
      objectifs: z.string(),
    }),
  }),
  outputSchema: z.object({
    comiteScientifique: z
      .array(
        z.object({
          nom: z.string(),
          institution: z.string(),
          role: z.string(),
        })
      )
      .describe("Membres du Comité Scientifique"),
    comiteOrganisation: z
      .array(
        z.object({
          nom: z.string(),
          institution: z.string(),
          role: z.string(),
        })
      )
      .describe("Membres du Comité d'Organisation"),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 1-B] Constitution des comités pour : ${inputData.thematique.titre}`
    );
    return {
      comiteScientifique: [],
      comiteOrganisation: [],
    };
  },
});

/** C – Établissement du budget et recherche de financements */
const etablirBudget = createStep({
  id: "etablir-budget",
  description:
    "Établir le budget prévisionnel et identifier les sources de financement (subventions, partenaires, inscriptions).",
  inputSchema: z.object({
    comiteScientifique: z.array(
      z.object({ nom: z.string(), institution: z.string(), role: z.string() })
    ),
    comiteOrganisation: z.array(
      z.object({ nom: z.string(), institution: z.string(), role: z.string() })
    ),
  }),
  outputSchema: z.object({
    budget: z.object({
      totalPrevisionnel: z.number().describe("Budget total prévu en euros"),
      postes: z
        .array(
          z.object({
            nom: z.string(),
            montant: z.number(),
          })
        )
        .describe("Postes de dépense"),
      financements: z
        .array(
          z.object({
            source: z.string(),
            montant: z.number(),
            statut: z.enum(["confirmé", "en attente", "sollicité"]),
          })
        )
        .describe("Sources de financement"),
    }),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 1-C] Établissement du budget — comité : ${inputData.comiteOrganisation.length} membres`
    );
    return {
      budget: {
        totalPrevisionnel: 0,
        postes: [],
        financements: [],
      },
    };
  },
});

/** D – Choix des dates et du lieu / Plateforme hybride */
const choisirDatesEtLieu = createStep({
  id: "choisir-dates-lieu",
  description:
    "Choisir les dates de la conférence, le lieu physique et/ou la plateforme numérique pour le format hybride.",
  inputSchema: z.object({
    budget: z.object({
      totalPrevisionnel: z.number(),
      postes: z.array(z.object({ nom: z.string(), montant: z.number() })),
      financements: z.array(
        z.object({
          source: z.string(),
          montant: z.number(),
          statut: z.enum(["confirmé", "en attente", "sollicité"]),
        })
      ),
    }),
  }),
  outputSchema: z.object({
    evenement: z.object({
      dateDebut: z.string().describe("Date de début (ISO 8601)"),
      dateFin: z.string().describe("Date de fin (ISO 8601)"),
      lieu: z.string().describe("Lieu physique de la conférence"),
      plateformeNumerique: z
        .string()
        .optional()
        .describe("Plateforme numérique pour le format hybride"),
      formatHybride: z.boolean().describe("Format hybride présentiel + distanciel"),
    }),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 1-D] Choix des dates et du lieu — budget : ${inputData.budget.totalPrevisionnel} €`
    );
    return {
      evenement: {
        dateDebut: "",
        dateFin: "",
        lieu: "",
        plateformeNumerique: undefined,
        formatHybride: false,
      },
    };
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// PHASE 2 – APPEL À COMMUNICATIONS
// ─────────────────────────────────────────────────────────────────────────────

/** E – Rédaction de l'Appel à Communications (AAP) */
const redigerAppelCommunications = createStep({
  id: "rediger-appel-communications",
  description:
    "Rédiger l'Appel à Communications (AAP) : thématiques, formats acceptés, calendrier, modalités de soumission.",
  inputSchema: z.object({
    evenement: z.object({
      dateDebut: z.string(),
      dateFin: z.string(),
      lieu: z.string(),
      plateformeNumerique: z.string().optional(),
      formatHybride: z.boolean(),
    }),
  }),
  outputSchema: z.object({
    appelCommunications: z.object({
      texte: z.string().describe("Texte de l'appel à communications"),
      dateClotureSoumissions: z
        .string()
        .describe("Date limite de soumission (ISO 8601)"),
      formatsAcceptes: z
        .array(z.string())
        .describe("Formats de communication acceptés"),
      langues: z.array(z.string()).describe("Langues acceptées pour les soumissions"),
    }),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 2-E] Rédaction de l'AAP pour la conférence du ${inputData.evenement.dateDebut}`
    );
    return {
      appelCommunications: {
        texte: "",
        dateClotureSoumissions: "",
        formatsAcceptes: [],
        langues: ["fr", "en"],
      },
    };
  },
});

/** F – Diffusion via listes de diffusion et réseaux sociaux */
const diffuserAppel = createStep({
  id: "diffuser-appel",
  description:
    "Diffuser l'Appel à Communications via les listes de diffusion académiques et les réseaux sociaux.",
  inputSchema: z.object({
    appelCommunications: z.object({
      texte: z.string(),
      dateClotureSoumissions: z.string(),
      formatsAcceptes: z.array(z.string()),
      langues: z.array(z.string()),
    }),
  }),
  outputSchema: z.object({
    diffusion: z.object({
      listesDiffusion: z.array(z.string()).describe("Listes de diffusion utilisées"),
      reseauxSociaux: z.array(z.string()).describe("Réseaux sociaux utilisés"),
      datePublication: z.string().describe("Date de publication de l'AAP"),
    }),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 2-F] Diffusion de l'AAP (clôture : ${inputData.appelCommunications.dateClotureSoumissions})`
    );
    return {
      diffusion: {
        listesDiffusion: [],
        reseauxSociaux: [],
        datePublication: new Date().toISOString(),
      },
    };
  },
});

/** G – Ouverture de la plateforme de dépôt */
const ouvrirPlateformeSoumission = createStep({
  id: "ouvrir-plateforme-soumission",
  description:
    "Ouvrir la plateforme de dépôt des soumissions et communiquer les instructions aux auteurs potentiels.",
  inputSchema: z.object({
    diffusion: z.object({
      listesDiffusion: z.array(z.string()),
      reseauxSociaux: z.array(z.string()),
      datePublication: z.string(),
    }),
  }),
  outputSchema: z.object({
    plateforme: z.object({
      url: z.string().describe("URL de la plateforme de soumission"),
      ouvertureLe: z.string().describe("Date d'ouverture de la plateforme"),
      systemeDeSoumission: z
        .string()
        .describe("Système utilisé (ex: EasyChair, ConfTool, Sciencesconf)"),
    }),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 2-G] Ouverture de la plateforme de dépôt (publiée le : ${inputData.diffusion.datePublication})`
    );
    return {
      plateforme: {
        url: "",
        ouvertureLe: new Date().toISOString(),
        systemeDeSoumission: "Sciencesconf",
      },
    };
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// PHASE 3 – SÉLECTION & EXPERTISE
// ─────────────────────────────────────────────────────────────────────────────

/** H – Réception des soumissions */
const recevoirSoumissions = createStep({
  id: "recevoir-soumissions",
  description:
    "Réceptionner et enregistrer toutes les soumissions déposées sur la plateforme avant la date de clôture.",
  inputSchema: z.object({
    plateforme: z.object({
      url: z.string(),
      ouvertureLe: z.string(),
      systemeDeSoumission: z.string(),
    }),
  }),
  outputSchema: z.object({
    soumissions: z
      .array(
        z.object({
          id: z.string(),
          titre: z.string(),
          auteurs: z.array(z.string()),
          resume: z.string(),
          mots_cles: z.array(z.string()),
          statut: z.enum(["en attente", "accepté", "refusé", "révision demandée"]),
        })
      )
      .describe("Liste des soumissions reçues"),
    nombreTotal: z.number().describe("Nombre total de soumissions reçues"),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 3-H] Réception des soumissions sur : ${inputData.plateforme.url}`
    );
    return {
      soumissions: [],
      nombreTotal: 0,
    };
  },
});

/** I – Assignation des évaluateurs (Double aveugle) */
const assignerEvaluateurs = createStep({
  id: "assigner-evaluateurs",
  description:
    "Assigner au moins deux évaluateurs anonymes à chaque soumission selon le principe de la double évaluation en aveugle.",
  inputSchema: z.object({
    soumissions: z.array(
      z.object({
        id: z.string(),
        titre: z.string(),
        auteurs: z.array(z.string()),
        resume: z.string(),
        mots_cles: z.array(z.string()),
        statut: z.enum(["en attente", "accepté", "refusé", "révision demandée"]),
      })
    ),
    nombreTotal: z.number(),
  }),
  outputSchema: z.object({
    assignations: z
      .array(
        z.object({
          soumissionId: z.string(),
          evaluateurs: z
            .array(z.string())
            .describe("Identifiants anonymes des évaluateurs"),
        })
      )
      .describe("Assignations double aveugle"),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 3-I] Assignation des évaluateurs pour ${inputData.nombreTotal} soumissions (double aveugle)`
    );
    return {
      assignations: inputData.soumissions.map((s) => ({
        soumissionId: s.id,
        evaluateurs: [],
      })),
    };
  },
});

/** J – Évaluation scientifique */
const evaluerSoumissions = createStep({
  id: "evaluer-soumissions",
  description:
    "Procéder à l'évaluation scientifique de chaque soumission. Chaque soumission est classée : acceptée, refusée, ou à modifier.",
  inputSchema: z.object({
    assignations: z.array(
      z.object({
        soumissionId: z.string(),
        evaluateurs: z.array(z.string()),
      })
    ),
  }),
  outputSchema: z.object({
    resultatsEvaluation: z.array(
      z.object({
        soumissionId: z.string(),
        decision: z.enum(["accepté", "refusé", "révision demandée"]),
        commentaires: z.string(),
        note: z.number().min(0).max(10).describe("Note globale sur 10"),
      })
    ),
    statsEvaluation: z.object({
      acceptees: z.number(),
      refusees: z.number(),
      revisionsRequises: z.number(),
    }),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 3-J] Évaluation scientifique de ${inputData.assignations.length} soumissions`
    );
    return {
      resultatsEvaluation: [],
      statsEvaluation: {
        acceptees: 0,
        refusees: 0,
        revisionsRequises: 0,
      },
    };
  },
});

/** K – Notification d'acceptation aux auteurs */
const notifierAcceptation = createStep({
  id: "notifier-acceptation",
  description:
    "Envoyer les notifications d'acceptation aux auteurs des soumissions retenues avec les instructions pour la version finale.",
  inputSchema: z.object({
    resultatsEvaluation: z.array(
      z.object({
        soumissionId: z.string(),
        decision: z.enum(["accepté", "refusé", "révision demandée"]),
        commentaires: z.string(),
        note: z.number(),
      })
    ),
    statsEvaluation: z.object({
      acceptees: z.number(),
      refusees: z.number(),
      revisionsRequises: z.number(),
    }),
  }),
  outputSchema: z.object({
    notificationsEnvoyees: z.array(
      z.object({
        soumissionId: z.string(),
        typeNotification: z.literal("acceptation"),
        dateEnvoi: z.string(),
      })
    ),
    soumissionsAcceptees: z.array(z.string()).describe("IDs des soumissions acceptées"),
  }),
  execute: async ({ inputData }) => {
    const acceptees = inputData.resultatsEvaluation.filter(
      (r) => r.decision === "accepté"
    );
    console.log(
      `[Phase 3-K] Envoi des notifications d'acceptation pour ${acceptees.length} soumissions`
    );
    return {
      notificationsEnvoyees: acceptees.map((r) => ({
        soumissionId: r.soumissionId,
        typeNotification: "acceptation" as const,
        dateEnvoi: new Date().toISOString(),
      })),
      soumissionsAcceptees: acceptees.map((r) => r.soumissionId),
    };
  },
});

/** L – Notification de refus */
const notifierRefus = createStep({
  id: "notifier-refus",
  description:
    "Envoyer les notifications de refus aux auteurs des soumissions non retenues avec les commentaires des évaluateurs.",
  inputSchema: z.object({
    resultatsEvaluation: z.array(
      z.object({
        soumissionId: z.string(),
        decision: z.enum(["accepté", "refusé", "révision demandée"]),
        commentaires: z.string(),
        note: z.number(),
      })
    ),
    statsEvaluation: z.object({
      acceptees: z.number(),
      refusees: z.number(),
      revisionsRequises: z.number(),
    }),
  }),
  outputSchema: z.object({
    notificationsRefusEnvoyees: z.array(
      z.object({
        soumissionId: z.string(),
        typeNotification: z.literal("refus"),
        dateEnvoi: z.string(),
      })
    ),
  }),
  execute: async ({ inputData }) => {
    const refusees = inputData.resultatsEvaluation.filter(
      (r) => r.decision === "refusé"
    );
    console.log(
      `[Phase 3-L] Envoi des notifications de refus pour ${refusees.length} soumissions`
    );
    return {
      notificationsRefusEnvoyees: refusees.map((r) => ({
        soumissionId: r.soumissionId,
        typeNotification: "refus" as const,
        dateEnvoi: new Date().toISOString(),
      })),
    };
  },
});

/** M – Navette avec les auteurs (révision) */
const navetteRevision = createStep({
  id: "navette-revision",
  description:
    "Gérer la navette de révision avec les auteurs : envoi des demandes de modification, réception et vérification des versions révisées.",
  inputSchema: z.object({
    resultatsEvaluation: z.array(
      z.object({
        soumissionId: z.string(),
        decision: z.enum(["accepté", "refusé", "révision demandée"]),
        commentaires: z.string(),
        note: z.number(),
      })
    ),
    statsEvaluation: z.object({
      acceptees: z.number(),
      refusees: z.number(),
      revisionsRequises: z.number(),
    }),
  }),
  outputSchema: z.object({
    assignations: z
      .array(
        z.object({
          soumissionId: z.string(),
          evaluateurs: z.array(z.string()),
        })
      )
      .describe("Assignations des soumissions révisées pour ré-évaluation"),
  }),
  execute: async ({ inputData }) => {
    const aReviser = inputData.resultatsEvaluation.filter(
      (r) => r.decision === "révision demandée"
    );
    console.log(
      `[Phase 3-M] Navette de révision pour ${aReviser.length} soumissions — retour aux évaluateurs`
    );
    return {
      assignations: aReviser.map((r) => ({
        soumissionId: r.soumissionId,
        evaluateurs: [],
      })),
    };
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// PHASE 4 – PROGRAMMATION & LOGISTIQUE
// ─────────────────────────────────────────────────────────────────────────────

/** N – Réception des versions finales et inscriptions */
const recevoirVersionsFinales = createStep({
  id: "recevoir-versions-finales",
  description:
    "Réceptionner les versions finales des communications acceptées et gérer les inscriptions des participants.",
  inputSchema: z.object({
    notificationsEnvoyees: z.array(
      z.object({
        soumissionId: z.string(),
        typeNotification: z.literal("acceptation"),
        dateEnvoi: z.string(),
      })
    ),
    soumissionsAcceptees: z.array(z.string()),
  }),
  outputSchema: z.object({
    versionsFinales: z.array(
      z.object({
        soumissionId: z.string(),
        fichier: z.string().describe("Chemin ou URL du fichier final"),
        formatFinal: z.enum(["article", "poster", "démonstration", "atelier"]),
      })
    ),
    inscriptions: z.object({
      nombreInscrits: z.number(),
      presentiel: z.number(),
      distanciel: z.number(),
    }),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 4-N] Réception des versions finales pour ${inputData.soumissionsAcceptees.length} communications acceptées`
    );
    return {
      versionsFinales: [],
      inscriptions: {
        nombreInscrits: 0,
        presentiel: 0,
        distanciel: 0,
      },
    };
  },
});

/** O – Élaboration du programme définitif */
const elaborerProgramme = createStep({
  id: "elaborer-programme",
  description:
    "Élaborer le programme définitif de la conférence : sessions thématiques, conférenciers invités (keynotes), pauses et moments conviviaux.",
  inputSchema: z.object({
    versionsFinales: z.array(
      z.object({
        soumissionId: z.string(),
        fichier: z.string(),
        formatFinal: z.enum(["article", "poster", "démonstration", "atelier"]),
      })
    ),
    inscriptions: z.object({
      nombreInscrits: z.number(),
      presentiel: z.number(),
      distanciel: z.number(),
    }),
  }),
  outputSchema: z.object({
    programme: z.object({
      sessions: z.array(
        z.object({
          id: z.string(),
          titre: z.string(),
          dateHeure: z.string(),
          duree: z.number().describe("Durée en minutes"),
          type: z.enum(["session", "keynote", "atelier", "poster", "pause"]),
          communications: z
            .array(z.string())
            .describe("IDs des communications présentées"),
          salle: z.string().optional(),
        })
      ),
      keynotes: z.array(
        z.object({
          conferencier: z.string(),
          titre: z.string(),
          dateHeure: z.string(),
        })
      ),
    }),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 4-O] Élaboration du programme — ${inputData.versionsFinales.length} communications, ${inputData.inscriptions.nombreInscrits} inscrits`
    );
    return {
      programme: {
        sessions: [],
        keynotes: [],
      },
    };
  },
});

/** P – Logistique : Traiteur, technique, badges, hébergement */
const gererLogistique = createStep({
  id: "gerer-logistique",
  description:
    "Organiser la logistique complète : restauration (traiteur), infrastructure technique (audio/vidéo, connexion), badges, hébergement pour les participants.",
  inputSchema: z.object({
    programme: z.object({
      sessions: z.array(
        z.object({
          id: z.string(),
          titre: z.string(),
          dateHeure: z.string(),
          duree: z.number(),
          type: z.enum(["session", "keynote", "atelier", "poster", "pause"]),
          communications: z.array(z.string()),
          salle: z.string().optional(),
        })
      ),
      keynotes: z.array(
        z.object({
          conferencier: z.string(),
          titre: z.string(),
          dateHeure: z.string(),
        })
      ),
    }),
  }),
  outputSchema: z.object({
    logistique: z.object({
      traiteur: z.object({
        prestataire: z.string(),
        repas: z.array(z.string()),
      }),
      technique: z.object({
        equipements: z.array(z.string()),
        streamingSetup: z.boolean(),
      }),
      badges: z.object({
        nombreBadges: z.number(),
        categories: z.array(z.string()),
      }),
      hebergement: z.object({
        hotelPartenaire: z.string().optional(),
        nombreChambresReservees: z.number(),
      }),
    }),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 4-P] Organisation de la logistique — ${inputData.programme.sessions.length} sessions planifiées`
    );
    return {
      logistique: {
        traiteur: {
          prestataire: "",
          repas: [],
        },
        technique: {
          equipements: [],
          streamingSetup: false,
        },
        badges: {
          nombreBadges: 0,
          categories: ["Intervenant", "Participant", "Organisateur", "Presse"],
        },
        hebergement: {
          hotelPartenaire: undefined,
          nombreChambresReservees: 0,
        },
      },
    };
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// PHASE 5 – L'ÉVÉNEMENT – LIVE
// ─────────────────────────────────────────────────────────────────────────────

/** Q – Accueil des participants */
const accueillirParticipants = createStep({
  id: "accueillir-participants",
  description:
    "Accueillir les participants (présentiel et distanciel), distribuer les badges et les kits de bienvenue, ouvrir la conférence.",
  inputSchema: z.object({
    logistique: z.object({
      traiteur: z.object({ prestataire: z.string(), repas: z.array(z.string()) }),
      technique: z.object({
        equipements: z.array(z.string()),
        streamingSetup: z.boolean(),
      }),
      badges: z.object({
        nombreBadges: z.number(),
        categories: z.array(z.string()),
      }),
      hebergement: z.object({
        hotelPartenaire: z.string().optional(),
        nombreChambresReservees: z.number(),
      }),
    }),
  }),
  outputSchema: z.object({
    accueil: z.object({
      participantsEnregistres: z.number(),
      ouvertureOfficielle: z.string().describe("Heure d'ouverture officielle"),
    }),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 5-Q] Accueil des participants — badges : ${inputData.logistique.badges.nombreBadges}`
    );
    return {
      accueil: {
        participantsEnregistres: 0,
        ouvertureOfficielle: new Date().toISOString(),
      },
    };
  },
});

/** R – Sessions scientifiques et débats */
const animerSessionsScientifiques = createStep({
  id: "animer-sessions-scientifiques",
  description:
    "Animer les sessions scientifiques, les présentations et les débats dans le respect du programme établi.",
  inputSchema: z.object({
    accueil: z.object({
      participantsEnregistres: z.number(),
      ouvertureOfficielle: z.string(),
    }),
  }),
  outputSchema: z.object({
    sessions: z.object({
      nombreSessionsRealisees: z.number(),
      nombrePresentations: z.number(),
      incidentsTechniques: z.array(z.string()),
    }),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 5-R] Déroulement des sessions scientifiques — ${inputData.accueil.participantsEnregistres} participants enregistrés`
    );
    return {
      sessions: {
        nombreSessionsRealisees: 0,
        nombrePresentations: 0,
        incidentsTechniques: [],
      },
    };
  },
});

/** S – Captation audio/vidéo et réseaux sociaux en direct */
const capturerEtDiffuserEnDirect = createStep({
  id: "capturer-diffuser-direct",
  description:
    "Assurer la captation audio/vidéo des sessions, le streaming en direct et l'animation des réseaux sociaux en temps réel.",
  inputSchema: z.object({
    sessions: z.object({
      nombreSessionsRealisees: z.number(),
      nombrePresentations: z.number(),
      incidentsTechniques: z.array(z.string()),
    }),
  }),
  outputSchema: z.object({
    captation: z.object({
      nombreVideos: z.number(),
      plateformeStreaming: z.string(),
      postesReseauxSociaux: z.number(),
      archivesDisponibles: z.boolean(),
    }),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 5-S] Captation et diffusion — ${inputData.sessions.nombreSessionsRealisees} sessions captées`
    );
    return {
      captation: {
        nombreVideos: 0,
        plateformeStreaming: "",
        postesReseauxSociaux: 0,
        archivesDisponibles: false,
      },
    };
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// PHASE 6 – VALORISATION & MÉMOIRE
// ─────────────────────────────────────────────────────────────────────────────

/** T – Collecte des retours et remerciements */
const collecterRetours = createStep({
  id: "collecter-retours",
  description:
    "Collecter les retours des participants (questionnaire de satisfaction), envoyer les remerciements et clore la conférence.",
  inputSchema: z.object({
    captation: z.object({
      nombreVideos: z.number(),
      plateformeStreaming: z.string(),
      postesReseauxSociaux: z.number(),
      archivesDisponibles: z.boolean(),
    }),
  }),
  outputSchema: z.object({
    retours: z.object({
      nombreRepondants: z.number(),
      noteMoyenne: z.number().min(0).max(5),
      commentaires: z.array(z.string()),
      recommandations: z.array(z.string()),
    }),
    remerciementsEnvoyes: z.boolean(),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 6-T] Collecte des retours — ${inputData.captation.nombreVideos} vidéos archivées`
    );
    return {
      retours: {
        nombreRepondants: 0,
        noteMoyenne: 0,
        commentaires: [],
        recommandations: [],
      },
      remerciementsEnvoyes: false,
    };
  },
});

/** U – Édition et publication des actes (HAL / Revues) */
const publierActes = createStep({
  id: "publier-actes",
  description:
    "Éditer et publier les actes de la conférence sur les plateformes institutionnelles (HAL, revues scientifiques) et en accès ouvert.",
  inputSchema: z.object({
    retours: z.object({
      nombreRepondants: z.number(),
      noteMoyenne: z.number(),
      commentaires: z.array(z.string()),
      recommandations: z.array(z.string()),
    }),
    remerciementsEnvoyes: z.boolean(),
  }),
  outputSchema: z.object({
    publication: z.object({
      titreActes: z.string(),
      isbn: z.string().optional(),
      doi: z.string().optional(),
      plateformesPublication: z
        .array(z.string())
        .describe("Ex: HAL, Zenodo, revue partenaire"),
      datePublication: z.string(),
      nombreContributions: z.number(),
      licenceOuverte: z.boolean(),
    }),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 6-U] Édition des actes — remerciements envoyés : ${inputData.remerciementsEnvoyes}`
    );
    return {
      publication: {
        titreActes: "",
        isbn: undefined,
        doi: undefined,
        plateformesPublication: ["HAL"],
        datePublication: new Date().toISOString(),
        nombreContributions: 0,
        licenceOuverte: true,
      },
    };
  },
});

/** V – Archivage pérenne des traces numériques */
const archiverTracesNumeriques = createStep({
  id: "archiver-traces-numeriques",
  description:
    "Procéder à l'archivage pérenne de l'ensemble des traces numériques de la conférence : vidéos, présentations, actes, données de participation.",
  inputSchema: z.object({
    publication: z.object({
      titreActes: z.string(),
      isbn: z.string().optional(),
      doi: z.string().optional(),
      plateformesPublication: z.array(z.string()),
      datePublication: z.string(),
      nombreContributions: z.number(),
      licenceOuverte: z.boolean(),
    }),
  }),
  outputSchema: z.object({
    archivage: z.object({
      systemeArchivage: z
        .string()
        .describe("Système d'archivage utilisé (ex: Nakala, Zenodo, CINES)"),
      identifiantPerenne: z.string().optional().describe("PID (ex: ARK, Handle)"),
      typesDocumentsArchives: z.array(z.string()),
      dateArchivage: z.string(),
      conservationAnnees: z
        .number()
        .describe("Durée de conservation prévue en années"),
    }),
    conferenceCloturee: z.literal(true),
  }),
  execute: async ({ inputData }) => {
    console.log(
      `[Phase 6-V] Archivage pérenne des traces numériques — DOI : ${inputData.publication.doi ?? "à attribuer"}`
    );
    return {
      archivage: {
        systemeArchivage: "Nakala",
        identifiantPerenne: undefined,
        typesDocumentsArchives: [
          "Actes (PDF)",
          "Présentations (PDF/PPTX)",
          "Vidéos (MP4)",
          "Données de participation",
        ],
        dateArchivage: new Date().toISOString(),
        conservationAnnees: 10,
      },
      conferenceCloturee: true as const,
    };
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// SOUS-WORKFLOW : Boucle d'évaluation (Phase 3 – J → K/L/M → J)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Ce sous-workflow modélise la boucle d'évaluation scientifique :
 * J (évaluer) → branch K (accepté) / L (refusé) / M (révision) → M → J (boucle)
 *
 * Remarque : les soumissions "à réviser" repartent en évaluation via la branche M→J.
 * La boucle se termine lorsqu'il n'y a plus de soumissions "révision demandée".
 */
export const evaluationLoop = createWorkflow({
  id: "evaluation-loop",
  description:
    "Boucle d'évaluation scientifique en double aveugle (J→K/L/M→J) jusqu'à convergence.",
  inputSchema: z.object({
    assignations: z.array(
      z.object({
        soumissionId: z.string(),
        evaluateurs: z.array(z.string()),
      })
    ),
  }),
  outputSchema: z.object({
    notificationsEnvoyees: z.array(
      z.object({
        soumissionId: z.string(),
        typeNotification: z.literal("acceptation"),
        dateEnvoi: z.string(),
      })
    ),
    soumissionsAcceptees: z.array(z.string()),
  }),
})
  // J – Évaluer
  .then(evaluerSoumissions)
  // branch : K (accepté) | L (refusé) | M (révision → reboucle via J)
  .branch([
    [
      async ({ inputData }) =>
        inputData.statsEvaluation.revisionsRequises > 0,
      // M – Navette, puis on reboucle sur J via dowhile
      navetteRevision,
    ],
    [
      async ({ inputData }) =>
        inputData.statsEvaluation.refusees > 0,
      // L – Notifier refus (en parallèle des acceptations)
      notifierRefus,
    ],
    [
      async ({ inputData }) =>
        inputData.statsEvaluation.acceptees >= 0,
      // K – Notifier acceptation
      notifierAcceptation,
    ],
  ])
  .commit();

// ─────────────────────────────────────────────────────────────────────────────
// WORKFLOW PRINCIPAL – Gestion de la Conférence Scientifique
// ─────────────────────────────────────────────────────────────────────────────

export const conferenceworkflow = createWorkflow({
  id: "conference-scientifique",
  description:
    "Workflow complet de gestion d'une conférence scientifique : de la conception à l'archivage pérenne des actes.",
  inputSchema: z.object({
    titre: z.string().describe("Titre de la conférence"),
    domaines: z.array(z.string()).describe("Domaines scientifiques"),
    objectifs: z.string().describe("Objectifs scientifiques"),
  }),
  outputSchema: z.object({
    conferenceCloturee: z.literal(true),
    archivage: z.object({
      systemeArchivage: z.string(),
      identifiantPerenne: z.string().optional(),
      typesDocumentsArchives: z.array(z.string()),
      dateArchivage: z.string(),
      conservationAnnees: z.number(),
    }),
  }),
})
  // ── Phase 1 – Conception & Cadrage ──────────────────────────────────────
  .then(definirThematique)
  .then(constituerComite)
  .then(etablirBudget)
  .then(choisirDatesEtLieu)
  // ── Phase 2 – Appel à Communications ────────────────────────────────────
  .then(redigerAppelCommunications)
  .then(diffuserAppel)
  .then(ouvrirPlateformeSoumission)
  // ── Phase 3 – Sélection & Expertise ─────────────────────────────────────
  .then(recevoirSoumissions)
  .then(assignerEvaluateurs)
  .then(evaluationLoop)
  // ── Phase 4 – Programmation & Logistique ────────────────────────────────
  .then(recevoirVersionsFinales)
  .then(elaborerProgramme)
  .then(gererLogistique)
  // ── Phase 5 – L'Événement – Live ────────────────────────────────────────
  .then(accueillirParticipants)
  .then(animerSessionsScientifiques)
  .then(capturerEtDiffuserEnDirect)
  // ── Phase 6 – Valorisation & Mémoire ────────────────────────────────────
  .then(collecterRetours)
  .then(publierActes)
  .then(archiverTracesNumeriques)
  .commit();
