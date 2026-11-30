import type { SesionUsuario } from "@/lib/auth/tipos";
import { movimientosMock, productosMock, usuariosMock } from "../mocks";
import type {
  Movimiento,
  MovimientoListado,
  NuevoMovimiento,
  ProductoMovimiento,
  UsuarioInventario,
} from "../types";
import { cantidadConSigno, formatearUnidades, motivosPorTipo, stockTrasMovimiento } from "../utils";

function armarResponsable(idUsuario: number): MovimientoListado["responsable"] {
  const usuario = usuariosMock.find((u) => u.id === idUsuario);
  if (!usuario) return { id: idUsuario, nombre: "Usuario desconocido", nombreCorto: "—", rol: null };
  return {
    id: usuario.id,
    nombre: `${usuario.nombre} ${usuario.apellido}`,
    nombreCorto: `${usuario.nombre[0]}. ${usuario.apellido}`,
    rol: usuario.rol,
  };
}

function armarListado(movimiento: Movimiento, producto: ProductoMovimiento, stockResultante: number): MovimientoListado {
  return {
    ...movimiento,
    producto: {
      sku: producto.sku,
      nombre: producto.nombre,
      marca: producto.marca,
      descripcion: producto.descripcion,
    },
    responsable: armarResponsable(movimiento.idUsuario),
    stockResultante,
  };
}

function masRecienteAntes(a: Movimiento, b: Movimiento): number {
  return b.createdAt.localeCompare(a.createdAt) || b.id - a.id;
}

/**
 * El stock tras cada movimiento se reconstruye hacia atrás desde `stock_actual`
 * (en SQL: suma acumulada con una función de ventana por producto).
 */
export async function obtenerMovimientos(): Promise<MovimientoListado[]> {
  const activos = movimientosMock.filter((m) => m.deletedAt === null).sort(masRecienteAntes);
  const stockPorProducto = new Map(productosMock.map((p) => [p.id, p.stockActual]));
  const listado: MovimientoListado[] = [];

  for (const movimiento of activos) {
    const producto = productosMock.find((p) => p.id === movimiento.idProducto);
    if (!producto) continue;
    const stockDespues = stockPorProducto.get(producto.id) ?? 0;
    listado.push(armarListado(movimiento, producto, stockDespues));
    stockPorProducto.set(producto.id, stockDespues - cantidadConSigno(movimiento));
  }
  return listado;
}

export interface ResultadoMovimiento {
  movimiento: MovimientoListado;
  producto: ProductoMovimiento;
}

function obtenerUsuarioSesion({ uuid, nombre, apellido, rol }: SesionUsuario): UsuarioInventario {
  const existente = usuariosMock.find((u) => u.uuid === uuid);
  if (existente) return existente;

  const usuario = { id: Math.max(0, ...usuariosMock.map((u) => u.id)) + 1, uuid, nombre, apellido, rol };
  usuariosMock.push(usuario);
  return usuario;
}

export async function obtenerProductosMovimiento(): Promise<ProductoMovimiento[]> {
  return productosMock
    .filter((producto) => producto.deletedAt === null)
    .sort((a, b) => a.sku.localeCompare(b.sku, "es"));
}

export async function crearMovimiento(datos: NuevoMovimiento, sesion: SesionUsuario): Promise<ResultadoMovimiento> {
  const producto = productosMock.find((p) => p.id === datos.idProducto && p.deletedAt === null);
  if (!producto) throw new Error("El producto seleccionado ya no existe en el catálogo.");
  if (!Number.isInteger(datos.cantidad) || datos.cantidad <= 0) {
    throw new Error("La cantidad debe ser un número entero mayor que 0.");
  }
  if (!motivosPorTipo[datos.tipo].includes(datos.motivo)) {
    throw new Error("El motivo no corresponde al tipo de movimiento.");
  }
  const stockNuevo = stockTrasMovimiento(producto.stockActual, datos.tipo, datos.cantidad);
  if (stockNuevo < 0) {
    throw new Error(
      `El stock de ${producto.nombre} cambió: ahora hay ${formatearUnidades(producto.stockActual)} y la salida lo dejaría negativo.`,
    );
  }

  const usuario = obtenerUsuarioSesion(sesion);

  const movimiento: Movimiento = {
    ...datos,
    id: Math.max(0, ...movimientosMock.map((m) => m.id)) + 1,
    uuid: crypto.randomUUID(),
    idUsuario: usuario.id,
    createdAt: new Date().toISOString(),
    deletedAt: null,
  };
  movimientosMock.push(movimiento);
  producto.stockActual = stockNuevo;

  return { movimiento: armarListado(movimiento, producto, stockNuevo), producto: { ...producto } };
}
