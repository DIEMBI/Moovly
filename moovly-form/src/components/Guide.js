import React from "react";
import { Button } from "antd";


const Guide = ({ setSelectedKey }) => {

  return (
    <div style={{ padding: 20 }}>
      <h2>Guide pour démarrer votre parcours fitness</h2>
      <p>
        Bienvenue sur Moovly Fitness ! Ce guide vous aidera à prendre en main
        l’application et à suivre votre parcours fitness efficacement.
      </p>

      <h3>1. Créer votre profil</h3>
      <p>
        Allez dans la section "Profil" pour compléter vos informations
        personnelles, votre niveau actuel et vos objectifs.
      </p>

      <h3>2. Choisir un programme</h3>
      <p>
        Dans la section "Programmes", choisissez un programme en fonction de
        votre niveau et de vos objectifs.
      </p>

      <h3>3. Suivre vos progrès</h3>
      <p>
        Rendez-vous dans le tableau de bord pour visualiser vos statistiques et
        votre progression.
      </p>

      <h3>4. Participer aux défis communautaires</h3>
      <p>
        Participez aux défis disponibles pour rester motivé et échanger avec la
        communauté.
      </p>

      <h3>5. Conseils nutrition</h3>
      <p>
        Consultez la section "Nutrition" pour des conseils personnalisés adaptés
        à vos objectifs fitness.
      </p>

      <Button
        type="default"
        onClick={() => setSelectedKey("7")} style={{ marginBottom: 20 }}
      >
        Retour
      </Button>
    </div>
  );
};

export default Guide;
