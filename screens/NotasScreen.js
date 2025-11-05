import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function PromedioScreen() {
  const [nota1, setNota1] = useState("");
  const [nota2, setNota2] = useState("");
  const [nota3, setNota3] = useState("");
  const [promedio, setPromedio] = useState(null);
  const [estado, setEstado] = useState("");

  function calcularPromedio() {
    const n1 = parseFloat(nota1) || 0;
    const n2 = parseFloat(nota2) || 0;
    const n3 = parseFloat(nota3) || 0;
    const prom = (n1 + n2 + n3) / 3;
    setPromedio(prom.toFixed(1));
    setEstado(prom >= 6 ? "Aprobado" : "Reprobado");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Ingresa tus tres notas para calcular el promedio.</Text>

      <Text style={styles.label}>Nota 1</Text>
      <TextInput
        value={nota1}
        onChangeText={setNota1}
        placeholder="Ej. 8"
        keyboardType="numeric"
        style={styles.input}
      />

      <Text style={styles.label}>Nota 2</Text>
      <TextInput
        value={nota2}
        onChangeText={setNota2}
        placeholder="Ej. 7"
        keyboardType="numeric"
        style={styles.input}
      />

      <Text style={styles.label}>Nota 3</Text>
      <TextInput
        value={nota3}
        onChangeText={setNota3}
        placeholder="Ej. 9"
        keyboardType="numeric"
        style={styles.input}
      />

      <View style={styles.buttonContainer}>
        <Button
          onPress={calcularPromedio}
          color="#1E90FF"
          title="Calcular Promedio"
        />
      </View>

      {promedio !== null && (
        <View style={styles.resultadoContainer}>
          <Text style={styles.resultado}>Promedio: <Text style={styles.valor}>{promedio}</Text></Text>
          <Text style={styles.resultado}>
            Estado:{" "}
            <Text style={[styles.estado, estado === "Aprobado" ? styles.aprobado : styles.reprobado]}>
              {estado}
            </Text>
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    justifyContent: "center",
    padding: 24,
  },
  titulo: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 24,
    color: "#374151",
  },
  label: {
    fontWeight: "600",
    marginBottom: 4,
    color: "#111827",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 16,
    backgroundColor: "#FFF",
  },
  buttonContainer: {
    marginVertical: 20,
  },
  resultadoContainer: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  resultado: {
    fontSize: 18,
    textAlign: "center",
    color: "#111827",
    marginBottom: 4,
  },
  valor: {
    color: "#1E40AF",
    fontWeight: "bold",
  },
  estado: {
    fontWeight: "bold",
  },
  aprobado: {
    color: "#16A34A",
  },
  reprobado: {
    color: "#DC2626",
  },
});