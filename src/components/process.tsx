import { ActivityIndicator, Button, Text, View } from "react-native";

export interface ProcessVideoProps {
  onCancel(): void;

}

export default function ProcessVideo({ onCancel }: ProcessVideoProps) {
  // ======================================================
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30 }}>

      <Text style={{ fontSize: 30, textAlign: 'center' }}>Aguarde uns instantes, seu vídeo está sendo processado. Quanto maior o vídeo, mais tempo levará para processar</Text>
      <ActivityIndicator size={50} color="#18a018ff" />

      <Text style={{ marginVertical: 30, fontSize: 20, textAlign: 'center' }}>Caso não deseje aguarda, pode clicar no botão abaixo para cancelar e voltar ao vídeo</Text>
      <Button title="Cancelar e voltar" onPress={onCancel} />

    </View>

  );
}

