import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import homeScreen from "../pantallas/homeScreen";
import ejemploinput from "../pantallas/Cliente";
import ejemplolista from "../pantallas/ejemploLista";
import login from "../pantallas/login";
import NuevaCompra from "../pantallas/NuevaCompra";
import ListaCompras from "../pantallas/ListaCompras";
import DetalleComprar from "../pantallas/DetalleComprar";
import ListaProductos from "../pantallas/ListaProductos";
import Producto from "../pantallas/Producto";


const Stack = createNativeStackNavigator();

export default function StackNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="login">
                <Stack.Screen name="login" component={login} options={{ headerShown: false }} />
                <Stack.Screen name="Home" component={homeScreen} options={{ title: "Inicio" }} />
                <Stack.Screen name="Input" component={ejemploinput} options={{ title: "Input" }} />
                <Stack.Screen name="Lista" component={ejemplolista} options={{ title: "Lista" }} />
                <Stack.Screen name="NuevaCompra" component={NuevaCompra} options={{ title: "Nueva Compra" }}/>
                <Stack.Screen name="ListaCompras" component={ListaCompras} options={{ title: "Compras" }}/>
                <Stack.Screen name="DetalleCompra" component={DetalleComprar} options={{ title: "Detalle de Compra" }}/>
                <Stack.Screen name="ListaProductos" component={ListaProductos} options={{ title: "Productos" }}/>
                <Stack.Screen name="Producto" component={Producto} options={{ title: "Nuevo Producto" }}/>
            </Stack.Navigator>
        </NavigationContainer>
    );
}