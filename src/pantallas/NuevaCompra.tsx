import React, { useState, useCallback } from "react";
import {
    View, Text, StyleSheet, ScrollView,
    Pressable, TextInput, Alert, Modal,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { guardarCompra } from "../data/storage";

interface ClienteGuardado {
    id: string;
    nombre: string;
    apellido: string;
    email: string;
    fecha: string;
}

interface ProductoGuardado {
    id: string;
    nombre: string;
    descripcion: string;
    valorUnitario: number;
    stock: number;
}

interface ItemCarrito {
    idProducto: string;
    nombre: string;
    valorUnitario: number;
    cantidad: number;
}


const formatCOP = (v: number): string => {
    const entero = Math.round(v);
    const str = entero.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return `$ ${str}`;
};


function Boton({ titulo, onPress, color = "#1a17d3", outline = false }: any) {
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
                pressed && { opacity: 0.75, transform: [{ scale: 0.97 }] },
            ]}
        >
            <Text style={[styles.botonTexto, outline && { color }]}>{titulo}</Text>
        </Pressable>
    );
}


export default function NuevaCompra({ navigation }: any) {

    const [clientes, setClientes] = useState<ClienteGuardado[]>([]);
    const [productos, setProductos] = useState<ProductoGuardado[]>([]);

    
    useFocusEffect(
        useCallback(() => {
          
            AsyncStorage.getItem("clientes").then((datos) => {
                const lista = datos ? JSON.parse(datos) : [];
                setClientes(lista);
            });
           
            AsyncStorage.getItem("productos").then((datos) => {
                const lista = datos ? JSON.parse(datos) : [];
                setProductos(lista);
            });
        }, [])
    );

    const [clienteSeleccionado, setClienteSeleccionado] = useState<string | null>(null);
    const [items, setItems] = useState<ItemCarrito[]>([]);
    const [descuento, setDescuento] = useState("0");

    const [modalCliente, setModalCliente] = useState(false);
    const [modalProducto, setModalProducto] = useState(false);

    const [prodSeleccionado, setProdSeleccionado] = useState<string | null>(null);
    const [cantidad, setCantidad] = useState("1");

    const [mensajeExito, setMensajeExito] = useState("");

   
    const nombreCliente = () => {
        if (!clienteSeleccionado) return "Seleccionar cliente";
        const c = clientes.find((x) => x.id === clienteSeleccionado);
        return c ? `${c.nombre} ${c.apellido}` : "—";
    };

    const subTotal = items.reduce((acc, i) => acc + i.valorUnitario * i.cantidad, 0);
    const descNum = parseFloat(descuento) || 0;
    const descuentoVal = subTotal * (descNum / 100);
    const total = subTotal - descuentoVal;

    
    const agregarProducto = () => {
        if (!prodSeleccionado) { Alert.alert("Aviso", "Selecciona un producto."); return; }
        const cant = parseInt(cantidad);
        if (!cant || cant <= 0) { Alert.alert("Aviso", "La cantidad debe ser mayor a 0."); return; }

        const prod = productos.find((p) => p.id === prodSeleccionado)!;
        if (cant > prod.stock) {
            Alert.alert("Sin stock", `Solo hay ${prod.stock} unidades de "${prod.nombre}".`);
            return;
        }

        const existe = items.find((i) => i.idProducto === prodSeleccionado);
        if (existe) {
            setItems(items.map((i) =>
                i.idProducto === prodSeleccionado ? { ...i, cantidad: cant } : i
            ));
        } else {
            setItems([...items, {
                idProducto: prod.id,
                nombre: prod.nombre,
                valorUnitario: prod.valorUnitario,
                cantidad: cant,
            }]);
        }
        setModalProducto(false);
        setProdSeleccionado(null);
        setCantidad("1");
    };

    const quitarProducto = (idProducto: string) => {
        setItems(items.filter((i) => i.idProducto !== idProducto));
    };

  
    const guardar = async () => {
        if (!clienteSeleccionado) { Alert.alert("Aviso", "Selecciona un cliente."); return; }
        if (items.length === 0) { Alert.alert("Aviso", "Agrega al menos un producto."); return; }

        const resultado = guardarCompra(
            Number(clienteSeleccionado),
            items.map((i) => ({ idProducto: Number(i.idProducto), cantidad: i.cantidad })),
            parseFloat(descuento) || 0
        );

        if (!resultado.ok) {
            Alert.alert("❌ Error", resultado.mensaje);
            return;
        }

        setMensajeExito("✅ ¡Compra registrada exitosamente!");
        
        // ✅ Recargar productos actualizados después de la compra
        const productosActualizados = await AsyncStorage.getItem("productos");
        const lista = productosActualizados ? JSON.parse(productosActualizados) : [];
        setProductos(lista);

        Alert.alert("✅ Éxito", resultado.mensaje, [
            { text: "Ver compras", onPress: () => navigation.navigate("ListaCompras") },
            {
                text: "Nueva compra", onPress: () => {
                    setClienteSeleccionado(null);
                    setItems([]);
                    setDescuento("0");
                    setMensajeExito("");
                }
            },
        ]);
    };

    return (
        <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
            <Text style={styles.titulo}>Nueva Compra</Text>

        
            <View style={styles.seccion}>
                <Text style={styles.seccionTitulo}>👤 Cliente</Text>
                <Pressable style={styles.selector} onPress={() => setModalCliente(true)}>
                    <Text style={clienteSeleccionado ? styles.selectorTexto : styles.selectorPlaceholder}>
                        {nombreCliente()}
                    </Text>
                    <Text style={styles.chevron}>▼</Text>
                </Pressable>
            </View>

        
            <View style={styles.seccion}>
                <Text style={styles.seccionTitulo}>🛒 Productos</Text>

                {items.length === 0 && (
                    <Text style={styles.vacio}>Aún no has agregado productos.</Text>
                )}

                {items.map((item) => (
                    <View key={item.idProducto} style={styles.itemCard}>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.itemNombre}>{item.nombre}</Text>
                            <Text style={styles.itemDetalle}>
                                {item.cantidad} × {formatCOP(item.valorUnitario)} = {formatCOP(item.valorUnitario * item.cantidad)}
                            </Text>
                        </View>
                        <Pressable onPress={() => quitarProducto(item.idProducto)} style={styles.btnEliminar}>
                            <Text style={styles.btnEliminarTexto}>✕</Text>
                        </Pressable>
                    </View>
                ))}

                <Boton titulo="+ Agregar producto" onPress={() => setModalProducto(true)} color="#27ae60" />
            </View>

        
            <View style={styles.seccion}>
                <Text style={styles.seccionTitulo}>🏷️ Descuento (%)</Text>
                <TextInput
                    style={styles.input}
                    value={descuento}
                    onChangeText={setDescuento}
                    keyboardType="numeric"
                    placeholder="0"
                    placeholderTextColor="#aaa"
                />
            </View>

         
            <View style={styles.resumen}>
                <Text style={styles.resumenTitulo}>Resumen</Text>
                <View style={styles.resumenFila}>
                    <Text style={styles.resumenLabel}>SubTotal:</Text>
                    <Text style={styles.resumenValor}>{formatCOP(subTotal)}</Text>
                </View>
                <View style={styles.resumenFila}>
                    <Text style={styles.resumenLabel}>Descuento ({descNum}%):</Text>
                    <Text style={[styles.resumenValor, { color: "#e74c3c" }]}>- {formatCOP(descuentoVal)}</Text>
                </View>
                <View style={[styles.resumenFila, styles.resumenTotal]}>
                    <Text style={styles.resumenTotalLabel}>Total:</Text>
                    <Text style={styles.resumenTotalValor}>{formatCOP(total)}</Text>
                </View>
            </View>

      
            {mensajeExito !== "" && (
                <Text style={styles.mensajeExito}>{mensajeExito}</Text>
            )}
            <Boton titulo="Guardar Compra" onPress={guardar} color="#1a17d3" />
            <Boton titulo="Cancelar" onPress={() => navigation.goBack()} color="#e74c3c" outline />

          
            <Modal visible={modalCliente} transparent animationType="slide">
                <View style={styles.modalFondo}>
                    <View style={styles.modalContenido}>
                        <Text style={styles.modalTitulo}>Seleccionar Cliente</Text>
                        {clientes.length === 0 ? (
                            <View style={styles.sinDatos}>
                                <Text style={styles.sinDatosTexto}>
                                    No hay clientes registrados.{"\n"}Ve a "Cliente" y registra uno primero.
                                </Text>
                            </View>
                        ) : (
                            clientes.map((c) => (
                                <Pressable
                                    key={c.id}
                                    style={[styles.modalItem, clienteSeleccionado === c.id && styles.modalItemSeleccionado]}
                                    onPress={() => { setClienteSeleccionado(c.id); setModalCliente(false); }}
                                >
                                    <Text style={styles.modalItemTexto}>{c.nombre} {c.apellido}</Text>
                                    <Text style={styles.modalItemSub}>{c.email}</Text>
                                </Pressable>
                            ))
                        )}
                        <Boton titulo="Cerrar" onPress={() => setModalCliente(false)} color="#7f8c8d" />
                    </View>
                </View>
            </Modal>

          
            <Modal visible={modalProducto} transparent animationType="slide">
                <View style={styles.modalFondo}>
                    <ScrollView>
                        <View style={styles.modalContenido}>
                            <Text style={styles.modalTitulo}>Seleccionar Producto</Text>

                            {productos.length === 0 ? (
                                <View style={styles.sinDatos}>
                                    <Text style={styles.sinDatosTexto}>
                                        No hay productos registrados.{"\n"}Ve a "Producto" y registra uno primero.
                                    </Text>
                                </View>
                            ) : (
                                productos.map((p) => (
                                    <Pressable
                                        key={p.id}
                                        style={[styles.modalItem, prodSeleccionado === p.id && styles.modalItemSeleccionado]}
                                        onPress={() => setProdSeleccionado(p.id)}
                                    >
                                        <Text style={styles.modalItemTexto}>{p.nombre}</Text>
                                        <Text style={styles.modalItemSub}>
                                            {formatCOP(p.valorUnitario)} — Stock: {p.stock}
                                        </Text>
                                    </Pressable>
                                ))
                            )}

                            {prodSeleccionado && (
                                <View style={{ marginTop: 12 }}>
                                    <Text style={styles.label}>Cantidad</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={cantidad}
                                        onChangeText={setCantidad}
                                        keyboardType="numeric"
                                        placeholder="1"
                                        placeholderTextColor="#aaa"
                                    />
                                </View>
                            )}

                            <Boton titulo="Agregar" onPress={agregarProducto} color="#27ae60" />
                            <Boton titulo="Cerrar" onPress={() => { setModalProducto(false); setProdSeleccionado(null); setCantidad("1"); }} color="#e74c3c" outline />

                        </View>
                    </ScrollView>
                </View>
            </Modal>
        </ScrollView>
    );
}


