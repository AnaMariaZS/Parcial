
import { StyleSheet, Text, TextInput, View, ScrollView, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ejemploinput({ navigation }: any) {
    const [name, setName] = useState("");
    const [Email, setEmail] = useState("");
    const [number, setNumber] = useState("");
    const [apellido, setApellido] = useState("");
    const [fecha, setFecha] = useState("");
    const [errorFecha, setErrorFecha] = useState("");
    const [errorCampos, setErrorCampos] = useState("");
    const [guardado, setGuardado] = useState(false);

    const formatearFecha = (texto: string) => {
        const soloNumeros = texto.replace(/\D/g, "");
        let resultado = soloNumeros;
        if (soloNumeros.length > 2) {
            resultado = soloNumeros.slice(0, 2) + "/" + soloNumeros.slice(2);
        }
        if (soloNumeros.length > 4) {
            resultado = soloNumeros.slice(0, 2) + "/" + soloNumeros.slice(2, 4) + "/" + soloNumeros.slice(4, 8);
        }
        setFecha(resultado);
        if (resultado.length === 10) {
            const partes = resultado.split("/");
            const dia = parseInt(partes[0]);
            const mes = parseInt(partes[1]);
            const anio = parseInt(partes[2]);
            if (dia < 1 || dia > 31 || mes < 1 || mes > 12 || anio < 1900) {
                setErrorFecha("Fecha inválida. Usa el formato dd/mm/aaaa");
            } else {
                setErrorFecha("");
            }
        } else {
            setErrorFecha("");
        }
    };

    const guardarCliente = async () => {
        if (!number.trim() || !name.trim() || !apellido.trim() || !Email.trim() || !fecha.trim()) {
            setErrorCampos("Por favor completa todos los campos antes de guardar.");
            return;
        }
        if (errorFecha) {
            setErrorCampos("Corrige la fecha antes de guardar.");
            return;
        }
        setErrorCampos("");

        try {
            const datos = await AsyncStorage.getItem("clientes");
            const clientes = datos ? JSON.parse(datos) : [];

            const nuevoCliente = {
                id: number,
                nombre: name,
                apellido: apellido,
                email: Email,
                fecha: fecha,
            };
            clientes.push(nuevoCliente);

            await AsyncStorage.setItem("clientes", JSON.stringify(clientes));
            setGuardado(true);
        } catch (error) {
            setErrorCampos("No se pudo guardar el cliente. Intenta de nuevo.");
        }
    };

    const nuevoCliente = () => {
        setNumber("");
        setName("");
        setApellido("");
        setEmail("");
        setFecha("");
        setGuardado(false);
        setErrorCampos("");
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>

            <View style={styles.header}>
                <Text style={styles.tittle}>Cliente</Text>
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
                    placeholder="Ej: 12345"
                    placeholderTextColor="#bbb"
                    value={number}
                    onChangeText={(t) => { setNumber(t); setErrorCampos(""); }}
                    style={styles.input}
                    keyboardType="numeric"
                />

                <Text style={styles.label}>Nombre</Text>
                <TextInput
                    placeholder="Ej: Juan"
                    placeholderTextColor="#bbb"
                    value={name}
                    onChangeText={(t) => { setName(t); setErrorCampos(""); }}
                    style={styles.input}
                />

                <Text style={styles.label}>Apellido</Text>
                <TextInput
                    placeholder="Ej: Pérez"
                    placeholderTextColor="#bbb"
                    value={apellido}
                    onChangeText={(t) => { setApellido(t); setErrorCampos(""); }}
                    style={styles.input}
                />

                <Text style={styles.label}>Usuario o correo</Text>
                <TextInput
                    placeholder="juan@gmail.com"
                    placeholderTextColor="#bbb"
                    value={Email}
                    onChangeText={(t) => { setEmail(t); setErrorCampos(""); }}
                    style={styles.input}
                    autoCapitalize="none"
                    keyboardType="email-address"
                />

                <View style={styles.divider} />

                <Text style={styles.label}>Fecha de registro</Text>
                <View style={styles.fechaBox}>
                    <Text style={styles.fechaIcono}>📅</Text>
                    <TextInput
                        placeholder="dd/mm/aaaa"
                        placeholderTextColor="#bbb"
                        value={fecha}
                        onChangeText={formatearFecha}
                        style={styles.fechaInput}
                        keyboardType="numeric"
                        maxLength={10}
                    />
                </View>
                {errorFecha ? (
                    <Text style={styles.errorFecha}>⚠️ {errorFecha}</Text>
                ) : null}

            </View>

            {guardado ? (
                <View style={styles.exitoBox}>
                    <Text style={styles.exitoTexto}>✅ Cliente registrado correctamente.</Text>

                </View>
            ) : null}

            <TouchableOpacity style={styles.botonGuardar} onPress={guardarCliente}>
                <Text style={styles.botonGuardarTexto}>Guardar cliente</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.botonVer}
                onPress={() => navigation.navigate("Lista")}
            >
                <Text style={styles.botonVerTexto}>Ver clientes guardados</Text>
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
    header: {
        marginBottom: 20,
    },
    tittle: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#1a1a2e",
    },
    subtitle: {
        fontSize: 14,
        color: "#888",
        marginTop: 2,
    },

    errorBox: {
        backgroundColor: "#fff3f3",
        borderRadius: 10,
        padding: 14,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#f44e4e",
    },
    errorBoxTexto: {
        color: "#c0392b",
        fontSize: 13,
        fontWeight: "600",
    },
    exitoBox: {
        backgroundColor: "#f0fff4",
        borderRadius: 10,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#4ecf7d",
    },
    exitoTexto: {
        color: "#1a6b3a",
        fontSize: 14,
        fontWeight: "600",
        marginBottom: 12,
    },
    exitoBotones: {
        flexDirection: "row",
        gap: 10,
    },
    exitoBotonPrimario: {
        backgroundColor: "#4e7df4",
        borderRadius: 8,
        paddingVertical: 9,
        paddingHorizontal: 18,
    },
    exitoBotonPrimarioTexto: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 13,
    },
    exitoBotonSecundario: {
        borderWidth: 1,
        borderColor: "#4e7df4",
        borderRadius: 8,
        paddingVertical: 9,
        paddingHorizontal: 18,
    },
    exitoBotonSecundarioTexto: {
        color: "#4e7df4",
        fontWeight: "700",
        fontSize: 13,
    },
    card: {
        backgroundColor: "#ffffff",
        borderRadius: 14,
        padding: 20,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.07,
        shadowRadius: 4,
    },
    label: {
        fontSize: 12,
        fontWeight: "600",
        color: "#555",
        marginBottom: 6,
        marginLeft: 2,
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
    input: {
        borderWidth: 0.5,
        borderColor: "#ddd",
        borderRadius: 8,
        paddingVertical: 11,
        paddingHorizontal: 14,
        fontSize: 15,
        color: "#1a1a1a",
        backgroundColor: "#f9fafc",
        marginBottom: 16,
    },
    divider: {
        height: 0.5,
        backgroundColor: "#e8e8e8",
        marginVertical: 12,
    },
    fechaBox: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#f0f4ff",
        borderRadius: 8,
        borderWidth: 0.5,
        borderColor: "#c0d0f0",
        paddingVertical: 4,
        paddingHorizontal: 14,
        marginBottom: 4,
    },
    fechaIcono: {
        fontSize: 16,
        marginRight: 10,
    },
    fechaInput: {
        flex: 1,
        fontSize: 15,
        color: "#1a1a2e",
        fontWeight: "600",
        paddingVertical: 8,
    },
    errorFecha: {
        color: "#c0392b",
        fontSize: 12,
        marginTop: 4,
        marginLeft: 2,
        marginBottom: 8,
    },
    botonGuardar: {
        backgroundColor: "rgb(32, 26, 213)",
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: "center",
        marginTop: 20,
        elevation: 2,
    },
    botonGuardarTexto: {
        color: "#ffffff",
        fontSize: 15,
        fontWeight: "700",
    },
    botonVer: {
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: "center",
        marginTop: 10,
        borderWidth: 1,
        borderColor: "#4e7df4",
    },
    botonVerTexto: {
        color: "#4e7df4",
        fontSize: 15,
        fontWeight: "700",
    },
});