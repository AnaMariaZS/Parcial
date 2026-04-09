import { StyleSheet, Text, View, TextInput, Pressable } from "react-native";
import React, { useState } from "react";
import { useFocusEffect } from "@react-navigation/native";

function CustomButton({ title, onPress, color = "#b32121", outline = false }: any) {
    const [pressed, setPressed] = useState(false);
    return (
        <Pressable
            onPress={onPress}
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
            style={[
                styles.boton,
                outline
                    ? { backgroundColor: "transparent", borderWidth: 2, borderColor: color }
                    : { backgroundColor: color },
                pressed && styles.botonPresionado,
            ]}
        >
            <Text style={[styles.botonTexto, outline ? { color } : { color: "#ffffff" }]}>
                {title}
            </Text>
        </Pressable>
    );
}


const USUARIO_VALIDO = "ana@gmail.com";
const PASSWORD_VALIDA = "Admin123";


const esEmailValido = (email: string): boolean => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email.trim());
};


const esPasswordSegura = (pass: string): boolean => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return regex.test(pass);
};


export default function Login({ navigation }: any) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [errorEmail, setErrorEmail] = useState("");
    const [errorPassword, setErrorPassword] = useState("");
    const [errorGeneral, setErrorGeneral] = useState("");


    useFocusEffect(
        React.useCallback(() => {
            setEmail("");
            setPassword("");
            setErrorEmail("");
            setErrorPassword("");
            setErrorGeneral("");
        }, [])
    );


    const handleEmailChange = (text: string) => {
        setEmail(text);
        setErrorGeneral("");
        if (text.length > 0 && !esEmailValido(text)) {
            setErrorEmail("El correo debe tener el formato usuario@dominio.com");
        } else {
            setErrorEmail("");
        }
    };


    const handlePasswordChange = (text: string) => {
        setPassword(text);
        setErrorGeneral("");
        if (text.length > 0 && !esPasswordSegura(text)) {
            setErrorPassword("Mín. 8 caracteres, una mayúscula, una minúscula y un número");
        } else {
            setErrorPassword("");
        }
    };


    const handleLogin = () => {

        if (!email.trim() || !password.trim()) {
            setErrorGeneral("Por favor completa todos los campos para continuar.");
            return;
        }


        if (!esEmailValido(email)) {
            setErrorEmail("El correo debe tener el formato usuario@dominio.com");
            return;
        }


        if (!esPasswordSegura(password)) {
            setErrorPassword("Mín. 8 caracteres, una mayúscula, una minúscula y un número");
            return;
        }


        if (email.trim() !== USUARIO_VALIDO || password !== PASSWORD_VALIDA) {
            setErrorGeneral("Correo o contraseña incorrectos.");
            return;
        }


        setErrorEmail("");
        setErrorPassword("");
        setErrorGeneral("");
        navigation.navigate("Home");
    };

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.titulo}>Iniciar sesión</Text>
                <Text style={styles.subtitulo}>Ingrese sus credenciales</Text>

                <Text style={styles.label}>Usuario</Text>
                <TextInput
                    placeholder="usuario@correo.com"
                    placeholderTextColor="#aaa"
                    value={email}
                    onChangeText={handleEmailChange}
                    style={[styles.input, errorEmail ? styles.inputError : null]}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    autoCorrect={false}
                    spellCheck={false}
                />
                {errorEmail ? <Text style={styles.errorText}>⚠️ {errorEmail}</Text> : null}

                <Text style={styles.label}>Contraseña</Text>
                <TextInput
                    placeholder="*********"
                    placeholderTextColor="#aaa"
                    value={password}
                    onChangeText={handlePasswordChange}
                    style={[styles.input, errorPassword ? styles.inputError : null]}
                    secureTextEntry={true}
                    autoCapitalize="none"
                    autoCorrect={false}
                />
                {errorPassword ? <Text style={styles.errorText}>⚠️ {errorPassword}</Text> : null}


                {errorGeneral ? <Text style={styles.errorText}>⚠️ {errorGeneral}</Text> : null}

                <CustomButton
                    title="Iniciar sesión"
                    color="rgb(32, 26, 213)"
                    onPress={handleLogin}
                />
                <CustomButton
                    title="Registrarse"
                    color="#1a17d3"
                    outline={true}
                    onPress={() => console.log("registro")}
                />

                <Text style={styles.olvide}>¿Olvidaste tu contraseña?</Text>
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        backgroundColor: "transparent",
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
    card: {
        backgroundColor: "rgba(226, 223, 218, 0.76)",
        width: "100%",
        maxWidth: 380,
        borderRadius: 16,
        padding: 24,
    },
    titulo: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#1a1a1a",
        textAlign: "center",
        marginBottom: 4,
    },
    subtitulo: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#070606",
        textAlign: "center",
        marginBottom: 24,
    },
    label: {
        fontSize: 13,
        color: "#0c0b0b",
        marginBottom: 6,
        marginLeft: 2,
    },
    input: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        paddingVertical: 11,
        paddingHorizontal: 14,
        fontSize: 15,
        color: "#1a1a1a",
        backgroundColor: "#fafafa",
        marginBottom: 4,
    },
    // Borde rojo cuando el campo tiene un error
    inputError: {
        borderColor: "#c0392b",
        borderWidth: 1.5,
    },
    boton: {
        paddingVertical: 13,
        borderRadius: 8,
        alignItems: "center",
        marginBottom: 10,
        marginTop: 8,
    },
    botonPresionado: {
        opacity: 0.75,
        transform: [{ scale: 0.95 }],
    },
    botonTexto: {
        fontSize: 15,
        fontWeight: "600",
    },
    olvide: {
        textAlign: "center",
        fontSize: 13,
        color: "#aaa",
        marginTop: 8,
    },
    errorText: {
        color: "#c0392b",
        fontSize: 12,
        marginBottom: 10,
        marginLeft: 2,
    },
});