const styles = StyleSheet.create({
    scroll: { flex: 1, backgroundColor: "#f0f2f5" },
    container: { padding: 20, paddingBottom: 40 },
    titulo: { fontSize: 24, fontWeight: "bold", color: "#1a1a2e", textAlign: "center", marginBottom: 20 },

    seccion: {
        backgroundColor: "#fff", borderRadius: 12, padding: 16,
        marginBottom: 16, elevation: 2,
        shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 3,
    },
    seccionTitulo: { fontSize: 16, fontWeight: "700", color: "#2c3e50", marginBottom: 10 },

    selector: {
        flexDirection: "row", justifyContent: "space-between", alignItems: "center",
        borderWidth: 1, borderColor: "#ddd", borderRadius: 8,
        paddingVertical: 12, paddingHorizontal: 14, backgroundColor: "#fafafa",
    },
    selectorTexto: { fontSize: 15, color: "#1a1a1a" },
    selectorPlaceholder: { fontSize: 15, color: "#aaa" },
    chevron: { color: "#aaa", fontSize: 12 },

    vacio: { color: "#aaa", fontStyle: "italic", marginBottom: 10, textAlign: "center" },

    itemCard: {
        flexDirection: "row", alignItems: "center",
        backgroundColor: "#f8f9fa", borderRadius: 8, padding: 10, marginBottom: 8,
        borderLeftWidth: 3, borderLeftColor: "#1a17d3",
    },
    itemNombre: { fontSize: 14, fontWeight: "600", color: "#2c3e50" },
    itemDetalle: { fontSize: 12, color: "#7f8c8d", marginTop: 2 },

    btnEliminar: { padding: 6, marginLeft: 8 },
    btnEliminarTexto: { color: "#e74c3c", fontWeight: "bold", fontSize: 16 },

    input: {
        borderWidth: 1, borderColor: "#ddd", borderRadius: 8,
        paddingVertical: 10, paddingHorizontal: 14,
        fontSize: 15, color: "#1a1a1a", backgroundColor: "#fafafa",
    },
    label: { fontSize: 13, color: "#2c3e50", marginBottom: 6 },

    resumen: {
        backgroundColor: "#fff", borderRadius: 12, padding: 16,
        marginBottom: 20, elevation: 2,
        shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 3,
    },
    resumenTitulo: { fontSize: 16, fontWeight: "700", color: "#2c3e50", marginBottom: 10 },
    resumenFila: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
    resumenLabel: { fontSize: 14, color: "#7f8c8d" },
    resumenValor: { fontSize: 14, color: "#2c3e50", fontWeight: "500" },
    resumenTotal: { borderTopWidth: 1, borderTopColor: "#eee", paddingTop: 8, marginTop: 4 },
    resumenTotalLabel: { fontSize: 16, fontWeight: "700", color: "#1a1a2e" },
    resumenTotalValor: { fontSize: 16, fontWeight: "700", color: "#1a17d3" },

    boton: {
        paddingVertical: 13, borderRadius: 8,
        alignItems: "center", marginBottom: 10,
    },
    botonTexto: { color: "#fff", fontSize: 15, fontWeight: "600" },

    mensajeExito: {
        textAlign: "center",
        color: "#27ae60",
        fontWeight: "600",
        fontSize: 15,
        marginBottom: 10,
        backgroundColor: "#eafaf1",
        paddingVertical: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#a9dfbf",
    },

    modalFondo: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" },
    modalContenido: {
        backgroundColor: "#fff", borderTopLeftRadius: 20, borderTopRightRadius: 20,
        padding: 24, maxHeight: "80%",
    },
    modalTitulo: { fontSize: 18, fontWeight: "700", color: "#1a1a2e", marginBottom: 16, textAlign: "center" },
    modalItem: {
        paddingVertical: 12, paddingHorizontal: 14,
        borderRadius: 8, marginBottom: 8, backgroundColor: "#f8f9fa",
    },
    modalItemSeleccionado: { backgroundColor: "#dce4ff", borderWidth: 1, borderColor: "#1a17d3" },
    modalItemTexto: { fontSize: 15, fontWeight: "600", color: "#2c3e50" },
    modalItemSub: { fontSize: 12, color: "#7f8c8d", marginTop: 2 },

    sinDatos: { padding: 20, alignItems: "center", marginBottom: 12 },
    sinDatosTexto: { color: "#7f8c8d", fontSize: 14, textAlign: "center", lineHeight: 22 },
});