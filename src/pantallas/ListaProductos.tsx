import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, FlatList, Pressable, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";

interface ProductoGuardado {
    id: string;
    nombre: string;
    descripcion: string;
    valorUnitario: number;
    stock: number;
}

export default function ListaProductos({ navigation }: any) {
    const [productos, setProductos] = useState<ProductoGuardado[]>([]);
    const [confirmIndex, setConfirmIndex] = useState<number | null>(null);
    const [confirmTodos, setConfirmTodos] = useState(false);

    useFocusEffect(
        useCallback(() => {
            const cargar = async () => {
                try {
                    const datos = await AsyncStorage.getItem("productos");
                    const lista: ProductoGuardado[] = datos ? JSON.parse(datos) : [];
                    setProductos(lista);
                } catch {
                    setProductos([]);
                }
            };
            cargar();
        }, [])
    );

    const formatCOP = (v: number) =>
        v.toLocaleString("es-CO", { style: "currency", currency: "COP", minimumFractionDigits: 0 });

    const eliminarProducto = async (index: number) => {
        try {
            const nuevosProductos = productos.filter((_, i) => i !== index);
            await AsyncStorage.setItem("productos", JSON.stringify(nuevosProductos));
            setProductos(nuevosProductos);
            setConfirmIndex(null);
            Alert.alert("✅ Éxito", "Producto eliminado correctamente");
        } catch (error) {
            Alert.alert("❌ Error", "No se pudo eliminar el producto");
        }
    };

    const eliminarTodos = async () => {
        try {
            await AsyncStorage.removeItem("productos");
            setProductos([]);
            setConfirmTodos(false);
            Alert.alert("✅ Éxito", "Todos los productos fueron eliminados");
        } catch (error) {
            Alert.alert("❌ Error", "No se pudo eliminar los productos");
        }
    };

    const renderItem = ({ item, index }: { item: ProductoGuardado; index: number }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <Text style={styles.cardNombre}>{item.nombre}</Text>
                <Text style={styles.cardId}>ID: {item.id}</Text>
            </View>
            <Text style={styles.cardDescripcion}>{item.descripcion}</Text>
            <View style={styles.cardFooter}>
                <View style={styles.badgeVerde}>
                    <Text style={styles.badgeTexto}>💰 {formatCOP(item.valorUnitario)}</Text>
                </View>
                <View style={styles.badgeAzul}>
                    <Text style={styles.badgeTexto}>📦 Stock: {item.stock}</Text>
                </View>
            </View>

            {confirmIndex === index ? (
                <View style={styles.confirmContainer}>
                    <Text style={styles.confirmText}>¿Eliminar este producto?</Text>
                    <View style={styles.confirmButtons}>
                        <TouchableOpacity 
                            style={[styles.confirmButton, styles.confirmButtonSi]} 
                            onPress={() => eliminarProducto(index)}
                        >
                            <Text style={styles.confirmButtonTexto}>Sí</Text>
                        </TouchableOpacity>
                        <TouchableOpacity 
                            style={[styles.confirmButton, styles.confirmButtonNo]} 
                            onPress={() => setConfirmIndex(null)}
                        >
                            <Text style={styles.confirmButtonTexto}>No</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            ) : (
                <TouchableOpacity 
                    onPress={() => setConfirmIndex(index)} 
                    style={styles.botonEliminarUno}
                >
                    <Text style={styles.botonEliminarUnoTexto}>🗑 Eliminar</Text>
                </TouchableOpacity>
            )}
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Productos Registrados</Text>

            {productos.length === 0 ? (
                <View style={styles.vacio}>
                    <Text style={styles.vacioIcono}>📦</Text>
                    <Text style={styles.vacioTexto}>Aún no hay productos registrados.</Text>
                    <Pressable
                        style={styles.btnNuevo}
                        onPress={() => navigation.navigate("Producto")}
                    >
                        <Text style={styles.btnNuevoTexto}>+ Registrar producto</Text>
                    </Pressable>
                </View>
            ) : (
                <>
                    <Text style={styles.conteo}>{productos.length} producto(s) registrado(s)</Text>
                    <FlatList
                        data={productos}
                        keyExtractor={(item) => item.id}
                        renderItem={renderItem}
                        contentContainerStyle={{ paddingBottom: 100 }}
                    />
                    
                    {confirmTodos ? (
                        <View style={styles.confirmTodosContainer}>
                            <Text style={styles.confirmText}>¿Eliminar todos los productos?</Text>
                            <View style={styles.confirmButtons}>
                                <TouchableOpacity 
                                    style={[styles.confirmButton, styles.confirmButtonSi]} 
                                    onPress={eliminarTodos}
                                >
                                    <Text style={styles.confirmButtonTexto}>Sí</Text>
                                </TouchableOpacity>
                                <TouchableOpacity 
                                    style={[styles.confirmButton, styles.confirmButtonNo]} 
                                    onPress={() => setConfirmTodos(false)}
                                >
                                    <Text style={styles.confirmButtonTexto}>No</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ) : (
                        <TouchableOpacity style={styles.botonEliminar} onPress={() => setConfirmTodos(true)}>
                            <Text style={styles.botonEliminarTexto}>🗑 Eliminar todos</Text>
                        </TouchableOpacity>
                    )}

                    <Pressable
                        style={styles.fab}
                        onPress={() => navigation.navigate("Producto")}
                    >
                        <Text style={styles.fabTexto}>+ Nuevo</Text>
                    </Pressable>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f4f6fb", padding: 16 },
    titulo: {
        fontSize: 22, fontWeight: "bold", color: "#1a1a2e",
        textAlign: "center", marginBottom: 4,
    },
    conteo: {
        fontSize: 13, color: "#888", textAlign: "center", marginBottom: 16,
    },
    card: {
        backgroundColor: "#fff", borderRadius: 12, padding: 16,
        marginBottom: 12, elevation: 2,
        shadowColor: "#000", shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08, shadowRadius: 3,
    },
    cardHeader: {
        flexDirection: "row", justifyContent: "space-between",
        alignItems: "center", marginBottom: 6,
    },
    cardNombre: { fontSize: 16, fontWeight: "700", color: "#1a1a2e" },
    cardId: { fontSize: 12, color: "#aaa" },
    cardDescripcion: { fontSize: 13, color: "#666", marginBottom: 10, lineHeight: 18 },
    cardFooter: { flexDirection: "row", gap: 8, marginBottom: 12 },
    badgeVerde: {
        backgroundColor: "#f0fff4", borderRadius: 6, paddingVertical: 4,
        paddingHorizontal: 10, borderWidth: 1, borderColor: "#4ecf7d",
    },
    badgeAzul: {
        backgroundColor: "#f0f4ff", borderRadius: 6, paddingVertical: 4,
        paddingHorizontal: 10, borderWidth: 1, borderColor: "#4e7df4",
    },
    badgeTexto: { fontSize: 12, fontWeight: "600", color: "#1a1a2e" },
    
    botonEliminarUno: {
        backgroundColor: "#ff4444",
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 8,
    },
    botonEliminarUnoTexto: {
        color: "#fff",
        fontSize: 14,
        fontWeight: "600",
    },
    botonEliminar: {
        backgroundColor: "#ff4444",
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 10,
        alignItems: "center",
        marginBottom: 16,
    },
    botonEliminarTexto: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "700",
    },
    confirmContainer: {
        marginTop: 8,
        padding: 10,
        backgroundColor: "#f8f9fa",
        borderRadius: 8,
        alignItems: "center",
    },
    confirmTodosContainer: {
        padding: 16,
        backgroundColor: "#f8f9fa",
        borderRadius: 10,
        alignItems: "center",
        marginBottom: 16,
    },
    confirmText: {
        fontSize: 14,
        color: "#333",
        marginBottom: 10,
        fontWeight: "600",
    },
    confirmButtons: {
        flexDirection: "row",
        gap: 12,
    },
    confirmButton: {
        paddingVertical: 6,
        paddingHorizontal: 20,
        borderRadius: 6,
        minWidth: 60,
        alignItems: "center",
    },
    confirmButtonSi: {
        backgroundColor: "#27ae60",
    },
    confirmButtonNo: {
        backgroundColor: "#e74c3c",
    },
    confirmButtonTexto: {
        color: "#fff",
        fontWeight: "600",
        fontSize: 14,
    },
    vacio: { flex: 1, alignItems: "center", justifyContent: "center" },
    vacioIcono: { fontSize: 60, marginBottom: 12 },
    vacioTexto: { fontSize: 16, color: "#7f8c8d", marginBottom: 20 },
    btnNuevo: {
        backgroundColor: "rgb(32, 26, 213)", paddingVertical: 13,
        paddingHorizontal: 30, borderRadius: 10,
    },
    btnNuevoTexto: { color: "#fff", fontSize: 15, fontWeight: "600" },
    fab: {
        position: "absolute", bottom: 24, right: 24,
        backgroundColor: "rgb(32, 26, 213)", paddingVertical: 13,
        paddingHorizontal: 24, borderRadius: 30, elevation: 5,
    },
    fabTexto: { color: "#fff", fontSize: 15, fontWeight: "700" },
});