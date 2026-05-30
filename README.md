# ComparatifCabinet.fr — Site 1

Comparateur de logiciels de gestion pour professions libérales + événementiel (wedding planner, DJ, traiteur).

## 🚀 Déployer sur Vercel en 10 minutes

```bash
# 1. Installer les dépendances
npm install

# 2. Tester en local
npm run dev
# → http://localhost:3000

# 3. Pousser sur GitHub
git init && git add . && git commit -m "init"
git remote add origin https://github.com/TON_PSEUDO/comparatif-cabinet.git
git push -u origin main

# 4. Aller sur vercel.com → New Project → Import → Deploy
```

## 📂 Pages générées automatiquement

- / (homepage)
- /quiz
- /meilleur-logiciel-osteopathe
- /meilleur-logiciel-kinesitherapeute
- /meilleur-logiciel-tatoueur
- /meilleur-logiciel-coach-sportif
- /meilleur-logiciel-veterinaire
- /meilleur-logiciel-photographe
- /meilleur-logiciel-wedding-planner ← NOUVEAU
- /meilleur-logiciel-dj-evenementiel ← NOUVEAU
- /meilleur-logiciel-traiteur ← NOUVEAU
- /meilleur-logiciel-photographe-mariage ← NOUVEAU
- /api/sitemap.xml

## 💰 Contacter les éditeurs pour l'affiliation

Priorité absolue après déploiement :

1. **EventSuite** (eventsuite.fr) → Nouveau lancé juin 2026, affamé de partenaires
2. **Prestasyst** (prestasyst.com) → Demander programme partenaire 25%
3. **Milou** (milou.care) → Programme affiliation 30% récurrent
4. **Hexfit** (hexfit.com) → Programme partenaire 25%

Email type :
```
Objet : Partenariat affiliation — [NomLogiciel]

Bonjour,

Je gère ComparatifCabinet.fr, comparateur indépendant de logiciels
pour professionnels libéraux et prestataires événementiels.
Votre solution figure dans notre comparatif [métier].

Je souhaite mettre en place un programme d'affiliation.
Pouvez-vous me communiquer vos conditions de commission ?

Cordialement
```

## ✏️ Ajouter un nouveau métier

1. Dans `data/tools.js` → ajouter dans `METIERS` + `TOOLS` + `FAQS`
2. `git push` → Vercel redéploie automatiquement
