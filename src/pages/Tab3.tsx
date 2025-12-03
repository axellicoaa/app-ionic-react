import React, { useState } from 'react';
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonFab,
  IonFabButton,
  IonIcon
} from '@ionic/react';

import { camera } from 'ionicons/icons';
import { Camera, CameraResultType } from '@capacitor/camera';

import './Tab3.css';

const Tab3: React.FC = () => {

  const [image, setImage] = useState<string>("");

  const takePhoto = async () => {
    const photo = await Camera.getPhoto({
      quality: 90,
      resultType: CameraResultType.Uri
    });

    setImage(photo.webPath || "");
    console.log("Photo:", photo);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tab 3</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        {image !== ""
          ? <img src={image} style={{ width: "100%", marginTop: "20px" }} />
          : <p>No image selected</p>
        }

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={takePhoto}>
            <IonIcon icon={camera} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default Tab3;
