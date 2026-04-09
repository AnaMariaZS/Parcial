export interface Cliente {
    id: number;
    nombre: string;
    apellido: string;
    correo: string;
    fecha: string; 
}

export interface Producto {
    id: number;
    nombre: string;
    descripcion: string;
    valorUnitario: number;
    stock: number;
}

export interface Encabezado {
    id: number;
    idCliente: number;
    fecha: string;
    subTotal: number;
    total: number;
    descuentoTotal: number;
}

export interface Detalle {
    id: number;
    idEncabezado: number;
    idProducto: number;
    cantidad: number;
    valor: number; 
}



export const clientes: Cliente[] = [
    { id: 1, nombre: "Ana", apellido: "Zapata", correo: "ana@email.com", fecha: "2026-09-04" },
    { id: 2, nombre: "Yes", apellido: "Zapata", correo: "yeslid@email.com", fecha: "2026-09-04" },
    { id: 3, nombre: "Carlos", apellido: "López", correo: "carlos@email.com", fecha: "2026-09-04" },
    { id: 4, nombre: "Ana", apellido: "Martínez", correo: "ana@email.com", fecha: "2026-09-04" },
];

export const productos: Producto[] = [
    { id: 1, nombre: "Camisa", descripcion: "Camisa manga larga talla M", valorUnitario: 45000, stock: 20 },
    { id: 2, nombre: "Pantalón", descripcion: "Pantalón de jean talla 32", valorUnitario: 85000, stock: 15 },
    { id: 3, nombre: "Zapatos", descripcion: "Zapatos de cuero negro N°42", valorUnitario: 120000, stock: 10 },
    { id: 4, nombre: "Chaqueta", descripcion: "Chaqueta impermeable talla L", valorUnitario: 150000, stock: 8 },
    { id: 5, nombre: "Medias", descripcion: "Pack x3 medias deportivas", valorUnitario: 12000, stock: 50 },
];




let encabezados: Encabezado[] = [];
let detalles: Detalle[] = [];

let nextEncabezadoId = 1;
let nextDetalleId = 1;



export function getClientes(): Cliente[] {
    return clientes;
}

export function getProductos(): Producto[] {
    return productos;
}

export function getEncabezados(): Encabezado[] {
    return encabezados;
}

export function getDetallesPorEncabezado(idEncabezado: number): Detalle[] {
    return detalles.filter((d) => d.idEncabezado === idEncabezado);
}

export function getClienteById(id: number): Cliente | undefined {
    return clientes.find((c) => c.id === id);
}

export function getProductoById(id: number): Producto | undefined {
    return productos.find((p) => p.id === id);
}



export interface ItemCompra {
    idProducto: number;
    cantidad: number;
}

export function guardarCompra(
    idCliente: number,
    items: ItemCompra[],
    descuentoPorcentaje: number = 0  // ej: 10 = 10%
): { ok: boolean; mensaje: string; encabezado?: Encabezado } {

    if (items.length === 0) {
        return { ok: false, mensaje: "Debes agregar al menos un producto." };
    }

 
    for (const item of items) {
        const prod = getProductoById(item.idProducto);
        if (!prod) return { ok: false, mensaje: `Producto id ${item.idProducto} no existe.` };
        if (item.cantidad <= 0) return { ok: false, mensaje: `La cantidad de "${prod.nombre}" debe ser mayor a 0.` };
        if (item.cantidad > prod.stock) {
            return { ok: false, mensaje: `Stock insuficiente para "${prod.nombre}". Disponible: ${prod.stock}.` };
        }
    }

  
    let subTotal = 0;
    for (const item of items) {
        const prod = getProductoById(item.idProducto)!;
        subTotal += prod.valorUnitario * item.cantidad;
    }

    const descuentoTotal = subTotal * (descuentoPorcentaje / 100);
    const total = subTotal - descuentoTotal;
    const fecha = new Date().toLocaleDateString("es-CO");

  
    const nuevoEncabezado: Encabezado = {
        id: nextEncabezadoId++,
        idCliente,
        fecha,
        subTotal,
        total,
        descuentoTotal,
    };
    encabezados.push(nuevoEncabezado);

  
    for (const item of items) {
        const prod = getProductoById(item.idProducto)!;
        const valor = prod.valorUnitario * item.cantidad;

        detalles.push({
            id: nextDetalleId++,
            idEncabezado: nuevoEncabezado.id,
            idProducto: item.idProducto,
            cantidad: item.cantidad,
            valor,
        });

        prod.stock -= item.cantidad;
    }

    return { ok: true, mensaje: "Compra guardada correctamente.", encabezado: nuevoEncabezado };
}