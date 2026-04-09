import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import {
    getEncabezados,
    getDetallesPorEncabezado,
    getClienteById,
    getProductos
} from "../data/storage";

export default function DetalleCompra({ route }: any) {
    const { idEncabezado } = route.params;

    const [encabezado, setEncabezado] = useState<any>(null);
    const [detalles, setDetalles] = useState<any[]>([]);
    const [cliente, setCliente] = useState<any>(null);
    const [productos, setProductos] = useState<any[]>([]);

    const formatCOP = (v: number) =>
        v.toLocaleString("es-CO", {
            style: "currency",
            currency: "COP",
            minimumFractionDigits: 0
        });

    useEffect(() => {
        const cargarDatos = async () => {
            try {

                const encabezados = await getEncabezados();
                const encontrado = encabezados.find(
                    (e: any) => e.id === idEncabezado
                );

                if (!encontrado) return;

                setEncabezado(encontrado);


                const det = await getDetallesPorEncabezado(idEncabezado);
                setDetalles(det);


                const cli = await getClienteById(encontrado.idCliente);
                setCliente(cli);


                const prods = await getProductos();
                setProductos(prods);

            } catch (error) {
                console.log("Error cargando datos:", error);
            }
        };

        cargarDatos();
    }, []);

    if (!encabezado) {
        return (
            <View style={styles.container}>
                <Text style={styles.error}>No se encontró la compra.</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
            <Text style={styles.titulo}>
                Detalle Compra #{encabezado.id}
            </Text>


            <View style={styles.seccion}>
                <Text style={styles.seccionTitulo}>📋 Encabezado</Text>

                <Fila label="ID Compra" valor={`#${encabezado.id}`} />
                <Fila label="Fecha" valor={encabezado.fecha} />
                <Fila label="ID Cliente" valor={`#${encabezado.idCliente}`} />
            </View>


            {cliente && (
                <View style={styles.seccion}>
                    <Text style={styles.seccionTitulo}>👤 Cliente</Text>
                    <Fila label="Nombre" valor={`${cliente.nombre} ${cliente.apellido}`} />
                    <Fila label="Correo" valor={cliente.correo} />
                    <Fila label="Registro" valor={cliente.fecha} />
                </View>
            )}


            <View style={styles.seccion}>
                <Text style={styles.seccionTitulo}>🛒 Productos comprados</Text>

                {/* Encabezado tabla */}
                <View style={[styles.tablaFila, styles.tablaHeader]}>
                    <Text style={[styles.tablaCol, styles.tablaHeaderTexto, { flex: 2 }]}>
                        Producto
                    </Text>
                    <Text style={[styles.tablaCol, styles.tablaHeaderTexto]}>
                        Cant.
                    </Text>
                    <Text style={[styles.tablaCol, styles.tablaHeaderTexto]}>
                        V. Unit.
                    </Text>
                    <Text style={[styles.tablaCol, styles.tablaHeaderTexto]}>
                        Total
                    </Text>
                </View>

                {detalles.map((d, idx) => {
                    const prod = productos.find(
                        (p: any) => p.id === d.idProducto
                    );

                    return (
                        <View
                            key={d.id}
                            style={[
                                styles.tablaFila,
                                idx % 2 === 0
                                    ? styles.tablaFilaPar
                                    : styles.tablaFilaImpar
                            ]}
                        >
                            <Text style={[styles.tablaCol, { flex: 2, fontWeight: "500" }]}>
                                {prod?.nombre ?? "—"}
                            </Text>
                            <Text style={styles.tablaCol}>{d.cantidad}</Text>
                            <Text style={styles.tablaCol}>
                                {prod ? formatCOP(prod.valorUnitario) : "—"}
                            </Text>
                            <Text style={[styles.tablaCol, { fontWeight: "600" }]}>
                                {formatCOP(d.valor)}
                            </Text>
                        </View>
                    );
                })}
            </View>


            <View style={styles.seccion}>
                <Text style={styles.seccionTitulo}>💰 Totales</Text>
                <Fila label="SubTotal" valor={formatCOP(encabezado.subTotal)} />
                <Fila
                    label="Descuento"
                    valor={`-${formatCOP(encabezado.descuentoTotal)}`}
                    valorColor="#e74c3c"
                />
                <View style={styles.separador} />
                <Fila
                    label="Total"
                    valor={formatCOP(encabezado.total)}
                    bold
                    valorColor="#1a17d3"
                />
            </View>
        </ScrollView>
    );
}


function Fila({ label, valor, bold = false, valorColor = "#2c3e50" }: any) {
    return (
        <View style={filaStyles.fila}>
            <Text style={filaStyles.label}>{label}</Text>
            <Text
                style={[
                    filaStyles.valor,
                    bold && { fontWeight: "700", fontSize: 16 },
                    { color: valorColor }
                ]}
            >
                {valor}
            </Text>
        </View>
    );
}

const filaStyles = StyleSheet.create({
    fila: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 6 },
    label: { fontSize: 13, color: "#7f8c8d" },
    valor: { fontSize: 14, color: "#2c3e50" }
});


const styles = StyleSheet.create({
    scroll: { flex: 1, backgroundColor: "#f0f2f5" },
    container: { padding: 16, paddingBottom: 40 },

    titulo: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#1a1a2e",
        textAlign: "center",
        marginBottom: 20
    },

    error: {
        fontSize: 16,
        color: "#e74c3c",
        textAlign: "center",
        marginTop: 40
    },

    seccion: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        elevation: 2
    },

    seccionTitulo: {
        fontSize: 15,
        fontWeight: "700",
        color: "#2c3e50",
        marginBottom: 10
    },

    tablaFila: { flexDirection: "row", paddingVertical: 8 },

    tablaHeader: {
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
        marginBottom: 4
    },

    tablaHeaderTexto: {
        fontWeight: "700",
        color: "#2c3e50",
        fontSize: 12
    },

    tablaFilaPar: {
        backgroundColor: "#f8f9fa",
        borderRadius: 4
    },

    tablaFilaImpar: {
        backgroundColor: "#fff"
    },

    tablaCol: {
        flex: 1,
        fontSize: 12,
        color: "#2c3e50",
        paddingHorizontal: 2
    },

    separador: {
        borderTopWidth: 1,
        borderTopColor: "#eee",
        marginVertical: 6
    }
});