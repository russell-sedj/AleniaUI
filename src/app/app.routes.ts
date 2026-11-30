import { Routes } from '@angular/router';
import { CeQueLonProposeComponent } from './pages/ce-que-lon-propose/ce-que-lon-propose.component';
import { ConnexionComponent } from './pages/connexion/connexion.component';
import { ContratComponent } from './pages/contrat/contrat.component';
import { DisponibiliteComponent } from './pages/disponibilite/disponibilite.component';
import { FichePosteComponent } from './pages/fiche-poste/fiche-poste.component';
import { InscriptionComponent } from './pages/inscription/inscription.component';
import { MissionDetailHilguegueComponent } from './pages/mission-detail/mission-detail-hilguegue.component';
import { MissionsComponent } from './pages/missions/missions.component';
import { MissionsPassesComponent } from './pages/missions-passes/missions-passes.component';
import { MissionsVenirComponent } from './pages/missions-venir/missions-venir.component';
import { Offres1Component } from './pages/offres-etablissements/offres1.component';
import { Offres2Component } from './pages/offres-interimaires/offres2.component';
import { AccueilComponent } from './pages/accueil/accueil.component';
import { ParametreEntrepriseComponent } from './pages/parametre-entreprise/parametre-entreprise.component';
import { PlanningEntrepriseComponent } from './pages/planning-entreprise/planning-entreprise.component';
import { PrestationComponent } from './pages/prestation/prestation.component';
import { Profil1Component } from './pages/profil1/profil1.component';
import { Profil2Component } from './pages/profil2/profil2.component';
import { Profil3Component } from './pages/profil3/profil3.component';
import { QuestionsFrequentesComponent } from './pages/questions-frequentes/questions-frequentes.component';
import { QuiSommesNousComponent } from './pages/qui-sommes-nous/qui-sommes-nous.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { DeclarationAccessibiliteComponent } from './pages/declaration-accessibilite/declaration-accessibilite.component';
import { PlanDuSiteComponent } from './pages/plan-du-site/plan-du-site.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';

import { DashboardInterimaireComponent } from './pages/dashboard-interimaire/dashboard-interimaire.component';
import { DashboardEtablissementComponent } from './pages/dashboard-etablissement/dashboard-etablissement.component';
import { LoginEtablissementComponent } from './pages/auth/login-etablissement/login-etablissement.component';
import { InscriptionEtablissementComponent } from './pages/auth/inscription-etablissement/inscription-etablissement.component';

// Guards spécialisés pour chaque type d'utilisateur
import { InterimaireGuard } from './guards/interimaire.guard';
import { EtablissementGuard } from './guards/etablissement.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/accueil', pathMatch: 'full' },
  { path: 'accueil', component: AccueilComponent },
  { path: 'page-accueil', component: AccueilComponent },
  { path: 'ce-que-lon-propose', component: CeQueLonProposeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'connexion', component: ConnexionComponent },
  { path: 'connexion-etablissement', component: LoginEtablissementComponent },
  { path: 'inscription-etablissement', component: InscriptionEtablissementComponent },
  { path: 'contrat', component: ContratComponent },
  { path: 'fiche-poste', component: FichePosteComponent },
  { path: 'inscription', component: InscriptionComponent },
  { path: 'missions', component: MissionsComponent },
  { path: 'offres-etablissements', component: Offres1Component },
  { path: 'offres-interimaires', component: Offres2Component },
  { path: 'questions-frequentes', component: QuestionsFrequentesComponent },
  { path: 'qui-sommes-nous', component: QuiSommesNousComponent },
  { path: 'declaration-accessibilite', component: DeclarationAccessibiliteComponent },
  { path: 'plan-du-site', component: PlanDuSiteComponent },

  // Espace intérimaire
  { path: 'dashboard-interimaire', component: DashboardInterimaireComponent, canActivate: [InterimaireGuard] },
  { path: 'missions-venir', component: MissionsVenirComponent, canActivate: [InterimaireGuard] },
  { path: 'missions-passes', component: MissionsPassesComponent, canActivate: [InterimaireGuard] },
  { path: 'mission-detail/:id', component: MissionDetailHilguegueComponent, canActivate: [InterimaireGuard] },
  { path: 'mission-detail-hilguegue', component: MissionDetailHilguegueComponent, canActivate: [InterimaireGuard] },
  { path: 'disponibilite', component: DisponibiliteComponent, canActivate: [InterimaireGuard] },
  { path: 'prestation', component: PrestationComponent, canActivate: [InterimaireGuard] },
  { path: 'profil1', component: Profil1Component, canActivate: [InterimaireGuard] },
  { path: 'profil2', component: Profil2Component, canActivate: [InterimaireGuard] },
  { path: 'profil3', component: Profil3Component, canActivate: [InterimaireGuard] },

  // Espace établissement
  { path: 'dashboard-etablissement', component: DashboardEtablissementComponent, canActivate: [EtablissementGuard] },
  { path: 'parametre-entreprise', component: ParametreEntrepriseComponent, canActivate: [EtablissementGuard] },
  { path: 'planning-entreprise', component: PlanningEntrepriseComponent, canActivate: [EtablissementGuard] },

  { path: 'page-not-found', component: PageNotFoundComponent },
  { path: '**', component: PageNotFoundComponent },
];
