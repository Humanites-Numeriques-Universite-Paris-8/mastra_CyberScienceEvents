# mastra_CyberScienceEvents

Workflow Mastra de gestion d'une conférence scientifique — **CyberScience Events**.

## Description

Ce projet implémente un workflow complet pour la gestion d'une conférence scientifique en utilisant le framework [Mastra](https://mastra.ai/). Le workflow modélise l'ensemble du cycle de vie d'une conférence en 6 phases, de la conception à l'archivage pérenne des actes.

## Flowchart du protocole

```mermaid
graph TD
    %% Phase de Conception
    subgraph Phase_1 [CONCEPTION & CADRAGE]
        A[Définition de la thématique] --> B[Constitution du Comité Scientifique et d'Organisation]
        B --> C[Établissement du budget et recherche de financements]
        C --> D[Choix des dates et du lieu / Plateforme hybride]
    end

    %% Phase de Lancement
    subgraph Phase_2 ["APPEL À COMMUNICATIONS"]
        D --> E["Rédaction de l'Appel à Communications - AAP"]
        E --> F["Diffusion via listes de diffusion et réseaux sociaux"]
        F --> G["Ouverture de la plateforme de dépôt"]
    end

    %% Phase d'Évaluation
    subgraph Phase_3 [SÉLECTION & EXPERTISE]
        G --> H{Réception des soumissions}
        H --> I[Assignation des évaluateurs - Double aveugle]
        I --> J{Évaluation scientifique}
        J -->|Accepté| K[Notification aux auteurs]
        J -->|Refusé| L[Notification de refus]
        J -->|À modifier| M[Navette avec les auteurs]
        M --> J
    end

    %% Phase de Programmation
    subgraph Phase_4 ["PROGRAMMATION & LOGISTIQUE"]
        K --> N[Réception des versions finales et inscriptions]
        N --> O[Élaboration du programme définitif - Sessions/Keynotes]
        O --> P[Logistique : Traiteur, technique, badges, hébergement]
    end

    %% Phase de Réalisation
    subgraph Phase_5 [L'ÉVÉNEMENT - LIVE]
        P --> Q[Accueil des participants]
        Q --> R[Sessions scientifiques et débats]
        R --> S[Captation audio/vidéo et réseaux sociaux en direct]
    end

    %% Phase de Valorisation
    subgraph Phase_6 [VALORISATION & MÉMOIRE]
        S --> T[Collecte des retours et remerciements]
        T --> U[Édition et publication des actes - HAL/Revues]
        U --> V[Archivage pérenne des traces numériques]
    end
```

## Structure du projet

```
.
├── src/
│   ├── index.ts                    # Point d'entrée — instance Mastra
│   └── workflows/
│       └── conference.ts           # Workflow principal + sous-workflow d'évaluation
├── package.json
├── tsconfig.json
└── README.md
```

## Phases et étapes du workflow

### Phase 1 — CONCEPTION & CADRAGE
| Étape | ID | Description |
|-------|----|-------------|
| A | `definir-thematique` | Définition de la thématique scientifique |
| B | `constituer-comite` | Constitution du Comité Scientifique et d'Organisation |
| C | `etablir-budget` | Établissement du budget et recherche de financements |
| D | `choisir-dates-lieu` | Choix des dates, du lieu et de la plateforme hybride |

### Phase 2 — APPEL À COMMUNICATIONS
| Étape | ID | Description |
|-------|----|-------------|
| E | `rediger-appel-communications` | Rédaction de l'Appel à Communications (AAP) |
| F | `diffuser-appel` | Diffusion via listes de diffusion et réseaux sociaux |
| G | `ouvrir-plateforme-soumission` | Ouverture de la plateforme de dépôt |

### Phase 3 — SÉLECTION & EXPERTISE
| Étape | ID | Description |
|-------|----|-------------|
| H | `recevoir-soumissions` | Réception des soumissions |
| I | `assigner-evaluateurs` | Assignation des évaluateurs (double aveugle) |
| J | `evaluer-soumissions` | Évaluation scientifique |
| K | `notifier-acceptation` | Notification d'acceptation aux auteurs |
| L | `notifier-refus` | Notification de refus |
| M | `navette-revision` | Navette avec les auteurs (révision → retour J) |

> La boucle J→M→J est modélisée via un sous-workflow `evaluation-loop` utilisant le mécanisme de `branch` de Mastra.

### Phase 4 — PROGRAMMATION & LOGISTIQUE
| Étape | ID | Description |
|-------|----|-------------|
| N | `recevoir-versions-finales` | Réception des versions finales et inscriptions |
| O | `elaborer-programme` | Élaboration du programme définitif (Sessions/Keynotes) |
| P | `gerer-logistique` | Logistique : traiteur, technique, badges, hébergement |

### Phase 5 — L'ÉVÉNEMENT – LIVE
| Étape | ID | Description |
|-------|----|-------------|
| Q | `accueillir-participants` | Accueil des participants |
| R | `animer-sessions-scientifiques` | Sessions scientifiques et débats |
| S | `capturer-diffuser-direct` | Captation audio/vidéo et réseaux sociaux en direct |

### Phase 6 — VALORISATION & MÉMOIRE
| Étape | ID | Description |
|-------|----|-------------|
| T | `collecter-retours` | Collecte des retours et remerciements |
| U | `publier-actes` | Édition et publication des actes (HAL/Revues) |
| V | `archiver-traces-numeriques` | Archivage pérenne des traces numériques |

## Prérequis

- Node.js ≥ 18
- npm ≥ 9

## Installation

```bash
npm install
```

## Utilisation

```bash
# Vérification TypeScript
npx tsc --noEmit

# Compilation
npm run build

# Exécution en développement
npm run dev
```

## Technologies

- [Mastra](https://mastra.ai/) — Framework TypeScript pour les workflows IA
- [Zod](https://zod.dev/) — Validation de schémas TypeScript
- TypeScript 6
