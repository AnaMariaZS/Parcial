import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, FlatList, Pressable } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { getEncabezados, getClienteById, Encabezado } from "../data/storage";

export default function ListaCompras({ navigation }: any) {
    const [compras, setCompras] = useState<Encabezado[]>([]);

   
    useFocusEffect(
        useCallback(() => {
            setCompras([...getEncabezados()].reverse()); 
        }, [])
    );

    const formatCOP = (v: number) =>
        v.toLocaleString("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 });

    const renderItem = ({ item }: { item: Encabezado }) => {
        const cliente = getClienteById(item.idCliente);
        return (
            <Pressable
                style={styles.card}
                onPress={() => navigation.navigate("DetalleCompra", { idEncabezado: item.id })}
            >
                <View style={styles.cardHeader}>
                    <Text style={styles.cardId}>Compra #{item.id}</Text>
                    <Text style={styles.cardFecha}>{item.fecha}</Text>
                </View>

                <Text style={styles.cardCliente}>
                    👤 {cliente ? `${cliente.nombre} ${cliente.apellido}` : "Cliente desconocido"}
                </Text>

                <View style={styles.cardFooter}>
                    <View>
                        <Text style={styles.footerLabel}>SubTotal</Text>
                        <Text style={styles.footerValor}>{formatCOP(item.subTotal)}</Text>
                    </View>
                    {item.descuentoTotal > 0 && (
                        <View>
                            <Text style={styles.footerLabel}>Descuento</Text>
                            <Text style={[styles.footerValor, { color: "#e74c3c" }]}>
                                -{formatCOP(item.descuentoTotal)}
                            </Text>
                        </View>
                    )}
                    <View>
                        <Text style={styles.footerLabel}>Total</Text>
                        <Text style={[styles.footerValor, styles.totalDestacado]}>
                            {formatCOP(item.total)}
                        </Text>
                    </View>
                </View>

                <Text style={styles.verDetalle}>Ver detalle →</Text>
            </Pressable>
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Historial de Compras</Text>

            {compras.length === 0 ? (
                <View style={styles.vacio}>
                    <Text style={styles.vacioIcono}>🛒</Text>
                    <Text style={styles.vacioTexto}>Aún no hay compras registradas.</Text>
                    <Pressable
                        style={styles.btnNueva}
                        onPress={() => navigation.navigate("NuevaCompra")}
                    >
                        <Text style={styles.btnNuevaTexto}>+ Crear primera compra</Text>
                    </Pressable>
                </View>
            ) : (
                <>
                    <FlatList
                        data={compras}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={renderItem}
                        contentContainerStyle={{ paddingBottom: 100 }}
                    />
                    <Pressable
                        style={styles.fab}
                        onPress={() => navigation.navigate("NuevaCompra")}
                    >
                        <Text style={styles.fabTexto}>+ Nueva</Text>
                    </Pressable>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f0f2f5", padding: 16 },
    titulo: {
        fontSize: 22, fontWeight: "bold", color: "#1a1a2e",
        textAlign: "center", marginBottom: 16,
    },

    card: {
        backgroundColor: "#fff", borderRadius: 12, padding: 16,
        marginBottom: 12, elevation: 2,
        shadowColor: "#000", shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1, shadowRadius: 3,
    },
    cardHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
    cardId: { fontSize: 15, fontWeight: "700", color: "#1a17d3" },
    cardFecha: { fontSize: 13, color: "#7f8c8d" },
    cardCliente: { fontSize: 14, color: "#2c3e50", marginBottom: 10 },

    cardFooter: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
    footerLabel: { fontSize: 11, color: "#7f8c8d", marginBottom: 2 },
    footerValor: { fontSize: 14, fontWeight: "600", color: "#2c3e50" },
    totalDestacado: { color: "#1a17d3", fontSize: 15 },

    verDetalle: { fontSize: 12, color: "#1a17d3", textAlign: "right" },

    vacio: { flex: 1, alignItems: "center", justifyContent: "center" },
    vacioIcono: { fontSize: 60, marginBottom: 12 },
    vacioTexto: { fontSize: 16, color: "#7f8c8d", marginBottom: 20 },
    btnNueva: {
        backgroundColor: "#1a17d3", paddingVertical: 13, paddingHorizontal: 30,
        borderRadius: 10,
    },
    btnNuevaTexto: { color: "#fff", fontSize: 15, fontWeight: "600" },

    fab: {
        position: "absolute", bottom: 24, right: 24,
        backgroundColor: "#1a17d3", paddingVertical: 13, paddingHorizontal: 24,
        borderRadius: 30, elevation: 5,
    },
    fabTexto: { color: "#fff", fontSize: 15, fontWeight: "700" },
});