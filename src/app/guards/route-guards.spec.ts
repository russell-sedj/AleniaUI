import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, provideRouter } from '@angular/router';
import { routes } from '../app.routes';
import { InterimaireGuard } from './interimaire.guard';
import { EtablissementGuard } from './etablissement.guard';

type Session = 'aucune' | 'interimaire' | 'etablissement';

const INTERIMAIRE_PATHS = [
  'dashboard-interimaire', 'missions-venir', 'missions-passes', 'mission-detail/:id',
  'mission-detail-hilguegue', 'disponibilite', 'prestation', 'profil1', 'profil2', 'profil3',
];
const ETABLISSEMENT_PATHS = ['dashboard-etablissement', 'parametre-entreprise', 'planning-entreprise'];

// JWT non signé : le client ne lit que `exp`
const b64 = (o: object) => btoa(JSON.stringify(o)).replace(/=+$/, '');
const fakeToken = (expInSeconds: number) =>
  `${b64({ alg: 'none' })}.${b64({ exp: Math.floor(Date.now() / 1000) + expInSeconds })}.x`;

function login(type: 'interimaire' | 'etablissement', expInSeconds = 3600) {
  localStorage.setItem(`currentUser_${type}`, JSON.stringify({ id: '1', email: `${type}@test` }));
  localStorage.setItem(`authToken_${type}`, fakeToken(expInSeconds));
  localStorage.setItem(`userType_${type}`, type);
}

function guardOf(path: string) {
  return routes.find(r => r.path === path)?.canActivate?.[0];
}

describe('Guards des routes protégées', () => {
  let navigate: jasmine.Spy;

  function check(path: string, session: Session) {
    if (session !== 'aucune') login(session);
    const guard = TestBed.inject(guardOf(path) as any) as InterimaireGuard | EtablissementGuard;
    const allowed = guard.canActivate({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot);
    return { allowed, redirect: navigate.calls.mostRecent()?.args[0]?.[0] };
  }

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
  });

  afterEach(() => localStorage.clear());

  describe('configuration', () => {
    it('ne déclare aucun chemin en double', () => {
      const paths = routes.map(r => r.path);
      expect(paths.filter((p, i) => paths.indexOf(p) !== i)).toEqual([]);
    });

    it('protège exactement les pages intérimaire et établissement attendues', () => {
      const guarded = (g: unknown) => routes.filter(r => r.canActivate?.includes(g as any)).map(r => r.path).sort();
      expect(guarded(InterimaireGuard)).toEqual([...INTERIMAIRE_PATHS].sort());
      expect(guarded(EtablissementGuard)).toEqual([...ETABLISSEMENT_PATHS].sort());
    });
  });

  for (const path of INTERIMAIRE_PATHS) {
    describe(`/${path} (intérimaire)`, () => {
      it('refuse un visiteur non connecté et redirige vers /connexion', () => {
        expect(check(path, 'aucune')).toEqual({ allowed: false, redirect: '/connexion' });
      });
      it('autorise un intérimaire', () => {
        expect(check(path, 'interimaire')).toEqual({ allowed: true, redirect: undefined });
      });
      it('refuse un établissement et le renvoie vers son dashboard', () => {
        expect(check(path, 'etablissement')).toEqual({ allowed: false, redirect: '/dashboard-etablissement' });
      });
    });
  }

  for (const path of ETABLISSEMENT_PATHS) {
    describe(`/${path} (établissement)`, () => {
      it('refuse un visiteur non connecté et redirige vers /connexion-etablissement', () => {
        expect(check(path, 'aucune')).toEqual({ allowed: false, redirect: '/connexion-etablissement' });
      });
      it('autorise un établissement', () => {
        expect(check(path, 'etablissement')).toEqual({ allowed: true, redirect: undefined });
      });
      it('refuse un intérimaire et le renvoie vers son dashboard', () => {
        expect(check(path, 'interimaire')).toEqual({ allowed: false, redirect: '/dashboard-interimaire' });
      });
    });
  }

  it('refuse un token expiré', () => {
    login('interimaire', -60);
    const guard = TestBed.inject(InterimaireGuard);
    expect(guard.canActivate({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot)).toBeFalse();
    expect(navigate).toHaveBeenCalledWith(['/connexion']);
  });
});
