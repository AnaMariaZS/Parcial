import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState, useCallback } from 'react'
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";

export default function ejemploLista({ navigation }: any) {
  const [clientes, setClientes] = useState<any[]>([]);
  const [confirmIndex, setConfirmIndex] = useState<number | null>(null);
  const [confirmTodos, setConfirmTodos] = useState(false);

  useFocusEffect(
    useCallback(() => {
      cargarClientes();
    }, [])
  );

  const cargarClientes = async () => {
    try {
      const datos = await AsyncStorage.getItem("clientes");
      setClientes(datos ? JSON.parse(datos) : []);
    } catch (error) {
      console.log("Error cargando clientes");
    }
  };

  const eliminarUno = async (index: number) => {
    const nuevos = clientes.filter((_, i) => i !== index);
    await AsyncStorage.setItem("clientes", JSON.stringify(nuevos));
    setClientes(nuevos);
    setConfirmIndex(null);
  };

  const eliminarTodos = async () => {
    await AsyncStorage.removeItem("clientes");
    setClientes([]);
    setConfirmTodos(false);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <View style={styles.header}>
        <Text style={styles.titulo}>Clientes</Text>
        <Text style={styles.subtitle}>{clientes.length} registros guardados</Text>
      </View>

    
      {confirmTodos && (
        <View style={styles.confirmBox}>
          <Text style={styles.confirmTexto}>¿Borrar todos los clientes?</Text>
          <View style={styles.confirmBotones}>
            <TouchableOpacity style={styles.confirmSi} onPress={eliminarTodos}>
              <Text style={styles.confirmSiTexto}>Sí, eliminar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.confirmNo} onPress={() => setConfirmTodos(false)}>
              <Text style={styles.confirmNoTexto}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {clientes.length === 0 ? (
        <View style={styles.vacio}>
          <Text style={styles.vacioIcono}>📋</Text>
          <Text style={styles.vacioTexto}>No hay clientes guardados aún.</Text>
          <TouchableOpacity
            style={styles.botonAgregar}
            onPress={() => navigation.navigate("Input")}
          >
            <Text style={styles.botonAgregarTexto}>+ Agregar cliente</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {clientes.map((cliente, index) => (
            <View key={index} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarTexto}>
                    {cliente.nombre.charAt(0).toUpperCase()}
                  </Text>
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardNombre}>{cliente.nombre} {cliente.apellido}</Text>
                  <Text style={styles.cardEmail}>{cliente.email}</Text>
                </View>
                <View style={styles.idBadge}>
                  <Text style={styles.idBadgeTexto}>#{cliente.id}</Text>
                </View>
              </View>
              <View style={styles.cardDivider} />
              <View style={styles.cardFooter}>
                <Text style={styles.cardFecha}>📅 Registrado: {cliente.fecha}</Text>

          
                {confirmIndex === index ? (
                  <View style={styles.confirmInline}>
                    <TouchableOpacity onPress={() => eliminarUno(index)} style={styles.confirmInlineSi}>
                      <Text style={styles.confirmInlineSiTexto}>Eliminar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setConfirmIndex(null)} style={styles.confirmInlineNo}>
                      <Text style={styles.confirmInlineNoTexto}>Cancelar</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <TouchableOpacity onPress={() => setConfirmIndex(index)} style={styles.botonEliminarUno}>
                    <Text style={styles.botonEliminarUnoTexto}>🗑 Eliminar</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))}

          <TouchableOpacity style={styles.botonEliminar} onPress={() => setConfirmTodos(true)}>
            <Text style={styles.botonEliminarTexto}>🗑 Eliminar todos</Text>
          </TouchableOpacity>
        </>
      )}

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
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1a1a2e",
  },
  subtitle: {
    fontSize: 14,
    color: "#888",
    marginTop: 2,
  },
  confirmBox: {
    backgroundColor: "#fff3f5",
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#f44e7d",
  },
  confirmTexto: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a1a2e",
    marginBottom: 10,
  },
  confirmBotones: {
    flexDirection: "row",
    gap: 10,
  },
  confirmSi: {
    backgroundColor: "#f44e7d",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  confirmSiTexto: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
  },
  confirmNo: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  confirmNoTexto: {
    color: "#555",
    fontWeight: "600",
    fontSize: 13,
  },
  vacio: {
    alignItems: "center",
    marginTop: 60,
  },
  vacioIcono: {
    fontSize: 48,
    marginBottom: 12,
  },
  vacioTexto: {
    fontSize: 15,
    color: "#888",
    marginBottom: 20,
  },
  botonAgregar: {
    backgroundColor: "#4e7df4",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  botonAgregarTexto: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#4e7df422",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarTexto: {
    fontSize: 18,
    fontWeight: "700",
    color: "#4e7df4",
  },
  cardInfo: {
    flex: 1,
  },
  cardNombre: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1a1a2e",
  },
  cardEmail: {
    fontSize: 12,
    color: "#888",
    marginTop: 2,
  },
  idBadge: {
    backgroundColor: "#f0f4ff",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  idBadgeTexto: {
    fontSize: 11,
    fontWeight: "700",
    color: "#4e7df4",
  },
  cardDivider: {
    height: 0.5,
    backgroundColor: "#e8e8e8",
    marginVertical: 10,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardFecha: {
    fontSize: 12,
    color: "#888",
  },
  botonEliminarUno: {
    backgroundColor: "#fff0f3",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderWidth: 0.5,
    borderColor: "#f44e7d",
  },
  botonEliminarUnoTexto: {
    color: "#f44e7d",
    fontSize: 11,
    fontWeight: "600",
  },
  confirmInline: {
    flexDirection: "row",
    gap: 6,
  },
  confirmInlineSi: {
    backgroundColor: "#f44e7d",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  confirmInlineSiTexto: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
  },
  confirmInlineNo: {
    borderWidth: 0.5,
    borderColor: "#ddd",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  confirmInlineNoTexto: {
    color: "#555",
    fontSize: 11,
    fontWeight: "600",
  },
  botonEliminar: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#f44e7d",
  },
  botonEliminarTexto: {
    color: "#f44e7d",
    fontSize: 15,
    fontWeight: "700",
  },
});