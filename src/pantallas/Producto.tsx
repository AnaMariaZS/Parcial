import { StyleSheet, Text, TextInput, View, ScrollView, TouchableOpacity, Alert } from "react-native";
import React, { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Producto({ navigation }: any) {
    const [id, setId] = useState("");
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [valorUnitario, setValorUnitario] = useState("");
    const [stock, setStock] = useState("");
    const [errorCampos, setErrorCampos] = useState("");
    const [guardado, setGuardado] = useState(false);

   
    const limpiarProductos = async () => {
        Alert.alert(
            "⚠️ Limpiar productos",
            "Esto borrará todos los productos guardados. ¿Continuar?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Sí, limpiar", style: "destructive",
                    onPress: async () => {
                        await AsyncStorage.removeItem("productos");
                        Alert.alert("✅ Listo", "Productos limpiados. Ahora registra productos nuevos.");
                    }
                }
            ]
        );
    };

    
  

    const guardarProducto = async () => {
        if (!id.trim() || !nombre.trim() || !descripcion.trim() || !valorUnitario.trim() || !stock.trim()) {
            setErrorCampos("Por favor completa todos los campos antes de guardar.");
            return;
        }
        if (isNaN(Number(valorUnitario)) || Number(valorUnitario) <= 0) {
            setErrorCampos("El valor unitario debe ser un número mayor a 0.");
            return;
        }
        if (isNaN(Number(stock)) || Number(stock) < 0) {
            setErrorCampos("El stock debe ser un número mayor o igual a 0.");
            return;
        }
        setErrorCampos("");

        try {
            const datos = await AsyncStorage.getItem("productos");
            const productos = datos ? JSON.parse(datos) : [];

            const nuevoProducto = {
                id: id.trim(),
                nombre: nombre.trim(),
                descripcion: descripcion.trim(),
                valorUnitario: Number(valorUnitario),  
                stock: Number(stock),          
            };
            productos.push(nuevoProducto);

            await AsyncStorage.setItem("productos", JSON.stringify(productos));
            setGuardado(true);
        } catch (error) {
            setErrorCampos("No se pudo guardar el producto. Intenta de nuevo.");
        }
    };

    const nuevoProducto = () => {
        setId("");
        setNombre("");
        setDescripcion("");
        setValorUnitario("");
        setStock("");
        setGuardado(false);
        setErrorCampos("");
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>

            <View style={styles.header}>
                <Text style={styles.titulo}>Producto</Text>
                <Text style={styles.subtitle}>Formulario de registro</Text>
            </View>

            {errorCampos ? (
                <View style={styles.errorBox}>
                    <Text style={styles.errorBoxTexto}>⚠️ {errorCampos}</Text>
                </View>
            ) : null}

            <View style={styles.card}>

                <Text style={styles.label}>ID</Text>
                <TextInput
                    placeholder="Ej: 001"
                    placeholderTextColor="#bbb"
                    value={id}
                    onChangeText={(t) => { setId(t); setErrorCampos(""); }}
                    style={styles.input}
                    keyboardType="numeric"
                />

                <Text style={styles.label}>Nombre</Text>
                <TextInput
                    placeholder="Ej: Camisa"
                    placeholderTextColor="#bbb"
                    value={nombre}
                    onChangeText={(t) => { setNombre(t); setErrorCampos(""); }}
                    style={styles.input}
                />

                <Text style={styles.label}>Descripción</Text>
                <TextInput
                    placeholder="Ej: Camisa manga larga talla M"
                    placeholderTextColor="#bbb"
                    value={descripcion}
                    onChangeText={(t) => { setDescripcion(t); setErrorCampos(""); }}
                    style={[styles.input, styles.inputMultiline]}
                    multiline
                    numberOfLines={3}
                />

                <View style={styles.divider} />

                <Text style={styles.label}>Valor Unitario ($)</Text>
                <TextInput
                    placeholder="Ej: $ 45.000"
                    placeholderTextColor="#bbb"
                    value={valorUnitario ? new Intl.NumberFormat('es-CO', {
                        style: 'currency',
                        currency: 'COP',
                        minimumFractionDigits: 0,
                    }).format(Number(valorUnitario.replace(/\D/g, ''))) : ''}
                    onChangeText={(t) => {
                        const soloNumeros = t.replace(/\D/g, ''); 
                        setValorUnitario(soloNumeros);
                        setErrorCampos("");
                    }}
                    style={styles.input}
                    keyboardType="numeric"
                />

                <Text style={styles.label}>Stock</Text>
                <TextInput
                    placeholder="Ej: 20"
                    placeholderTextColor="#bbb"
                    value={stock}
                    onChangeText={(t) => { setStock(t); setErrorCampos(""); }}
                    style={styles.input}
                    keyboardType="numeric"
                />

            </View>

            {guardado ? (
                <View style={styles.exitoBox}>
                    <Text style={styles.exitoTexto}>✅ Producto registrado correctamente.</Text>
                </View>
            ) : null}

            <TouchableOpacity style={styles.botonGuardar} onPress={guardarProducto}>
                <Text style={styles.botonGuardarTexto}>Guardar producto</Text>
            </TouchableOpacity>

            {guardado && (
                <TouchableOpacity style={styles.botonNuevo} onPress={nuevoProducto}>
                    <Text style={styles.botonNuevoTexto}>+ Registrar otro producto</Text>
                </TouchableOpacity>
            )}

            <TouchableOpacity
                style={styles.botonVer}
                onPress={() => navigation.navigate("ListaProductos")}
            >
                <Text style={styles.botonVerTexto}>Ver productos guardados</Text>
            </TouchableOpacity>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: "#f4f6fb",
        flexGrow: 1,
    },
    header: { marginBottom: 20 },
    titulo: { fontSize: 32, fontWeight: "bold", color: "#1a1a2e" },
    subtitle: { fontSize: 14, color: "#888", marginTop: 2 },

    errorBox: {
        backgroundColor: "#fff3f3", borderRadius: 10, padding: 14,
        marginBottom: 16, borderWidth: 1, borderColor: "#f44e4e",
    },
    errorBoxTexto: { color: "#c0392b", fontSize: 13, fontWeight: "600" },

    exitoBox: {
        backgroundColor: "#f0fff4", borderRadius: 10, padding: 16,
        marginBottom: 16, borderWidth: 1, borderColor: "#4ecf7d",
    },
    exitoTexto: { color: "#1a6b3a", fontSize: 14, fontWeight: "600" },

    card: {
        backgroundColor: "#ffffff", borderRadius: 14, padding: 20,
        elevation: 2, shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.07,
        shadowRadius: 4, marginBottom: 16,
    },
    label: {
        fontSize: 12, fontWeight: "600", color: "#555",
        marginBottom: 6, marginLeft: 2,
        textTransform: "uppercase", letterSpacing: 0.5,
    },
    input: {
        borderWidth: 0.5, borderColor: "#ddd", borderRadius: 8,
        paddingVertical: 11, paddingHorizontal: 14,
        fontSize: 15, color: "#1a1a1a",
        backgroundColor: "#f9fafc", marginBottom: 16,
    },
    inputMultiline: { height: 80, textAlignVertical: "top" },
    divider: { height: 0.5, backgroundColor: "#e8e8e8", marginVertical: 12 },

    botonGuardar: {
        backgroundColor: "rgb(32, 26, 213)", borderRadius: 10,
        paddingVertical: 14, alignItems: "center",
        marginBottom: 10, elevation: 2,
    },
    botonGuardarTexto: { color: "#ffffff", fontSize: 15, fontWeight: "700" },

    botonNuevo: {
        backgroundColor: "#27ae60", borderRadius: 10,
        paddingVertical: 14, alignItems: "center",
        marginBottom: 10, elevation: 2,
    },
    botonNuevoTexto: { color: "#ffffff", fontSize: 15, fontWeight: "700" },

    botonVer: {
        borderRadius: 10, paddingVertical: 14, alignItems: "center",
        marginTop: 4, borderWidth: 1, borderColor: "#4e7df4",
    },
    botonVerTexto: { color: "#4e7df4", fontSize: 15, fontWeight: "700" },

    // ── Botón temporal ──
    botonLimpiar: {
        borderRadius: 10, paddingVertical: 14, alignItems: "center",
        marginTop: 10, borderWidth: 1, borderColor: "#e74c3c",
    },
    botonLimpiarTexto: { color: "#e74c3c", fontSize: 14, fontWeight: "600" },
});