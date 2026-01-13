import React, { useEffect } from 'react';
import { Text } from 'react-native';
import { useTensorflowModel } from 'react-native-fast-tflite';
import { Camera, useCameraDevice, useCameraPermission, useFrameProcessor } from 'react-native-vision-camera';
import { useSharedValue } from 'react-native-worklets-core';

// URL da sua API
const API_URL = "http://seu-ip:8000/process-landmarks";

export default function App() {
  const device = useCameraDevice('front');

  // Carrega o modelo do MediaPipe (ex: Pose ou Hands)
  // Carregue ambos os modelos
  const posePlugin = useTensorflowModel(require('@/tensorflow/pose_landmark_heavy.tflite'));
  // const handPlugin = useTensorflowModel(require('@/tensorflow/hand_landmarker.task')); // ou hand_landmark_full.tflite

  // Controle de fluxo para não "floodar" a API (ex: enviar a cada 10 frames ou 200ms)
  const lastSentTimestamp = useSharedValue(0);

  const frameProcessor = useFrameProcessor((frame) => {
    "worklet";
    if (frame.isValid) {
      console.log(frame.isValid)
    }
    // 1. Executa Pose (Heavy)
    //const poseResults = posePlugin.model.runSync([frame]);
    //const poseLandmarks = processPoseOutput(poseResults); // Sua função de parsing
    /*

    // 2. Executa Mãos
    // DICA DE PERFORMANCE: Só rode isso se poseLandmarks indicar que as mãos estão na tela
    const handResults = handPlugin.model.runSync([frame]);
    const handLandmarks = processPoseOutput(handResults); // Sua função de parsing

    // 3. Estrutura o payload combinado
    const combinedData = {
      pose: poseLandmarks, // Array de 33 pontos [x,y,z]
      hands: handLandmarks // Array de 21 pontos (ou 42 se forem duas mãos)
    };

    // Envia para API (com throttling de tempo)
    //enviar para a API
    sendToApi(combinedData);
    */

  }, [posePlugin]);



  const processPoseOutput = (results: any[]) => {

    console.log('A');
    const landmarks = results[0];
    console.log('B');
    // Transforma em array de arrays: [[x,y,z], [x,y,z], ...]
    // Isso é ideal para o NumPy ler direto.
    const cleanData = [];
    console.log('C');
    for (let i = 0; i < landmarks.length; i += 3) { // Exemplo hipotético de iteração
      console.log('D');
      cleanData.push([landmarks[i], landmarks[i + 1], landmarks[i + 2]]);
      console.log('E');
    }
    console.log('F');

    return cleanData;
    // // 3. Envia para a API (Throttling)
    // const now = Date.now();
    // if (now - lastSentTimestamp.value > 200) { // Envia a cada 200ms
    //   lastSentTimestamp.value = now;

    // }
  };

  const { hasPermission, requestPermission } = useCameraPermission()


  useEffect(() => {
    if (!hasPermission) {
      requestPermission()
    }
  }, [hasPermission])

  if (!hasPermission) {
    return <Text>Libere a Permissão da Camera</Text>
  }

  return (
    <Camera
      style={{ flex: 1 }}
      device={device}
      isActive={true}
      frameProcessor={frameProcessor}
      pixelFormat="yuv" // Formato eficiente para ML
    />
  );
}

// Função fora do componente/worklet para rede
function sendToApi(data) {
  console.log(data);
  return;

  // fetch(API_URL, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ landmarks: data })
  // }).catch(err => console.log("Erro no envio", err));
}