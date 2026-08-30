import type {DocumentSnapshot, Firestore} from "firebase-admin/firestore";

import type {CountStatisticsGroup, ManageableCountStatisticsResult, TrustedOperationContext} from "./contracts.js";
import {domainErrors} from "./errors.js";

interface UserDocument { readonly activo?: boolean; readonly roles?: unknown; }
interface CountDocument { readonly lineaId?: string; readonly autorUsuarioId?: string; readonly autorNombreVisible?: string; readonly hembras?: number; readonly machos?: number; readonly patrones?: number; readonly total?: number; }
interface JourneyLineDocument { readonly conteoVigenteId?: string; readonly estadoCentral?: string; }
interface AssignmentDocument { readonly loteId?: string; readonly estado?: string; }
interface LotDocument { readonly nombreVisible?: string; }
interface Values { readonly hembras: number; readonly machos: number; readonly patrones: number; readonly total: number; }

function assertAdmin(snapshot: DocumentSnapshot): void {
  if (!snapshot.exists) throw domainErrors.userNotFound();
  const user = snapshot.data() as UserDocument;
  if (user.activo !== true) throw domainErrors.userInactive();
  if (!Array.isArray(user.roles) || !user.roles.includes("ADMINISTRADOR")) throw domainErrors.permissionDenied();
}

function values(count: CountDocument): Values {
  const list = [count.hembras, count.machos, count.patrones, count.total];
  if (list.some((value) => !Number.isSafeInteger(value) || (value as number) < 0)) throw domainErrors.internal();
  const total = (count.hembras as number) + (count.machos as number) + (count.patrones as number);
  if (!Number.isSafeInteger(total) || total !== count.total) throw domainErrors.internal();
  return {hembras: count.hembras as number, machos: count.machos as number, patrones: count.patrones as number, total};
}

function add(groups: Map<string, CountStatisticsGroup>, key: string, name: string, current: Values): void {
  const previous = groups.get(key) ?? {clave: key, nombreVisible: name, cantidadConteos: 0, hembras: 0, machos: 0, patrones: 0, total: 0};
  groups.set(key, {clave: key, nombreVisible: name, cantidadConteos: previous.cantidadConteos + 1, hembras: previous.hembras + current.hembras, machos: previous.machos + current.machos, patrones: previous.patrones + current.patrones, total: previous.total + current.total});
}

function sorted(groups: Map<string, CountStatisticsGroup>): CountStatisticsGroup[] {
  return [...groups.values()].sort((left, right) => right.total - left.total || left.nombreVisible.localeCompare(right.nombreVisible, "es"));
}

export class ListManageableCountStatisticsService {
  constructor(private readonly firestore: Firestore) {}

  async execute(context: TrustedOperationContext): Promise<ManageableCountStatisticsResult> {
    const [actor, countsSnapshot, linesSnapshot, assignmentsSnapshot, lotsSnapshot] = await Promise.all([
      this.firestore.collection("usuarios").doc(context.actorId).get(),
      this.firestore.collection("conteos").get(),
      this.firestore.collection("jornadaLineas").get(),
      this.firestore.collection("asignacionesLineasLote").get(),
      this.firestore.collection("lotes").get()
    ]);
    assertAdmin(actor);
    const counts = new Map(countsSnapshot.docs.map((document) => [document.id, document.data() as CountDocument]));
    const assignments = new Map(assignmentsSnapshot.docs.filter((document) => (document.data() as AssignmentDocument).estado === "ACTIVA").map((document) => [document.id, (document.data() as AssignmentDocument).loteId as string]));
    const lots = new Map(lotsSnapshot.docs.map((document) => [document.id, (document.data() as LotDocument).nombreVisible ?? document.id]));
    const states = new Map<string, CountStatisticsGroup>(); const authors = new Map<string, CountStatisticsGroup>(); const lotGroups = new Map<string, CountStatisticsGroup>();
    let totals: Values = {hembras: 0, machos: 0, patrones: 0, total: 0}; let currentCount = 0;
    for (const lineSnapshot of linesSnapshot.docs) {
      const line = lineSnapshot.data() as JourneyLineDocument;
      if (typeof line.conteoVigenteId !== "string") continue;
      const count = counts.get(line.conteoVigenteId);
      if (!count || typeof count.lineaId !== "string" || typeof count.autorUsuarioId !== "string") throw domainErrors.internal();
      const current = values(count); currentCount += 1;
      totals = {hembras: totals.hembras + current.hembras, machos: totals.machos + current.machos, patrones: totals.patrones + current.patrones, total: totals.total + current.total};
      const state = line.estadoCentral ?? "SIN_ESTADO"; add(states, state, state.replaceAll("_", " "), current);
      add(authors, count.autorUsuarioId, count.autorNombreVisible ?? "Usuario", current);
      const lotId = assignments.get(count.lineaId) ?? "SIN_LOTE"; add(lotGroups, lotId, lots.get(lotId) ?? "Sin lote", current);
    }
    return {cantidadConteosVigentes: currentCount, cantidadConteosHistoricos: countsSnapshot.size, ...totals, porEstado: sorted(states), porAutor: sorted(authors), porLote: sorted(lotGroups)};
  }
}
