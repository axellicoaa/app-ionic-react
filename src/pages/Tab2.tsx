import React, { useState } from 'react';
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, useIonViewDidEnter, IonList } from '@ionic/react';

import './Tab2.css';

import { Person } from '../models/person.model';
import EmployeeItem from '../components/EmployeeItem';

const Tab2: React.FC = () => {

  const [people, setPeople] = useState<Person[]>([]);
  useIonViewDidEnter(() => {
    const loadPeople = async () => {
      const result = await fetch("https://randomuser.me/api/?results=25");
      const json = await result.json();

      const mapped: Person[] = json.results.map((item: any) => ({
        name: `${item.name.first} ${item.name.last}`,
        email: item.email,
        position: "Employee",  // puedes poner lo que quieras
        photo: item.picture.medium
      }));

      setPeople(mapped);
    };

    loadPeople();
  });
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tab 2</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonList>
          {people.map((person, idx) => (
            <EmployeeItem key={idx} person={person} />
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Tab2;
