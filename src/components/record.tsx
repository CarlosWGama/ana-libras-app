import React, { useEffect, useRef, useState } from 'react';
import { Button, Text, View } from 'react-native';
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';


export interface RecordVideoProps {
  onRecordingFinished: (video: any) => void;
}

export default function RecordVideo({onRecordingFinished}: RecordVideoProps) {
  const device = useCameraDevice('front');
  const camera = useRef<Camera>(null)
  const [ countdown, setCountdown ] = useState(30);
  const [ recording, setRecording ] = useState(false);
  const { hasPermission, requestPermission } = useCameraPermission()
  // ========================================================
  
  const record = async () => {
    setRecording(true);
    const intervalId = setInterval(() => {
      setCountdown((countdown) => countdown - 1);
    }, 1000);


    camera.current.startRecording({
      onRecordingFinished: (video) => {
          onRecordingFinished(video);

          setCountdown(30);
          console.log(video)
          setRecording(false);
          clearInterval(intervalId);
        },
      
       onRecordingError: (error) => console.error(error),
        fileType: 'mp4'
      })

  }
  // ---------------------------------------------
  useEffect(() => {
    if (!hasPermission) {
      requestPermission()
    }
  }, [hasPermission])
  // ---------------------------------------------
  useEffect(() => {
    if (recording && countdown === 0) {
      camera.current.stopRecording();
      setRecording(false);
      setCountdown(30);
    }
  }, [countdown])


  // ======================================================
  return (
    <View style={{ flex: 1 }}>
      
      {!hasPermission && <Text>Libere a Permissão da Camera</Text>}

      { hasPermission && <>
        <Text style={{fontSize: 30}}>Libras AI</Text>

        {recording && <Text>Tempo restante: {countdown} segundos</Text>}

        <Camera
          style={{ flex: 1, margin: 10 }}
          device={device}
          video={true}
          ref={camera}
          audio={false}
          isActive={true}
          pixelFormat="yuv" // Formato eficiente para ML
          />

        <Button 
          color={ recording ? 'tomato' : 'green' }
          title={ recording ? 'Parar' : 'Gravar' } onPress={() => {
            if (camera.current) {
              if (recording) {
                camera.current.stopRecording();
              } else {
                record();
              }
            }
          }}/>
    
      </>}
    </View>

  );
}

