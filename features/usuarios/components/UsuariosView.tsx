"use client";

import { Archive, ArrowRight, Download, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { ActionBanner } from "@/components/ui/ActionBanner";
import { ActionButton } from "@/components/ui/ActionButton";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { DataTable, TableCard } from "@/components/ui/DataTable";
import { FilterTabs, type OpcionFiltro } from "@/components/ui/FilterTabs";
import { PageHeader } from "@/components/ui/PageHeader";
import { paginar, TablePagination } from "@/components/ui/TablePagination";
import { descargarCsv } from "@/lib/csv";
import { darDeBajaUsuario } from "../services/usuarios.actions";
import type { FiltrosUsuarios as Filtros, Rol, Usuario } from "../types";
import {
  buscarUuidRol,
  calcularKpisUsuarios,
  columnasCsvUsuarios,
  FILTROS_INICIALES,
  filtrarPorRol,
  filtrarUsuarios,
  obtenerNombreCompleto,
  ordenarUsuarios,
  ROL_ADMINISTRADOR,
  TAB_TODOS,
  TAMANO_PAGINA,
} from "../utils";
import { crearColumnasUsuarios } from "./columnasUsuarios";
import { EditarUsuarioDrawer } from "./EditarUsuarioDrawer";
import { FiltrosUsuarios } from "./FiltrosUsuarios";
import { KpisUsuarios } from "./KpisUsuarios";
import { NuevoUsuarioDrawer } from "./NuevoUsuarioDrawer";

interface UsuariosViewProps {
  usuariosIniciales: Usuario[];
  roles: Rol[];
  uuidSesion: string;
}

export function UsuariosView({ usuariosIniciales, roles, uuidSesion }: UsuariosViewProps) {
  const [usuarios, setUsuarios] = useState(usuariosIniciales);
  const [tab, setTab] = useState(TAB_TODOS);
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIALES);
  const [pagina, setPagina] = useState(1);
  const [altaAbierta, setAltaAbierta] = useState(false);
  const [enEdicion, setEnEdicion] = useState<Usuario | null>(null);
  const [edicionAbierta, setEdicionAbierta] = useState(false);
  const [porDarDeBaja, setPorDarDeBaja] = useState<Usuario | null>(null);

  const kpis = useMemo(() => calcularKpisUsuarios(usuarios), [usuarios]);
  const columnas = useMemo(
    () =>
      crearColumnasUsuarios(roles, {
        uuidSesion,
        onEditar: (usuario) => {
          setEnEdicion(usuario);
          setEdicionAbierta(true);
        },
        onDarDeBaja: setPorDarDeBaja,
      }),
    [roles, uuidSesion],
  );
  const filtrados = useMemo(() => filtrarUsuarios(usuarios, tab, filtros), [usuarios, tab, filtros]);
  const opcionesRol = roles.map(({ nombre }) => ({ valor: nombre, etiqueta: nombre }));
  const opcionesRolUuid = roles.map(({ uuid, nombre }) => ({ valor: uuid, etiqueta: nombre }));

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / TAMANO_PAGINA));
  const paginaVisible = Math.min(pagina, totalPaginas);

  const opcionesTab: OpcionFiltro<string>[] = [{ valor: TAB_TODOS, etiqueta: "Todos" }, ...opcionesRol].map(
    (opcion) => ({ ...opcion, conteo: filtrarPorRol(usuarios, opcion.valor).length }),
  );

  const cambiarTab = (valor: string) => {
    setTab(valor);
    setPagina(1);
  };

  const cambiarFiltros = (cambios: Partial<Filtros>) => {
    setFiltros((actuales) => ({ ...actuales, ...cambios }));
    setPagina(1);
  };

  const reiniciarFiltros = (tabDestino: string) => {
    setFiltros(FILTROS_INICIALES);
    cambiarTab(tabDestino);
  };

  const agregarUsuario = (usuario: Usuario) => {
    setUsuarios((actuales) => ordenarUsuarios([...actuales, usuario]));
  };

  const reemplazarUsuario = (usuario: Usuario) => {
    setUsuarios((actuales) =>
      ordenarUsuarios(actuales.map((actual) => (actual.uuid === usuario.uuid ? usuario : actual))),
    );
    setEnEdicion((actual) => (actual?.uuid === usuario.uuid ? usuario : actual));
  };

  const confirmarBaja = async () => {
    if (!porDarDeBaja) return;
    const { uuid } = porDarDeBaja;
    const resultado = await darDeBajaUsuario(uuid);
    if (!resultado.ok) throw new Error(resultado.mensaje);
    setUsuarios((actuales) => actuales.filter((usuario) => usuario.uuid !== uuid));
  };

  return (
    <>
      <PageHeader
        migas={[{ etiqueta: "Administración" }, { etiqueta: "Usuarios y Roles" }]}
        titulo="Usuarios y Roles"
        descripcion="Usuarios del sistema y sus roles."
        acciones={
          <>
            <ActionButton
              variante="secundario"
              icono={<Download />}
              onPress={() => descargarCsv("usuarios", columnasCsvUsuarios, filtrados)}
              isDisabled={filtrados.length === 0}
            >
              Exportar listado
            </ActionButton>
            <ActionButton icono={<Plus />} onPress={() => setAltaAbierta(true)}>
              Nuevo Usuario
            </ActionButton>
          </>
        }
      />

      <KpisUsuarios kpis={kpis} />

      <FilterTabs
        opciones={opcionesTab}
        valor={tab}
        onChange={cambiarTab}
        etiquetaAccesible="Filtrar usuarios por rol"
      />

      <FiltrosUsuarios
        filtros={filtros}
        opcionesRol={opcionesRol}
        onChange={cambiarFiltros}
        onLimpiar={() => reiniciarFiltros(TAB_TODOS)}
      />

      <TableCard
        pie={
          <TablePagination
            pagina={paginaVisible}
            tamanoPagina={TAMANO_PAGINA}
            totalRegistros={filtrados.length}
            onChange={setPagina}
            sustantivo="usuarios"
          />
        }
      >
        <DataTable
          columnas={columnas}
          filas={paginar(filtrados, paginaVisible, TAMANO_PAGINA)}
          obtenerClave={(usuario) => usuario.uuid}
          etiquetaAccesible="Usuarios del sistema"
          mensajeVacio="No hay usuarios que coincidan con los filtros."
        />
      </TableCard>

      <ActionBanner
        icono={<Archive />}
        titulo={`${kpis.administradores} ${kpis.administradores === 1 ? "cuenta con" : "cuentas con"} acceso de administrador`}
        descripcion="Revisa periódicamente quiénes tienen este rol."
        acciones={
          <ActionButton iconoFinal={<ArrowRight />} onPress={() => reiniciarFiltros(ROL_ADMINISTRADOR)}>
            Ver administradores
          </ActionButton>
        }
      />

      <NuevoUsuarioDrawer
        abierto={altaAbierta}
        opcionesRol={opcionesRolUuid}
        onCerrar={() => setAltaAbierta(false)}
        onCreado={agregarUsuario}
      />

      {enEdicion && (
        <EditarUsuarioDrawer
          key={enEdicion.uuid}
          abierto={edicionAbierta}
          usuario={enEdicion}
          rolUuidActual={buscarUuidRol(roles, enEdicion.rol)}
          esCuentaPropia={enEdicion.uuid === uuidSesion}
          opcionesRol={opcionesRolUuid}
          onCerrar={() => setEdicionAbierta(false)}
          onActualizado={reemplazarUsuario}
        />
      )}

      <ConfirmModal
        abierto={porDarDeBaja !== null}
        titulo="Dar de baja usuario"
        tono="peligro"
        textoConfirmar="Dar de baja"
        descripcion={
          porDarDeBaja && (
            <div className="flex flex-col gap-2">
              <p>
                <strong className="text-default-900">{obtenerNombreCompleto(porDarDeBaja)}</strong> (
                {porDarDeBaja.correo}) desaparecerá de la lista y ya no podrá iniciar sesión. No se puede deshacer
                desde el sistema.
              </p>
              <p>
                Si solo quieres bloquear su acceso por un tiempo, edítalo y cambia su estado a{" "}
                <strong className="text-default-900">Inactivo</strong>: seguirá en la lista y podrás reactivarlo.
              </p>
            </div>
          )
        }
        onConfirmar={confirmarBaja}
        onCerrar={() => setPorDarDeBaja(null)}
      />
    </>
  );
}
