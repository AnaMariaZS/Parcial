import { Pressable, StyleSheet, Text, View, ScrollView, StatusBar } from "react-native";
import React, { useState } from "react";
import { Ionicons } from '@expo/vector-icons';

function CustomButton({ title, onPress, color = "#68ad34", icon = null }: any) {
    const [pressed, setPressed] = useState(false);

    return (
        <Pressable
            onPress={onPress}
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
            style={[
                styles.boton,
                { backgroundColor: color },
                pressed && styles.botonpresionado,
            ]}
        >
            {icon && <Ionicons name={icon} size={20} color="#fff" style={styles.icono} />}
            <Text style={styles.botontexto}>{title}</Text>
        </Pressable>
    );
}

export default function homeScreen({ navigation }: any) {
    return (
        <View style={styles.contenedor}>
            <StatusBar barStyle="dark-content" backgroundColor="#f5f7fa" />
            
            {/* Header con botón de retroceso si es necesario */}
            <View style={styles.header}>
                {navigation.canGoBack() && (
                    <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color="#2c3e50" />
                    </Pressable>
                )}
                <View style={styles.headerIconContainer}>
                    <Ionicons name="restaurant-outline" size={32} color="#68ad34" />
                </View>
                <Text style={styles.titulo}>Sistema de Gestión</Text>
                <Text style={styles.subtitulo}>Administra tu negocio de forma eficiente</Text>
            </View>

            <ScrollView 
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContainer}
            >
                <View style={styles.card}>
                    <Text style={styles.seccionTitulo}>Clientes</Text>
                    <CustomButton
                        title="Registrar Cliente"
                        color="#e4880f"
                        icon="person-add-outline"
                        onPress={() => navigation.navigate("Input")}
                    />
                    <CustomButton
                        title="Clientes Guardados"
                        color="#49b800"
                        icon="people-outline"
                        onPress={() => navigation.navigate("Lista")}
                    />
                </View>

                <View style={styles.card}>
                    <Text style={styles.seccionTitulo}>Productos</Text>
                    <CustomButton
                        title="Registrar Producto"
                        color="#1a17d3"
                        icon="cube-outline"
                        onPress={() => navigation.navigate("NuevaCompra")}
                    />
                    <CustomButton
                        title="Lista de Productos"
                        color="#7008E7"
                        icon="list-outline"
                        onPress={() => navigation.navigate("ListaProductos")}
                    />
                </View>

                <View style={styles.card}>
                    <Text style={styles.seccionTitulo}>Compras</Text>
                    <CustomButton
                        title="Encabezado de Compra"
                        color="#EC253F"
                        icon="receipt-outline"
                        onPress={() => navigation.navigate("ListaCompras")}
                    />
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        backgroundColor: "#f5f7fa",
    },
    header: {
        alignItems: "center",
        paddingTop: 20,
        paddingBottom: 20,
        backgroundColor: "#ffffff",
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
    },
    backButton: {
        position: "absolute",
        left: 20,
        top: 25,
        zIndex: 10,
        padding: 8,
        borderRadius: 8,
        backgroundColor: "#f0f2f5",
    },
    headerIconContainer: {
        backgroundColor: "#e8f5e9",
        padding: 12,
        borderRadius: 50,
        marginBottom: 12,
    },
    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#2c3e50",
        textAlign: "center",
    },
    subtitulo: {
        fontSize: 13,
        color: "#7f8c8d",
        textAlign: "center",
        marginTop: 4,
    },
    scrollContainer: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 30,
    },
    card: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },
    seccionTitulo: {
        fontSize: 18,
        fontWeight: "600",
        color: "#2c3e50",
        marginBottom: 15,
        borderLeftWidth: 4,
        borderLeftColor: "#68ad34",
        paddingLeft: 12,
    },
    boton: {
        flexDirection: "row",
        width: "100%",
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 12,
        marginBottom: 12,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.15,
        shadowRadius: 5,
        elevation: 3,
    },
    botonpresionado: {
        opacity: 0.85,
        transform: [{ scale: 0.98 }],
    },
    botontexto: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "600",
        letterSpacing: 0.5,
        textAlign: "center",
    },
    icono: {
        marginRight: 10,
    },
});